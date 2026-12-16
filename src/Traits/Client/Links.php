<?php
/**
 * Presigned links to download or upload one object, with a fallback for an upload caller that wants a URL either way.
 *
 * @package   SugarCommerce\StorageBrowser
 * @copyright Copyright (c) 2026, ArrayPress Limited
 * @license   GPL-2.0-or-later
 * @since     1.0.0
 */

declare( strict_types=1 );

namespace SugarCommerce\StorageBrowser\Traits\Client;

use SugarCommerce\S3\Bucket;
use SugarCommerce\S3\Models\Method;
use SugarCommerce\S3\Signer;
use SugarCommerce\Storage\Files\Filename;
use SugarCommerce\Storage\Files\Mime;
use WP_Error;

/**
 * Presigned links to download or upload one object, with a fallback for an upload caller that wants a URL either way.
 *
 * @since 1.0.0
 */
trait Links {

	/**
	 * A link that downloads an object.
	 *
	 * Given a filename, the link makes the browser save the file under that
	 * name rather than show it inline: `response-content-disposition`, which
	 * S3 and R2 both honour on a presigned GET.
	 *
	 * @param string $bucket            Bucket name.
	 * @param string $object_key        Object key.
	 * @param int    $expires           Minutes it works for, 1 to 10080.
	 * @param string $download_filename Name to save it as. '' leaves the
	 *                                  browser to decide from the key.
	 *
	 * @return string|WP_Error
	 * @since 1.0.0
	 */
	public function get_presigned_url( string $bucket, string $object_key, int $expires = 60, string $download_filename = '' ): string|WP_Error {
		$query = '' === $download_filename ? [] : [ 'response-content-disposition' => Signer::content_disposition( $download_filename ) ];

		return $this->presign( Method::GET, $bucket, $object_key, $expires, $query );
	}

	/**
	 * A link a browser can PUT a file to.
	 *
	 * Refused for a file type this context may not upload: the link is the
	 * permission, so the type is checked before it exists.
	 *
	 * @param string $bucket     Bucket name.
	 * @param string $object_key Object key.
	 * @param int    $expires    Minutes it works for.
	 *
	 * @return string|WP_Error `invalid_file_type` for a refused type.
	 * @since 1.0.0
	 */
	public function get_presigned_upload_url( string $bucket, string $object_key, int $expires = 15 ): string|WP_Error {
		$refused = $this->refused_type( $object_key );

		if ( null !== $refused ) {
			return $refused;
		}

		return $this->presign( Method::PUT, $bucket, $object_key, $expires );
	}

	/**
	 * Why a file may not be uploaded under a key, by its type.
	 *
	 * @param string $object_key Object key.
	 *
	 * @return WP_Error|null `invalid_file_type`, or null for a type this
	 *                       context may upload.
	 * @since 1.0.0
	 */
	public function refused_type( string $object_key ): ?WP_Error {
		$filename = Filename::basename( $object_key );

		if ( Mime::is_allowed( $filename, $this->get_context() ) ) {
			return null;
		}

		return new WP_Error(
			'invalid_file_type',
			sprintf(
				/* translators: %s: file extension */
				__( 'File type ".%s" is not allowed for upload', 'sugarcommerce' ),
				Filename::extension( $filename )
			),
			[ 'status' => 400 ]
		);
	}

	/**
	 * An upload link, or a fallback when one cannot be made.
	 *
	 * @param string $bucket     Bucket name.
	 * @param string $object_key Object key.
	 * @param int    $expires    Minutes it works for.
	 * @param string $fallback   What to return instead.
	 *
	 * @return string
	 * @since 1.0.0
	 */
	public function get_presigned_upload_url_or_fallback( string $bucket, string $object_key, int $expires = 15, string $fallback = '' ): string {
		$url = $this->get_presigned_upload_url( $bucket, $object_key, $expires );

		return is_wp_error( $url ) ? $fallback : $url;
	}

	/**
	 * A presigned link, its lifetime clamped to what SigV4 allows.
	 *
	 * @param Method $method     GET or PUT.
	 * @param string $bucket     Bucket name.
	 * @param string $object_key Object key.
	 * @param int    $minutes    Minutes it works for.
	 * @param array  $query      Extra signed query parameters.
	 *
	 * @return string|WP_Error `invalid_parameters` for a key or bucket that
	 *                         cannot be signed.
	 * @since 1.0.0
	 */
	private function presign( Method $method, string $bucket, string $object_key, int $minutes, array $query = [] ): string|WP_Error {
		if ( '' === $bucket || '' === $object_key ) {
			return self::invalid( __( 'Bucket and object key are required', 'sugarcommerce' ) );
		}

		$minutes = max( 1, min( $minutes, self::MAX_MINUTES ) );

		return $this->attempt( fn() => $this->signer->presign( $method, $bucket, $object_key, $query, $minutes * 60 ) );
	}
}
