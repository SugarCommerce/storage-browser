/**
 * The host for field kit file fields: a file goes into the field whose
 * Choose button opened the frame, as its address; a list of attachments
 * takes every file chosen; a frame opened from another kind of field says
 * so and stays open.
 */

import { expect, test, vi } from 'vitest';

import { fieldKitHost } from '../../assets/js/lib/field-host';

/**
 * A page of three fields: an address, a list of attachments and an image.
 *
 * @return {Document} The page.
 */
function page() {
	const doc = document.implementation.createHTMLDocument( 'panel' );

	doc.body.innerHTML = [
		'file_url" id="one',
		'file_url field-kit__attachments-picker" id="list',
		'image" id="image',
	]
		.map(
			( kind ) =>
				`<div class="field-kit__media field-kit__media--${ kind }"><input class="field-kit__media-value"><button class="field-kit__media-choose">Choose</button></div>`
		)
		.join( '' );

	return doc;
}

/**
 * Press a field's Choose button, as opening its frame does.
 *
 * @param {Document} doc The page.
 * @param {string}   id  The field.
 */
const choose = ( doc, id ) =>
	doc
		.querySelector( `#${ id } .field-kit__media-choose` )
		.dispatchEvent( new window.MouseEvent( 'click', { bubbles: true } ) );

const FILES = [
	{ fileName: 'a.zip', bucket: 'shop', key: 'packs/a.zip' },
	{ fileName: 'b.zip', bucket: 'shop', key: 'packs/b.zip' },
];

test( 'the field that opened the frame is given the first file’s address', () => {
	const doc = page();
	const host = fieldKitHost( { scheme: 's3://' }, doc, vi.fn() );
	const heard = [];

	doc.querySelector( '#one input' ).addEventListener( 'input', () =>
		heard.push( 'input' )
	);
	doc.querySelector( '#one input' ).addEventListener( 'change', () =>
		heard.push( 'change' )
	);

	choose( doc, 'one' );
	host.insert( FILES );

	expect( doc.querySelector( '#one input' ).value ).toBe(
		's3://shop/packs/a.zip'
	);
	expect( heard ).toEqual( [ 'input', 'change' ] );
} );

test( 'a list of attachments takes each file chosen, in order', () => {
	const doc = page();
	const host = fieldKitHost( { scheme: 's3://' }, doc, vi.fn() );
	const values = [];

	doc.querySelector( '#list input' ).addEventListener( 'change', ( e ) =>
		values.push( e.target.value )
	);

	choose( doc, 'list' );
	host.insert( FILES );

	expect( values ).toEqual( [
		's3://shop/packs/a.zip',
		's3://shop/packs/b.zip',
	] );
} );

test( 'opened from another kind of field, or from none, it says so and keeps the frame', () => {
	const doc = page();
	const alert = vi.fn();
	const host = fieldKitHost(
		{ scheme: 's3://', wrong_field: 'Open it from “Add file”.' },
		doc,
		alert
	);

	expect( () => host.insert( FILES ) ).toThrow();

	choose( doc, 'image' );

	expect( () => host.insert( FILES ) ).toThrow();
	expect( alert ).toHaveBeenCalledWith( 'Open it from “Add file”.' );
	expect( doc.querySelector( '#image input' ).value ).toBe( '' );

	// Nothing chosen: nothing done.
	choose( doc, 'one' );
	host.insert( [] );

	expect( doc.querySelector( '#one input' ).value ).toBe( '' );
} );
