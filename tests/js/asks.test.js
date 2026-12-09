/**
 * The browser's questions, asked in the page (sugarcommerce/fields'
 * dialog) and not with confirm() or prompt(): a file's delete names the
 * file and what sells it, in red, with yes in its own words; and a file
 * that could not be added offers its path in a box, copied by the
 * dialog's button.
 */

import { afterEach, beforeAll, describe, expect, test, vi } from 'vitest';

import { REGISTRY } from '../../assets/js/lib/config';
import { deleteQuestion } from '../../assets/js/lib/files';
import { offerPath } from '../../assets/js/lib/insert';

/**
 * The dialog on show.
 *
 * @return {HTMLDialogElement|null} It, or null.
 */
const dialog = () => document.querySelector( 'dialog.sugarcommerce-dialog' );

beforeAll( () => {
	// No <script> element in a test: the build's handle is ''.
	window[ REGISTRY ] = {
		'': {
			browser: {
				i18n: {
					ui: { cancel: 'Cancel', close: 'Close' },
					files: {
						deleteTitle: 'Delete "{filename}"?',
						deleteText: 'It is removed from the bucket for good.',
						deleteAccept: 'Delete file',
						deleteBreaksOne: 'One product sells this file.',
						deleteBreaksMany: '%d products sell this file.',
						deleteSoldIn: 'Sold in: {products}.',
						insertUnavailableTitle: 'Add the file by hand',
						insertUnavailable: 'Copy its path.',
						insertPathLabel: 'Path',
						copyPath: 'Copy path',
					},
				},
			},
		},
	};
} );

afterEach( () => {
	document.body.innerHTML = '';
	vi.unstubAllGlobals();
} );

describe( 'deleting a file', () => {
	test( 'names it, says what it breaks, and is red', () => {
		expect(
			deleteQuestion( { filename: 'loops.zip' }, [
				{ label: 'Drum Hits' },
				{ label: 'Bass Kit' },
			] )
		).toEqual( {
			title: 'Delete "loops.zip"?',
			text: '2 products sell this file. Sold in: Drum Hits, Bass Kit. It is removed from the bucket for good.',
			accept: 'Delete file',
			cancel: 'Cancel',
			danger: true,
		} );

		expect( deleteQuestion( { filename: 'a.wav' }, [] ).text ).toBe(
			'It is removed from the bucket for good.'
		);
	} );
} );

describe( 'a file that could not be added', () => {
	test( 'its path in a box; Copy path copies it, Close does not', async () => {
		const written = [];

		vi.stubGlobal( 'isSecureContext', true );
		Object.defineProperty( window.navigator, 'clipboard', {
			value: {
				writeText: ( text ) => {
					written.push( text );

					return Promise.resolve();
				},
			},
			configurable: true,
		} );

		const copied = offerPath( 'media/loops.zip' );
		const box = dialog().querySelector( 'input' );

		expect( dialog().querySelector( 'h2' ).textContent ).toBe(
			'Add the file by hand'
		);
		expect( box.value ).toBe( 'media/loops.zip' );
		expect(
			dialog().querySelector( '.sugarcommerce-dialog__accept' )
				.textContent
		).toBe( 'Copy path' );

		dialog()
			.querySelector( 'form' )
			.dispatchEvent(
				new window.Event( 'submit', { cancelable: true } )
			);

		expect( await copied ).toBe( true );
		expect( written ).toEqual( [ 'media/loops.zip' ] );

		const closed = offerPath( 'media/other.zip' );

		dialog().querySelector( '.sugarcommerce-dialog__cancel' ).click();
		expect( await closed ).toBe( false );
		expect( written ).toEqual( [ 'media/loops.zip' ] );
	} );
} );
