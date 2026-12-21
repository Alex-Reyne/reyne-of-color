import {createClient} from 'next-sanity';
import {apiVersion, dataset, projectId} from './env';

const isProduction = process.env.NODE_ENV === 'production';

/**
 * Draft preview is a local-only affordance, gated on NODE_ENV so a read token
 * can never surface unpublished drafts on the live site.
 */
const previewToken = isProduction ? undefined : process.env.SANITY_API_READ_TOKEN;

/**
 * Shared read client.
 *
 * Production reads published content from the edge CDN. Locally — with a read
 * token in `.env.local` — it reads with the `drafts` perspective, so unpublished
 * Studio edits render on the next refresh, no Publish required.
 */
export const client = createClient({
	projectId,
	dataset,
	apiVersion,
	useCdn: isProduction,
	token: previewToken,
	perspective: previewToken ? 'drafts' : 'published',
});
