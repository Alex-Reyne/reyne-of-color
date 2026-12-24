import {defineQuery} from 'next-sanity';
import type {SanityImageSource} from '@sanity/image-url';
import {client} from './client';
import {urlForImage} from './image';
import type {
	AwardIcon,
	AwardItemContent,
	CtaContent,
	FeaturedPieceContent,
	HomepageContent,
	PageBuilderBlock,
	ServiceTierContent,
	ServiceTierIcon,
	ShowcaseCardContent,
} from './types';

/* ─── query ─── */

const HOMEPAGE_QUERY = defineQuery(`*[_type == "homepage"][0]{
  heroBackground,
  heroEyebrow,
  heroTitle,
  heroTitleLine2,
  heroCopy,
  heroPrimaryCta{label, href},
  heroSecondaryCta{label, href},
  sections[]{
    _key,
    _type,
    enabled,
    eyebrow,
    headline,
    intro,
    copy,
    variant,
    label,
    href,
    text,
    cards[]{
      title,
      meta,
      image,
      alt,
      gallerySetName,
      icon,
      description,
      startingPrice
    },
    featuredPiece{
      title,
      meta,
      description,
      image,
      alt,
      gallerySetName,
      actionLabel,
      actionHref
    },
    serviceTiers[]{
      icon,
      title,
      description,
      startingPrice
    },
    headCta{label, href},
    scopeLabel,
    scopeNote,
    scopeFootnote,
    ctaLabel,
    closingTitle,
    closingCopy,
    closingPrimary{label, href},
    closingSecondary{label, href},
    ctaHref,
    awards[]{
      icon,
      label,
      title,
      copy
    }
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

/** Width requested for a showcase card's artwork; `auto('format')` serves WebP/AVIF per browser. */
const CARD_IMAGE_WIDTH = 1600;

/** Width requested for the full-width featured artwork. */
const FEATURED_IMAGE_WIDTH = 2000;

/* ─── raw GROQ shapes ─── */

/** A card as GROQ returns it — the union of the showcase and service-tier shapes. */
interface RawCard {
	title?: string;
	meta?: string;
	image?: SanityImageSource | null;
	alt?: string;
	gallerySetName?: string;
	icon?: string;
	description?: string;
	startingPrice?: string;
}

/** One award as GROQ returns it. */
interface RawAward {
	icon?: string | null;
	label?: string | null;
	title?: string | null;
	copy?: string | null;
}

/** The full-width featured piece as GROQ returns it — an image asset plus its copy. */
interface RawFeaturedPiece {
	title?: string | null;
	meta?: string | null;
	description?: string | null;
	image?: SanityImageSource | null;
	alt?: string | null;
	gallerySetName?: string | null;
	actionLabel?: string | null;
	actionHref?: string | null;
}

/** A page-body block as GROQ returns it: only `_type` is reliable, all else optional. */
interface RawBlock {
	_key?: string;
	_type?: string;
	enabled?: boolean;
	eyebrow?: string | null;
	headline?: string | null;
	intro?: string | null;
	copy?: string | null;
	variant?: string | null;
	label?: string | null;
	href?: string | null;
	text?: string | null;
	cards?: RawCard[] | null;
	featuredPiece?: RawFeaturedPiece | null;
	serviceTiers?: ServiceTierContent[] | null;
	headCta?: CtaContent | null;
	scopeLabel?: string | null;
	scopeNote?: string | null;
	scopeFootnote?: string | null;
	ctaLabel?: string | null;
	closingTitle?: string | null;
	closingCopy?: string | null;
	closingPrimary?: CtaContent | null;
	closingSecondary?: CtaContent | null;
	ctaHref?: string | null;
	awards?: RawAward[] | null;
}

interface RawHomepage {
	heroBackground?: SanityImageSource | null;
	heroEyebrow?: string | null;
	heroTitle?: string | null;
	heroTitleLine2?: string | null;
	heroCopy?: string | null;
	heroPrimaryCta?: CtaContent | null;
	heroSecondaryCta?: CtaContent | null;
	sections?: RawBlock[] | null;
}

/* ─── transform ─── */

function isTierIcon(value: string | undefined): value is ServiceTierIcon {
	return value === 'potion' || value === 'brush' || value === 'dice';
}

function isAwardIcon(value: string | undefined): value is AwardIcon {
	return value === 'crown' || value === 'crest' || value === 'sparkles' || value === 'gem';
}

function toAward(award: RawAward): AwardItemContent {
	return {
		icon: isAwardIcon(award.icon ?? undefined) ? (award.icon as AwardIcon) : undefined,
		label: award.label ?? '',
		title: award.title ?? '',
		copy: award.copy ?? '',
	};
}

function toShowcaseCard(card: RawCard): ShowcaseCardContent {
	return {
		title: card.title ?? '',
		meta: card.meta,
		// Uploaded asset resolved to a CDN URL; the band falls back to its shipped image when empty.
		imageUrl: card.image
			? urlForImage(card.image).width(CARD_IMAGE_WIDTH).auto('format').url()
			: '',
		alt: card.alt ?? '',
		gallerySetName: card.gallerySetName ?? card.title ?? '',
	};
}

function toFeaturedPiece(piece: RawFeaturedPiece): FeaturedPieceContent {
	return {
		title: piece.title ?? '',
		meta: piece.meta ?? undefined,
		description: piece.description ?? undefined,
		// Uploaded asset resolved to a CDN URL; the band falls back to its shipped image when empty.
		imageUrl: piece.image
			? urlForImage(piece.image).width(FEATURED_IMAGE_WIDTH).auto('format').url()
			: '',
		alt: piece.alt ?? '',
		gallerySetName: piece.gallerySetName ?? '',
		actionLabel: piece.actionLabel ?? undefined,
		actionHref: piece.actionHref ?? undefined,
	};
}

function toServiceTier(card: RawCard): ServiceTierContent {
	return {
		icon: isTierIcon(card.icon) ? card.icon : undefined,
		title: card.title ?? '',
		description: card.description ?? '',
		startingPrice: card.startingPrice ?? '',
	};
}

/**
 * Narrow a raw block to a renderable page-builder block, or `null` when it is an
 * unknown type or switched off. Builds the object explicitly so no field of the
 * other block types leaks in.
 */
function toBlock(block: RawBlock): PageBuilderBlock | null {
	if (block.enabled === false) return null;
	const key = block._key ?? block._type ?? 'block';

	switch (block._type) {
		case 'selectedWork':
			return {
				_key: key,
				_type: 'selectedWork',
				eyebrow: block.eyebrow ?? undefined,
				headline: block.headline ?? undefined,
				intro: block.intro ?? undefined,
				ctaLabel: block.ctaLabel ?? undefined,
				ctaHref: block.ctaHref ?? undefined,
				cards: (block.cards ?? []).map(toShowcaseCard),
				featuredPiece: block.featuredPiece ? toFeaturedPiece(block.featuredPiece) : undefined,
			};

		case 'commissions':
			return {
				_key: key,
				_type: 'commissions',
				eyebrow: block.eyebrow ?? undefined,
				headline: block.headline ?? undefined,
				intro: block.intro ?? undefined,
				serviceTiers: block.serviceTiers ?? undefined,
				headCta: block.headCta ?? undefined,
				scopeLabel: block.scopeLabel ?? undefined,
				scopeNote: block.scopeNote ?? undefined,
				scopeFootnote: block.scopeFootnote ?? undefined,
				ctaLabel: block.ctaLabel ?? undefined,
				closingTitle: block.closingTitle ?? undefined,
				closingCopy: block.closingCopy ?? undefined,
				closingPrimary: block.closingPrimary ?? undefined,
				closingSecondary: block.closingSecondary ?? undefined,
			};

		case 'competitionRecord':
			return {
				_key: key,
				_type: 'competitionRecord',
				eyebrow: block.eyebrow ?? undefined,
				headline: block.headline ?? undefined,
				ctaLabel: block.ctaLabel ?? undefined,
				ctaHref: block.ctaHref ?? undefined,
				awards: (block.awards ?? []).map(toAward),
			};

		case 'sectionHead':
			return {
				_key: key,
				_type: 'sectionHead',
				eyebrow: block.eyebrow ?? undefined,
				headline: block.headline ?? undefined,
				copy: block.copy ?? undefined,
			};

		case 'ctaButton':
			return {
				_key: key,
				_type: 'ctaButton',
				variant: block.variant === 'secondary' ? 'secondary' : 'primary',
				label: block.label ?? undefined,
				href: block.href ?? undefined,
			};

		case 'notificationBlock':
			return {
				_key: key,
				_type: 'notificationBlock',
				label: block.label ?? undefined,
				text: block.text ?? undefined,
			};

		case 'featureCards':
			return {
				_key: key,
				_type: 'featureCards',
				cards: (block.cards ?? []).map(toServiceTier),
			};

		default:
			return null;
	}
}

/**
 * Fetch the homepage document.
 *
 * Returns `null` when no document exists yet, so the page can render the
 * shipped defaults instead of an empty shell.
 */
export async function getHomepage(): Promise<HomepageContent | null> {
	const raw = await client.fetch<RawHomepage | null>(HOMEPAGE_QUERY, {}, fetchOptions);

	if (!raw) return null;

	const sections = (raw.sections ?? [])
		.map(toBlock)
		.filter((block): block is PageBuilderBlock => block !== null);

	return {
		heroBackgroundUrl: raw.heroBackground
			? urlForImage(raw.heroBackground).width(2400).auto('format').url()
			: null,
		heroEyebrow: raw.heroEyebrow ?? null,
		heroTitle: raw.heroTitle ?? null,
		heroTitleLine2: raw.heroTitleLine2 ?? null,
		heroCopy: raw.heroCopy ?? null,
		heroPrimaryCta: raw.heroPrimaryCta ?? null,
		heroSecondaryCta: raw.heroSecondaryCta ?? null,
		sections,
	};
}
