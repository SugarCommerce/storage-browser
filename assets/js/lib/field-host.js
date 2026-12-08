/**
 * The host for a page whose media frames are opened by sugarcommerce/fields'
 * file fields (Browser::set_host_hook() with a `scheme`): a chosen file's
 * address goes into the field the frame was opened from.
 *
 * The field is remembered as its Choose button is pressed -- by the time a
 * file is chosen the click is long gone, and the frame does not know who
 * opened it. A field that holds an address (`field-kit__media--file_url`)
 * is given `{scheme}{bucket}/{key}`; "Add file" under a list of
 * attachments takes each file chosen, one after another, and makes a tile
 * of each; a frame opened from any other field -- an image's, which holds
 * an attachment -- says so and stays open with the selection in it.
 */

/**
 * Put one file into one file field, and tell it.
 *
 * @param {Element} wrap   The field.
 * @param {Object}  file   { bucket, key }.
 * @param {string}  scheme The address's scheme, `s3://`.
 */
function fill( wrap, file, scheme ) {
	const input = wrap.querySelector( '.field-kit__media-value' );

	input.value = scheme + file.bucket + '/' + file.key;

	// Both: a panel listens for one to mark itself changed and the field
	// for the other to redraw.
	input.dispatchEvent( new window.Event( 'input', { bubbles: true } ) );
	input.dispatchEvent( new window.Event( 'change', { bubbles: true } ) );
}

/**
 * A host that fills field kit file fields.
 *
 * @param {Object}   config  `{ scheme, wrong_field }`.
 * @param {Document} [doc]   The page.
 * @param {Function} [alert] How the wrong field is said.
 * @return {{insert: Function}} The host: window.S3BrowserHost.
 */
export function fieldKitHost( config, doc = document, alert = window.alert ) {
	let active = null;

	doc.addEventListener(
		'click',
		( event ) => {
			const choose = event.target.closest?.( '.field-kit__media-choose' );

			if ( choose ) {
				active = choose.closest( '.field-kit__media' );
			}
		},
		// Capture, so this runs before the field opens its frame.
		true
	);

	return {
		/**
		 * Receive the files chosen in the browser.
		 *
		 * @param {Object[]} files Each { fileName, bucket, key }.
		 */
		insert( files ) {
			if ( ! files.length ) {
				return;
			}

			if (
				! active ||
				! active.classList.contains( 'field-kit__media--file_url' ) ||
				! doc.contains( active )
			) {
				// A plain alert: this runs inside the media frame, above the
				// page, where none of its own notices would be seen.
				alert( config.wrong_field || '' );

				// Thrown, so the frame stays open with the selection in it.
				throw new Error( 'S3 Browser: not opened from a file field.' );
			}

			if (
				active.classList.contains( 'field-kit__attachments-picker' )
			) {
				files.forEach( ( file ) =>
					fill( active, file, config.scheme )
				);

				return;
			}

			fill( active, files[ 0 ], config.scheme );
		},
	};
}
