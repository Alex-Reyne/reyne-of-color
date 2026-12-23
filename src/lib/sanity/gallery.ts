import {defineQuery} from 'next-sanity';
import type {SanityImageSource} from '@sanity/image-url';
import {client} from './client';
import {urlForImage} from './image';
import type {
	CtaContent,
	GalleryCategoryContent,
	GalleryContent,
	GalleryItemContent,
	GalleryItemStatus,
} from './types';

/* ─── query ─── */

const GALLERY_QUERY = defineQuery(`{
  "meta": *[_type == "gallery"][0]{
    searchPlaceholder,
    heroBackground,
    heroEyebrow,
    heroTitle,
    heroTitleAccent,
    heroCopy,
    collectionCount,
    ctaEyebrow,
    ctaTitle,
    ctaCopy,
    ctaPrimary{label, href},
    ctaSecondary{label, href}
  },
  "categories": *[_type == "galleryCategory"] | order(orderRank asc) {
    key,
    label,
    price
  },
  // Re-created pieces share a _createdAt, so name asc is the deterministic
  // tiebreaker that keeps the grid order stable (see migrations/gallery-public-ids).
  "pieces": *[_type == "galleryPiece"] | order(featured desc, sold asc, _createdAt desc, name asc) {
    _id,
    name,
    label,
    status,
    tag,
    "categories": categories[]->key,
    images,
    price,
    sold
  }
}`);

/** ISR window — content edits land within a minute without a redeploy. */
const REVALIDATE_SECONDS = 60;

/**
 * Production caches the page at the edge and refreshes on the ISR window;
 * development reads straight through, so a Studio publish shows on the next
 * refresh rather than after the cache window.
 */
const fetchOptions: {next?: {revalidate: number}; cache?: 'no-store'} =
	process.env.NODE_ENV === 'production'
		? {next: {revalidate: REVALIDATE_SECONDS}}
		: {cache: 'no-store'};

/** Width requested for each artwork; `auto('format')` serves WebP/AVIF per browser. */
const IMAGE_WIDTH = 1600;

/** Width requested for the hero artwork. */
const HERO_IMAGE_WIDTH = 2400;

/* ─── raw GROQ shapes ─── */

interface RawCategory {
	key?: string | null;
	label?: string | null;
	price?: number | null;
}

interface RawPiece {
	_id?: string | null;
	name?: string | null;
	label?: string | null;
	status?: string | null;
	tag?: string | null;
	categories?: string[] | null;
	images?: SanityImageSource[] | null;
	price?: number | null;
	sold?: boolean | null;
}

/** The `gallery` singleton's page copy, as GROQ returns it. */
interface RawMeta {
	searchPlaceholder?: string | null;
	heroBackground?: SanityImageSource | null;
	heroEyebrow?: string | null;
	heroTitle?: string | null;
	heroTitleAccent?: string | null;
	heroCopy?: string | null;
	collectionCount?: number | null;
	ctaEyebrow?: string | null;
	ctaTitle?: string | null;
	ctaCopy?: string | null;
	ctaPrimary?: CtaContent | null;
	ctaSecondary?: CtaContent | null;
}

interface RawGallery {
	meta?: RawMeta | null;
	categories?: RawCategory[] | null;
	pieces?: RawPiece[] | null;
}

/* ─── transform ─── */

function slugify(value: string): string {
	return value.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

/** A category needs a key to be matched by pieces; anything else is dropped. */
function toCategory(raw: RawCategory): GalleryCategoryContent | null {
	if (!raw.key) return null;
	return {
		key: raw.key,
		label: raw.label ?? raw.key,
		price: raw.price ?? undefined,
	};
}

/** Guard the piece's status so an unknown value never reaches the card. */
function isGalleryStatus(value: string | undefined): value is GalleryItemStatus {
	return value === 'available' || value === 'sold' || value === 'medalists';
}

/** A piece needs a name and at least one image; the id is its document id. */
function toPiece(raw: RawPiece): GalleryItemContent | null {
	const name = raw.name ?? '';
	const categories = (raw.categories ?? []).filter(Boolean);
	const images = (raw.images ?? [])
		.map(image => urlForImage(image).width(IMAGE_WIDTH).auto('format').url())
		.filter(Boolean);

	if (!name || images.length === 0) return null;

	return {
		id: raw._id ?? slugify(name),
		name,
		categories,
		images,
		price: raw.price ?? undefined,
		sold: raw.sold ?? undefined,
		label: raw.label ?? undefined,
		status: isGalleryStatus(raw.status ?? undefined)
			? (raw.status as GalleryItemStatus)
			: undefined,
		tag: raw.tag ?? undefined,
	};
}

/** The reset chip — "All" is synthesized here, never stored as a category. */
const ALL_CATEGORY: GalleryCategoryContent = {key: 'all', label: 'All'};

/**
 * Fetch the gallery.
 *
 * Categories and pieces come from their own documents: categories in their
 * drag-and-drop Studio order (`orderRank`), pieces auto-sorted so featured comes
 * first, available before sold, then newest (then `name` as a stable tiebreak).
 * Each piece's category reference is
 * dereferenced to its key, and every image asset is resolved to a sized CDN URL.
 * The `gallery` singleton supplies the search placeholder. Always returns a
 * usable shape — an empty dataset yields just the synthesized "All" chip, never
 * a null the page has to guard.
 */
export async function getGallery(): Promise<GalleryContent> {
	const raw = await client.fetch<RawGallery | null>(GALLERY_QUERY, {}, fetchOptions);

	const categories = [
		ALL_CATEGORY,
		...(raw?.categories ?? [])
			.map(toCategory)
			.filter((category): category is GalleryCategoryContent => category !== null),
	];

	const items = (raw?.pieces ?? [])
		.map(toPiece)
		.filter((piece): piece is GalleryItemContent => piece !== null);

	const meta = raw?.meta ?? null;

	return {
		categories,
		items,
		searchPlaceholder: meta?.searchPlaceholder ?? undefined,
		heroBackgroundUrl: meta?.heroBackground
			? urlForImage(meta.heroBackground).width(HERO_IMAGE_WIDTH).auto('format').url()
			: null,
		heroEyebrow: meta?.heroEyebrow ?? null,
		heroTitle: meta?.heroTitle ?? null,
		heroTitleAccent: meta?.heroTitleAccent ?? null,
		heroCopy: meta?.heroCopy ?? null,
		collectionCount: meta?.collectionCount ?? null,
		ctaEyebrow: meta?.ctaEyebrow ?? null,
		ctaTitle: meta?.ctaTitle ?? null,
		ctaCopy: meta?.ctaCopy ?? null,
		ctaPrimary: meta?.ctaPrimary ?? null,
		ctaSecondary: meta?.ctaSecondary ?? null,
	};
}
