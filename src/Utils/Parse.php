<?php
/**
 * Parse
 *
 * @package     SugarCommerce\StorageBrowser
 * @copyright   Copyright (c) 2025, ArrayPress Limited
 * @license     GPL-2.0-or-later
 * @since       1.0.0
 */

declare( strict_types=1 );

namespace SugarCommerce\StorageBrowser\Utils;

use SugarCommerce\S3\Address;

/**
 * Reading a file path somebody typed -- into a product's download field, a
 * CSV for the WP-CLI import -- as a bucket and an object.
 *
 * Looser than {@see Address::parse()}, which reads stored addresses: the
 * scheme is optional, surrounding slashes are forgiven, and a trailing slash
 * is dropped rather than kept as a folder. Stricter in two ways a typed field
 * needs: a full URL is somebody else's file, and a value carrying a shortcode
 * (`[download id=…]`) belongs to the plugin that owns the shortcode.
 *
 * @since 1.0.0
 */
final class Parse {

	/**
	 * A typed path as a bucket and an object.
	 *
	 * @param string $path Path to parse: `s3://bucket/key` or `bucket/key`.
	 *
	 * @return array{bucket: string, object: string}|false False when it is not one.
	 * @since 1.0.0
	 */
	public static function path( string $path ): array|false {
		$path = trim( $path );

		if ( Address::is( $path ) ) {
			$path = substr( $path, strlen( Address::SCHEME ) );
		} elseif ( false !== filter_var( $path, FILTER_VALIDATE_URL ) ) {
			// Asked only of what is not already an s3:// address, which is a
			// valid URL too: the check used to come first and refused every
			// stored address it was handed.
			return false;
		}

		if ( '' === $path || self::has_shortcode( $path ) ) {
			return false;
		}

		$parsed = Address::parse( trim( $path, '/' ), true );

		return null === $parsed ? false : [
			'bucket' => $parsed['bucket'],
			'object' => $parsed['key'],
		];
	}

	/**
	 * The file a stored download path names in this store's storage, or
	 * false when the path is somebody else's.
	 *
	 * What a checkout plugin asks before it signs a link for a download:
	 * {@see path()} reads anything without a scheme as `bucket/key`, which
	 * makes a path on the server (`/var/www/files/a.zip`) or another storage
	 * plugin's file (EDD Amazon S3 stores `bucket/key` too) look like one of
	 * ours, and the customer gets a link to an object that does not exist.
	 * So an `s3://` address is always ours; a bare `bucket/key` -- what the
	 * browser inserts into a download field -- only when its bucket is one
	 * of the store's; and a path that starts at the root of a disk is never.
	 *
	 * @param string   $path    The stored path.
	 * @param string[] $buckets The store's buckets. Empty when it knows of
	 *                          none yet, which accepts any bucket rather than
	 *                          break a store's downloads before it has one.
	 *
	 * @return array{bucket: string, object: string}|false
	 * @since 1.0.0
	 */
	public static function own_file( string $path, array $buckets = [] ): array|false {
		$path = trim( $path );

		if ( ! self::is_file( $path ) ) {
			return false;
		}

		$parsed = self::path( $path );

		if ( Address::is( $path ) ) {
			return $parsed;
		}

		if ( self::is_disk_path( $path ) ) {
			return false;
		}

		$buckets = array_filter( array_map( 'strval', $buckets ), static fn ( string $bucket ): bool => '' !== trim( $bucket ) );

		if ( [] !== $buckets && ! in_array( $parsed['bucket'], array_map( 'trim', $buckets ), true ) ) {
			return false;
		}

		return $parsed;
	}

	/**
	 * Whether a path starts at the root of a disk: `/…`, `\\server…`, `C:\…` or `C:/…`.
	 *
	 * @param string $path The path.
	 *
	 * @return bool
	 * @since 1.0.0
	 */
	public static function is_disk_path( string $path ): bool {
		return 1 === preg_match( '#^(?:[/\\\\]|[A-Za-z]:[/\\\\])#', $path );
	}

	/**
	 * Whether a typed path names a file in storage, not a folder.
	 *
	 * A path that parses and whose last segment has an extension.
	 *
	 * @param string $path Path to check.
	 *
	 * @return bool
	 * @since 1.0.0
	 */
	public static function is_file( string $path ): bool {
		$parsed = self::path( $path );

		return false !== $parsed && '' !== pathinfo( basename( $parsed['object'] ), PATHINFO_EXTENSION );
	}

	/**
	 * Whether a value carries a shortcode.
	 *
	 * @param string $path The value.
	 *
	 * @return bool
	 * @since 1.0.0
	 */
	public static function has_shortcode( string $path ): bool {
		return str_contains( $path, '[' ) && str_contains( $path, ']' );
	}
}
