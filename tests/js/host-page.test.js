/**
 * A page hears only its own browser.
 */

import { afterEach, expect, test, vi } from 'vitest';

import {
	comparablePath,
	frameUrl,
	listenForInserts,
} from '../../assets/js/lib/host-page';
import { entryFor, REGISTRY } from '../../assets/js/lib/config';

afterEach( () => {
	delete window[ REGISTRY ];
} );

/**
 * Post a message to the page, as the browser frame does.
 *
 * @param {*} data The message.
 * @return {boolean} False when the message was cancelled.
 */
const post = ( data ) =>
	window.dispatchEvent( new MessageEvent( 'message', { data } ) );

test( 'an insert with the page token is carried out; any other is ignored', () => {
	entryFor().global = { insertToken: 'secret' };

	const insert = vi.fn();
	const stop = listenForInserts( insert );

	post( {
		type: 's3-browser:insert',
		token: 'wrong',
		files: [ { key: 'a' } ],
	} );
	post( { type: 's3-browser:insert', files: [ { key: 'a' } ] } );
	post( { type: 'other', token: 'secret', files: [ { key: 'a' } ] } );
	post( {
		type: 's3-browser:insert',
		token: 'secret',
		files: [ { key: 'a' } ],
	} );
	stop();
	post( {
		type: 's3-browser:insert',
		token: 'secret',
		files: [ { key: 'b' } ],
	} );

	expect( insert ).toHaveBeenCalledTimes( 1 );
	expect( insert ).toHaveBeenCalledWith(
		[ { key: 'a' } ],
		expect.objectContaining( { type: 'message' } )
	);
} );

test( 'a page with no token hears nobody', () => {
	entryFor().global = {};

	const insert = vi.fn();
	listenForInserts( insert );
	post( { type: 's3-browser:insert', token: '', files: [] } );

	expect( insert ).not.toHaveBeenCalled();
} );

test( 'stored paths compare without the scheme or outer slashes', () => {
	expect( comparablePath( ' s3://files/a.zip/ ' ) ).toBe( 'files/a.zip' );
	expect( comparablePath( 'files/a.zip' ) ).toBe( 'files/a.zip' );
} );

test( 'the frame opens on the default bucket, or on the bucket list', () => {
	expect(
		frameUrl(
			{
				baseUrl: '/wp-admin/media-upload.php',
				tabId: 'sugarcommerce_storage_browser_tab_r2_shop',
				defaultBucket: 'files',
			},
			{ s3_host: '1' }
		)
	).toBe(
		'/wp-admin/media-upload.php?chromeless=1&tab=sugarcommerce_storage_browser_tab_r2_shop&bucket=files&view=objects&s3_host=1'
	);
	expect( frameUrl( { baseUrl: '/m', tabId: 'x' } ) ).toBe(
		'/m?chromeless=1&tab=x&view=buckets'
	);
} );
