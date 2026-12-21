import {defineQuery} from 'next-sanity';
import type {SanityImageSource} from '@sanity/image-url';
import {client} from './client';
import {urlForImage} from './image';
import type {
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
      imageUrl,
      alt,
      gallerySetName,
      icon,
      description,
      startingPrice
    },
    featuredPiece{
      title,
      description,
      imageUrl,
      alt,
      gallerySetName
    },
    serviceTiers[]{
      icon,
      title,
      description,
      startingPrice
    },
    pricingNote,
    scopeNote,
    ctaLabel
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

/* ─── raw GROQ shapes ─── */

/** A card as GROQ returns it — the union of the showcase and service-tier shapes. */
interface RawCard {
	title?: string;
	meta?: string;
	imageUrl?: string;
	alt?: string;
	gallerySetName?: string;
	icon?: string;
	description?: string;
	startingPrice?: string;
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
	featuredPiece?: FeaturedPieceContent | null;
	serviceTiers?: ServiceTierContent[] | null;
	pricingNote?: string | null;
	scopeNote?: string | null;
	ctaLabel?: string | null;
}

interface RawHomepage {
	heroBackground?: SanityImageSource | null;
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

function toShowcaseCard(card: RawCard): ShowcaseCardContent {
	return {
		title: card.title ?? '',
		meta: card.meta,
		imageUrl: card.imageUrl ?? '',
		alt: card.alt ?? '',
		gallerySetName: card.gallerySetName ?? card.title ?? '',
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
				cards: (block.cards ?? []).map(toShowcaseCard),
				featuredPiece: block.featuredPiece ?? undefined,
			};

		case 'commissions':
			return {
				_key: key,
				_type: 'commissions',
				eyebrow: block.eyebrow ?? undefined,
				headline: block.headline ?? undefined,
				intro: block.intro ?? undefined,
				serviceTiers: block.serviceTiers ?? undefined,
				pricingNote: block.pricingNote ?? undefined,
				scopeNote: block.scopeNote ?? undefined,
				ctaLabel: block.ctaLabel ?? undefined,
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
		heroTitle: raw.heroTitle ?? null,
		heroTitleLine2: raw.heroTitleLine2 ?? null,
		heroCopy: raw.heroCopy ?? null,
		heroPrimaryCta: raw.heroPrimaryCta ?? null,
		heroSecondaryCta: raw.heroSecondaryCta ?? null,
		sections,
	};
}
