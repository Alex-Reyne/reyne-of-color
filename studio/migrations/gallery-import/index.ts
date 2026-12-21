import {createReadStream, existsSync} from 'node:fs'
import {resolve} from 'node:path'
import {createClient} from '@sanity/client'
import {
  createOrReplace,
  defineMigration,
} from 'sanity/migrate'
import type {MigrationContext, SanityDocument} from 'sanity/migrate'
import {categories, pieces} from './data'

/* ─── helpers ─── */

const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-')

/** The repo's /public — the migration is run from studio/, so ../public. */
function publicRoot(): string {
  const candidates = [resolve(process.cwd(), '../public'), resolve(process.cwd(), 'public')]
  const found = candidates.find(candidate => existsSync(candidate))
  if (!found) {
    throw new Error('Could not locate /public — run this migration from the `studio/` folder.')
  }
  return found
}

/** A full client (assets included) built from the migration runner's credentials. */
function assetClient(context: MigrationContext) {
  const config = context.client.config() as unknown as {
    projectId?: string
    dataset?: string
    apiVersion?: string
    token?: string
  }
  const token = config.token ?? process.env.SANITY_AUTH_TOKEN
  if (!config.projectId || !config.dataset || !token) {
    throw new Error('Missing Sanity credentials for asset upload — run `sanity login` first.')
  }
  return createClient({
    projectId: config.projectId,
    dataset: config.dataset,
    apiVersion: config.apiVersion ?? '2025-01-01',
    token,
    useCdn: false,
  })
}

/* ─── migration ─── */

/**
 * Move the shipped gallery into Sanity.
 *
 * - Upserts one `galleryCategory` document per category (deterministic id).
 * - Uploads every local artwork to the asset pipeline (once — re-runs reuse the
 *   assets already on the piece) and upserts one `galleryPiece` per piece, with
 *   its category reference, image assets and price/sold flags.
 * - Cleans the legacy `gallery` singleton: page metadata in, old arrays out.
 *
 * Idempotent: deterministic ids + `createOrReplace` make re-runs safe.
 *
 * ⚠️ Retirement note: the deterministic IDs below contain a dot
 * (`galleryCategory.<key>` / `galleryPiece.<category>-<slug>`), and Sanity only
 * serves dot-free IDs to unauthenticated requests — so these documents are
 * invisible to the production client. Don't re-run this import; use
 * `gallery-public-ids` to rebuild the gallery under UUIDs instead.
 */
export default defineMigration({
  title: 'Import gallery categories, pieces and images',
  documentTypes: ['gallery', 'galleryCategory', 'galleryPiece'],
  async *migrate(
    _documents: () => AsyncIterableIterator<SanityDocument>,
    context: MigrationContext,
  ) {
    const root = publicRoot()
    const uploader = assetClient(context)

    // 1. Categories — the keys pieces reference.
    for (const category of categories) {
      yield createOrReplace({
        _id: `galleryCategory.${category.key}`,
        _type: 'galleryCategory',
        key: category.key,
        label: category.label,
        ...(category.price !== undefined ? {price: category.price} : {}),
      })
    }

    // 2. Pieces — upload each image, then upsert the piece.
    for (const piece of pieces) {
      const id = `galleryPiece.${slug(piece.category)}-${slug(piece.name)}`
      // Read through our own real client — the runner's `context.client` is a
      // Proxy, and calling its unbound `getDocument` breaks private-field access.
      const existing = (await uploader.getDocument(id)) as unknown as
        | {images?: ImageAssetRef[]}
        | null
        | undefined

      let images: ImageAssetRef[]
      if (context.dryRun) {
        // Dry run: never touch the asset pipeline — preview the mutations only.
        images = existing?.images ?? []
      } else if (existing?.images?.length) {
        // Re-run: keep the assets already uploaded for this piece.
        images = existing.images
      } else {
        images = []
        for (const [index, localPath] of piece.images.entries()) {
          const absolute = resolve(root, `.${localPath}`)
          const asset = await uploader.assets.upload('image', createReadStream(absolute), {
            filename: localPath.split('/').pop(),
          })
          images.push({
            _type: 'image',
            _key: `img-${index}`,
            asset: {_type: 'reference', _ref: asset._id},
          })
        }
      }

      yield createOrReplace({
        _id: id,
        _type: 'galleryPiece',
        name: piece.name,
        categories: [
          {
            _type: 'reference',
            _ref: `galleryCategory.${piece.category}`,
            _key: 'category',
          },
        ],
        images,
        ...(piece.price !== undefined ? {price: piece.price} : {}),
        ...(piece.sold ? {sold: true} : {}),
      })
    }

    // 3. Legacy singleton — page copy only; the old category/piece arrays drop.
    yield createOrReplace({
      _id: 'gallery',
      _type: 'gallery',
      title: 'Gallery',
      searchPlaceholder: 'Search models…',
    })
  },
})

interface ImageAssetRef {
  _type: 'image'
  _key: string
  asset: {_type: 'reference'; _ref: string}
}
