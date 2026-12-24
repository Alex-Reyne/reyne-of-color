import {defineQuery} from 'next-sanity';
import type {SanityImageSource} from '@sanity/image-url';
import {client} from './client';
import {urlForImage} from './image';
import type {
	ArchiveCardSize,
	ArchiveImageContent,
	ArchivePageContent,
	ArchivePieceContent,
	CtaContent,
} from './types';

/* ─── query ─── */

const ARCHIVE_PAGE_QUERY = defineQuery(`*[_type == "archivePage"][0]{
  heroBackground,
  heroEyebrow,
  heroTitle,
  heroTitleAccent,
  heroCopy,
  workEyebrow,
  workTitle,
  workHint,
  // Pieces are references — dereferenced in the order set on the page.
  "pieces": pieces[]->{
    title,
    tag,
    badge,
    meta,
    size,
    description,
    paragraphs,
    quote,
    notes,
    mainImage,
    mainImageAlt,
    fallbackImage,
    detailImages[]{image, alt},
    fallbackDetailImages[]{path, alt}
  },
  ctaEyebrow,
  ctaTitle,
  ctaCopy,
  ctaPrimary{label, href},
  ctaSecondary{label, href}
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

/** Width requested for the hero artwork; `auto('format')` serves WebP/AVIF per browser. */
const HERO_IMAGE_WIDTH = 2400;

/** Width requested for a piece's artwork (card and modal). */
const CARD_IMAGE_WIDTH = 1600;

/* ─── raw GROQ shapes ─── */

interface RawArchiveImage {
	image?: SanityImageSource | null;
	alt?: string | null;
}

/** A shipped `/public` crop — a string path plus its alt text. */
interface RawArchiveFallbackImage {
	path?: string | null;
	alt?: string | null;
}

interface RawArchivePiece {
	title?: string | null;
	tag?: string | null;
	badge?: string | null;
	meta?: string | null;
	size?: string | null;
	description?: string | null;
	paragraphs?: string[] | null;
	quote?: string | null;
	notes?: string[] | null;
	mainImage?: SanityImageSource | null;
	mainImageAlt?: string | null;
	fallbackImage?: string | null;
	detailImages?: RawArchiveImage[] | null;
	fallbackDetailImages?: RawArchiveFallbackImage[] | null;
}

/** The archive-page document as GROQ returns it — every field optional. */
interface RawArchivePage {
	heroBackground?: SanityImageSource | null;
	heroEyebrow?: string | null;
	heroTitle?: string | null;
	heroTitleAccent?: string | null;
	heroCopy?: string | null;
	workEyebrow?: string | null;
	workTitle?: string | null;
	workHint?: string | null;
	/** Referenced pieces, dereferenced in the order set on the page. */
	pieces?: RawArchivePiece[] | null;
	ctaEyebrow?: string | null;
	ctaTitle?: string | null;
	ctaCopy?: string | null;
	ctaPrimary?: CtaContent | null;
	ctaSecondary?: CtaContent | null;
}

/* ─── transform ─── */

function isCardSize(value: string | null | undefined): value is ArchiveCardSize {
	return (
		value === 'feature' ||
		value === 'square' ||
		value === 'portrait' ||
		value === 'wide' ||
		value === 'landscape'
	);
}

/** Build a sized CDN URL, or `null` when no asset is set (the page falls back). */
function imageUrl(
	source: SanityImageSource | null | undefined,
	width: number,
): string | null {
	return source ? urlForImage(source).width(width).auto('format').url() : null;
}

function toDetailImage(raw: RawArchiveImage): ArchiveImageContent {
	return {imageUrl: imageUrl(raw.image, CARD_IMAGE_WIDTH), alt: raw.alt ?? ''};
}

/** A shipped `/public` crop — its path is already a usable URL. */
function toFallbackDetailImage(raw: RawArchiveFallbackImage): ArchiveImageContent {
	return {imageUrl: raw.path ?? null, alt: raw.alt ?? ''};
}

function toPiece(raw: RawArchivePiece): ArchivePieceContent {
	const detailImages = (raw.detailImages ?? []).map(toDetailImage);
	const fallbackDetailImages = (raw.fallbackDetailImages ?? []).map(toFallbackDetailImage);

	return {
		title: raw.title ?? '',
		tag: raw.tag ?? '',
		badge: raw.badge ?? '',
		meta: raw.meta ?? '',
		size: isCardSize(raw.size) ? raw.size : 'square',
		description: raw.description ?? '',
		paragraphs: cleanStrings(raw.paragraphs),
		quote: raw.quote ?? '',
		notes: cleanStrings(raw.notes),
		// An uploaded asset wins; otherwise the shipped /public path keeps the card filled.
		mainImageUrl: imageUrl(raw.mainImage, CARD_IMAGE_WIDTH) ?? raw.fallbackImage ?? null,
		mainImageAlt: raw.mainImageAlt ?? '',
		detailImages: detailImages.length ? detailImages : fallbackDetailImages,
	};
}

/** Drop empty rows so a half-filled list never renders a blank bullet. */
function cleanStrings(list?: string[] | null): string[] {
	return (list ?? []).filter(value => value.trim().length > 0);
}

/**
 * Fetch the archive page.
 *
 * Returns `null` when no page document exists yet, so the page renders the
 * shipped defaults instead of an empty shell. Every band resolves its own
 * fallback, so a half-filled document still renders; pieces come from the page's
 * `pieces` references, in the order set in Studio.
 */
export async function getArchivePage(): Promise<ArchivePageContent | null> {
	const raw = await client.fetch<RawArchivePage | null>(
		ARCHIVE_PAGE_QUERY,
		{},
		fetchOptions,
	);

	if (!raw) return null;

	return {
		heroBackgroundUrl: imageUrl(raw.heroBackground, HERO_IMAGE_WIDTH),
		heroEyebrow: raw.heroEyebrow ?? null,
		heroTitle: raw.heroTitle ?? null,
		heroTitleAccent: raw.heroTitleAccent ?? null,
		heroCopy: raw.heroCopy ?? null,

		workEyebrow: raw.workEyebrow ?? null,
		workTitle: raw.workTitle ?? null,
		workHint: raw.workHint ?? null,
		pieces: (raw.pieces ?? []).map(toPiece),

		ctaEyebrow: raw.ctaEyebrow ?? null,
		ctaTitle: raw.ctaTitle ?? null,
		ctaCopy: raw.ctaCopy ?? null,
		ctaPrimary: raw.ctaPrimary ?? null,
		ctaSecondary: raw.ctaSecondary ?? null,
	};
}
