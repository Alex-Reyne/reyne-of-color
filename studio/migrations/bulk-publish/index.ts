import {createClient} from '@sanity/client'
import {createOrReplace, del, defineMigration, transaction} from 'sanity/migrate'
import type {MigrationContext, SanityDocument} from 'sanity/migrate'

/* ─── helpers ─── */

/** The prefix the Content Lake puts in front of a draft document's id. */
const DRAFT_PREFIX = 'drafts.'

/** A draft plus the `_id` our GROQ query guarantees is present. */
type DraftDocument = SanityDocument & {_id: string}

/** The live id a draft publishes to — its `_id` with the `drafts.` prefix removed. */
function publishedId(draftId: string): string {
  return draftId.startsWith(DRAFT_PREFIX) ? draftId.slice(DRAFT_PREFIX.length) : draftId
}

/**
 * A real read client built from the migration runner's credentials.
 *
 * The runner hands the migration a `context.client` that is a Proxy. Reads made
 * through it (`fetch`, `getDocument`) detach `this` from the underlying client
 * and break its private-field access, so — like the gallery import — we build
 * our own client from the runner's config instead.
 */
function readClient(context: MigrationContext) {
  const config = context.client.config() as unknown as {
    projectId?: string
    dataset?: string
    apiVersion?: string
    token?: string
  }
  const token = config.token ?? process.env.SANITY_AUTH_TOKEN
  if (!config.projectId || !config.dataset || !token) {
    throw new Error('Missing Sanity credentials — run `sanity login` first.')
  }
  return createClient({
    projectId: config.projectId,
    dataset: config.dataset,
    apiVersion: config.apiVersion ?? '2024-01-29',
    token,
    useCdn: false,
  })
}

/* ─── migration ─── */

/**
 * Publish every draft document in one pass — the repo's "publish everything"
 * entry point (`npm run publish:all`).
 *
 * - Reads every `drafts.**` document in a single query, using
 *   `perspective: 'raw'` so drafts come back whatever the API version's default
 *   perspective is.
 * - For each draft, replaces its published twin and deletes the draft in one
 *   transaction, so nothing is ever left half-published.
 *
 * The runner's `documents` source is intentionally ignored: it streams the
 * *published* dataset, which never contains drafts, so the drafts are read
 * directly. A document with no changes still gets its draft cleared.
 *
 * `documentTypes` only shapes the runner's export (also ignored): the query
 * below is type-agnostic, so drafts of every type publish — including
 * `studioPage`, `archivePage` and `archivePiece`.
 *
 * Run (from `studio/`):
 *   npx sanity migration run bulk-publish                 # dry run — preview only
 *   npx sanity migration run bulk-publish --no-dry-run    # execute
 *   npm run publish:all                                   # the same, in one word
 */
export default defineMigration({
  title: 'Publish every draft document',
  documentTypes: [
    'homepage',
    'commissionsPage',
    'studioPage',
    'archivePage',
    'archivePiece',
    'gallery',
    'galleryCategory',
    'galleryPiece',
  ],
  async *migrate(_documents, context) {
    const client = readClient(context)
    const drafts = await client.fetch<DraftDocument[]>(`*[_id in path("drafts.**")]`, {}, {
      perspective: 'raw',
    })

    for (const draft of drafts) {
      const published = {...draft, _id: publishedId(draft._id)}
      // The server owns these on the published copy — copying the draft's would
      // trip a revision conflict.
      delete published._rev
      delete published._updatedAt
      yield transaction([createOrReplace(published), del(draft._id)])
    }
  },
})
