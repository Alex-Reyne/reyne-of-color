import {createImageUrlBuilder} from '@sanity/image-url';
import type {SanityImageSource} from '@sanity/image-url';
import {client} from './client';

const builder = createImageUrlBuilder(client);

/**
 * Build a CDN URL for a Sanity image reference.
 *
 * One builder for the whole app, so the `auto('format')` / sizing decisions
 * live here rather than at each call site. Chain to size it, then `.url()`:
 *
 *   urlForImage(source).width(2400).auto('format').url()
 */
export function urlForImage(source: SanityImageSource) {
	return builder.image(source);
}
