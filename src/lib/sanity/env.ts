/**
 * Sanity environment configuration.
 *
 * The project id and dataset are read on the server only — the client is used
 * exclusively by Server Components — so they are deliberately unprefixed and
 * never shipped to the browser. We fail loudly here rather than constructing a
 * client that silently returns nothing.
 */

const projectId = process.env.SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET;

if (!projectId) {
	throw new Error('Missing SANITY_PROJECT_ID');
}

if (!dataset) {
	throw new Error('Missing SANITY_DATASET');
}

/**
 * Pinned API version. A fixed date keeps query behaviour stable across SDK
 * upgrades — bump it deliberately when adopting new API features.
 */
export const apiVersion = '2026-12-20';

export {projectId, dataset};
