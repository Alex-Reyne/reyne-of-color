import {defineQuery} from 'next-sanity';
import type {SanityImageSource} from '@sanity/image-url';
import {client} from './client';
import {urlForImage} from './image';
import type {
	CtaContent,
	StudioFocusCardContent,
	StudioPageContent,
	StudioPillarContent,
	StudioPillarIcon,
	StudioShowcaseCardContent,
} from './types';

/* ─── query ─── */

const STUDIO_PAGE_QUERY = defineQuery(`*[_type == "studioPage"][0]{
  heroBackground,
  heroEyebrow,
  heroTitle,
  heroTitleAccent,
  heroCopy,
  painterEyebrow,
  painterName,
  painterPortrait,
  painterPortraitAlt,
  storyQuote,
  storyParagraphs,
  focusCards[]{title, label, description},
  approachEyebrow,
  approachTitle,
  approachTitleAccent,
  approachPillars[]{icon, title, description},
  competitionEyebrow,
  competitionTitle,
  competitionTitleAccent,
  competitionCta{label, href},
  competitionFeatured[]{image, alt, badgeLabel, label, title, description},
  competitionShowcase[]{image, alt, badgeLabel, label, title, description},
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

/** Width requested for the editorial portrait. */
const PORTRAIT_IMAGE_WIDTH = 1200;

/** Width requested for a showcase card artwork. */
const SHOWCASE_IMAGE_WIDTH = 1200;

/* ─── raw GROQ shapes ─── */

interface RawFocusCard {
	title?: string | null;
	label?: string | null;
	description?: string | null;
}

interface RawPillar {
	icon?: string | null;
	title?: string | null;
	description?: string | null;
}

interface RawShowcaseCard {
	image?: SanityImageSource | null;
	alt?: string | null;
	badgeLabel?: string | null;
	label?: string | null;
	title?: string | null;
	description?: string | null;
}

/** The studio-page document as GROQ returns it — every field optional. */
interface RawStudioPage {
	heroBackground?: SanityImageSource | null;
	heroEyebrow?: string | null;
	heroTitle?: string | null;
	heroTitleAccent?: string | null;
	heroCopy?: string | null;
	painterEyebrow?: string | null;
	painterName?: string | null;
	painterPortrait?: SanityImageSource | null;
	painterPortraitAlt?: string | null;
	storyQuote?: string | null;
	storyParagraphs?: string[] | null;
	focusCards?: RawFocusCard[] | null;
	approachEyebrow?: string | null;
	approachTitle?: string | null;
	approachTitleAccent?: string | null;
	approachPillars?: RawPillar[] | null;
	competitionEyebrow?: string | null;
	competitionTitle?: string | null;
	competitionTitleAccent?: string | null;
	competitionCta?: CtaContent | null;
	competitionFeatured?: RawShowcaseCard[] | null;
	competitionShowcase?: RawShowcaseCard[] | null;
	ctaEyebrow?: string | null;
	ctaTitle?: string | null;
	ctaCopy?: string | null;
	ctaPrimary?: CtaContent | null;
	ctaSecondary?: CtaContent | null;
}

/* ─── transform ─── */

function isPillarIcon(value: string | null | undefined): value is StudioPillarIcon {
	return value === 'paintbrush' || value === 'flame' || value === 'shield';
}

function toFocusCard(raw: RawFocusCard): StudioFocusCardContent {
	return {
		title: raw.title ?? '',
		label: raw.label ?? '',
		description: raw.description ?? '',
	};
}

function toPillar(raw: RawPillar): StudioPillarContent {
	return {
		icon: isPillarIcon(raw.icon) ? raw.icon : undefined,
		title: raw.title ?? '',
		description: raw.description ?? '',
	};
}

function toShowcaseCard(raw: RawShowcaseCard): StudioShowcaseCardContent {
	return {
		imageUrl: raw.image
			? urlForImage(raw.image).width(SHOWCASE_IMAGE_WIDTH).auto('format').url()
			: null,
		alt: raw.alt ?? '',
		badgeLabel: raw.badgeLabel ?? '',
		label: raw.label ?? undefined,
		title: raw.title ?? '',
		description: raw.description ?? '',
	};
}

/** Drop empty rows so a half-filled list never renders a blank entry. */
function cleanStrings(list?: string[] | null): string[] {
	return (list ?? []).filter(value => value.trim().length > 0);
}

/**
 * Fetch the studio-page document.
 *
 * Returns `null` when no document exists yet, so the page can render the
 * shipped defaults instead of an empty shell. Every band resolves its own
 * fallback from the returned content, so a half-filled document still renders.
 */
export async function getStudioPage(): Promise<StudioPageContent | null> {
	const raw = await client.fetch<RawStudioPage | null>(STUDIO_PAGE_QUERY, {}, fetchOptions);

	if (!raw) return null;

	return {
		heroBackgroundUrl: raw.heroBackground
			? urlForImage(raw.heroBackground).width(HERO_IMAGE_WIDTH).auto('format').url()
			: null,
		heroEyebrow: raw.heroEyebrow ?? null,
		heroTitle: raw.heroTitle ?? null,
		heroTitleAccent: raw.heroTitleAccent ?? null,
		heroCopy: raw.heroCopy ?? null,

		painterEyebrow: raw.painterEyebrow ?? null,
		painterName: raw.painterName ?? null,
		painterPortraitUrl: raw.painterPortrait
			? urlForImage(raw.painterPortrait).width(PORTRAIT_IMAGE_WIDTH).auto('format').url()
			: null,
		painterPortraitAlt: raw.painterPortraitAlt ?? null,
		storyQuote: raw.storyQuote ?? null,
		storyParagraphs: cleanStrings(raw.storyParagraphs),
		focusCards: (raw.focusCards ?? []).map(toFocusCard),

		approachEyebrow: raw.approachEyebrow ?? null,
		approachTitle: raw.approachTitle ?? null,
		approachTitleAccent: raw.approachTitleAccent ?? null,
		approachPillars: (raw.approachPillars ?? []).map(toPillar),

		competitionEyebrow: raw.competitionEyebrow ?? null,
		competitionTitle: raw.competitionTitle ?? null,
		competitionTitleAccent: raw.competitionTitleAccent ?? null,
		competitionCta: raw.competitionCta ?? null,
		competitionFeatured: (raw.competitionFeatured ?? []).map(toShowcaseCard),
		competitionShowcase: (raw.competitionShowcase ?? []).map(toShowcaseCard),

		ctaEyebrow: raw.ctaEyebrow ?? null,
		ctaTitle: raw.ctaTitle ?? null,
		ctaCopy: raw.ctaCopy ?? null,
		ctaPrimary: raw.ctaPrimary ?? null,
		ctaSecondary: raw.ctaSecondary ?? null,
	};
}
