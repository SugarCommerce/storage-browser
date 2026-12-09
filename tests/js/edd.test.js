/**
 * Easy Digital Downloads' file table: files already listed are skipped,
 * and how many is said in a notice just above the table -- not an alert()
 * that stops the page -- one at a time.
 */

import { afterEach, expect, test } from 'vitest';

import { insertFiles, sayAlreadyAdded } from '../../assets/js/edd';

/**
 * EDD's file table with one row holding a file.
 *
 * @param {string} path What the row holds.
 */
const table = ( path ) => {
	document.body.innerHTML = `<div id="edd_download_files"><table><tbody>
		<tr class="edd_repeatable_row"><td><input class="edd_repeatable_name_field" value="Loops"></td>
		<td><input class="edd_repeatable_upload_field" value="${ path }"></td></tr>
		</tbody></table></div>`;
};

afterEach( () => {
	document.body.innerHTML = '';
	delete window.edd_row;
} );

test( 'a file already listed is skipped, and said above the table', () => {
	table( 'beats/loops.zip' );

	insertFiles( [ { fileName: 'Loops', bucket: 'beats', key: 'loops.zip' } ] );

	const notice = document.querySelector( '.sugarcommerce-storage-skipped' );

	expect( notice.textContent ).toBe( '1 skipped' );
	expect( notice.getAttribute( 'role' ) ).toBe( 'status' );
	expect( notice.classList ).toContain( 'notice-info' );
	expect( notice.nextElementSibling.tagName ).toBe( 'TABLE' );
	expect(
		document.querySelector( '.edd_repeatable_upload_field' ).value
	).toBe( 'beats/loops.zip' );
} );

test( 'said again: the one notice, the newest count', () => {
	table( 'beats/loops.zip' );

	sayAlreadyAdded( 1 );
	sayAlreadyAdded( 3 );

	const notices = document.querySelectorAll(
		'.sugarcommerce-storage-skipped'
	);

	expect( notices ).toHaveLength( 1 );
	expect( notices[ 0 ].textContent ).toBe( '3 skipped' );
} );

test( 'no file table: nothing is said, and nothing breaks', () => {
	expect( sayAlreadyAdded( 2 ) ).toBeNull();
} );
