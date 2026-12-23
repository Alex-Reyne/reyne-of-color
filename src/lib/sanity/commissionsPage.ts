import {defineQuery} from 'next-sanity';
import type {SanityImageSource} from '@sanity/image-url';
import {client} from './client';
import {urlForImage} from './image';
import type {
	ChecklistItemContent,
	CommissionsPageContent,
	CtaContent,
	PricingTierContent,
	PricingTierIcon,
	ProcessStepContent,
} from './types';

/* ─── query ─── */

const COMMISSIONS_PAGE_QUERY = defineQuery(`*[_type == "commissionsPage"][0]{
  heroBackground,
  heroEyebrow,
  heroTitle,
  heroTitleAccent,
  heroCopy,
  heroPrimaryCta{label, href},
  heroSecondaryCta{label, href},
  pricingEyebrow,
  pricingTitle,
  pricingCopy,
  pricingTiers[]{tier, icon, price, detail},
  pricingNote,
  scopeEyebrow,
  scopeTitle,
  scopeCopy,
  scopeAccepted,
  scopeDeclined,
  processEyebrow,
  processTitle,
  processCopy,
  processSteps[]{step, title, copy},
  ctaTitle,
  ctaCopy,
  ctaPrimary{label, href},
  ctaSecondary{label, href},
  ctaChecklistLabel,
  ctaChecklist[]{label, detail}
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

/* ─── raw GROQ shapes ─── */

interface RawPricingTier {
	tier?: string | null;
	icon?: string | null;
	price?: string | null;
	detail?: string | null;
}

interface RawProcessStep {
	step?: string | null;
	title?: string | null;
	copy?: string | null;
}

interface RawChecklistItem {
	label?: string | null;
	detail?: string | null;
}

/** The commissions-page document as GROQ returns it — every field optional. */
interface RawCommissionsPage {
	heroBackground?: SanityImageSource | null;
	heroEyebrow?: string | null;
	heroTitle?: string | null;
	heroTitleAccent?: string | null;
	heroCopy?: string | null;
	heroPrimaryCta?: CtaContent | null;
	heroSecondaryCta?: CtaContent | null;
	pricingEyebrow?: string | null;
	pricingTitle?: string | null;
	pricingCopy?: string | null;
	pricingTiers?: RawPricingTier[] | null;
	pricingNote?: string | null;
	scopeEyebrow?: string | null;
	scopeTitle?: string | null;
	scopeCopy?: string | null;
	scopeAccepted?: string[] | null;
	scopeDeclined?: string[] | null;
	processEyebrow?: string | null;
	processTitle?: string | null;
	processCopy?: string | null;
	processSteps?: RawProcessStep[] | null;
	ctaTitle?: string | null;
	ctaCopy?: string | null;
	ctaPrimary?: CtaContent | null;
	ctaSecondary?: CtaContent | null;
	ctaChecklistLabel?: string | null;
	ctaChecklist?: RawChecklistItem[] | null;
}

/* ─── transform ─── */

function isPricingIcon(value: string | undefined): value is PricingTierIcon {
	return value === 'dice' || value === 'gem' || value === 'brush';
}

function toPricingTier(raw: RawPricingTier): PricingTierContent {
	return {
		tier: raw.tier ?? '',
		icon: isPricingIcon(raw.icon ?? undefined) ? (raw.icon as PricingTierIcon) : undefined,
		price: raw.price ?? '',
		detail: raw.detail ?? '',
	};
}

function toProcessStep(raw: RawProcessStep): ProcessStepContent {
	return {
		step: raw.step ?? '',
		title: raw.title ?? '',
		copy: raw.copy ?? '',
	};
}

function toChecklistItem(raw: RawChecklistItem): ChecklistItemContent {
	return {
		label: raw.label ?? '',
		detail: raw.detail ?? '',
	};
}

/** Drop empty rows so a half-filled list never renders a blank bullet. */
function cleanStrings(list?: string[] | null): string[] {
	return (list ?? []).filter(value => value.trim().length > 0);
}

/**
 * Fetch the commissions-page document.
 *
 * Returns `null` when no document exists yet, so the page can render the
 * shipped defaults instead of an empty shell. Every band resolves its own
 * fallback from the returned content, so a half-filled document still renders.
 */
export async function getCommissionsPage(): Promise<CommissionsPageContent | null> {
	const raw = await client.fetch<RawCommissionsPage | null>(
		COMMISSIONS_PAGE_QUERY,
		{},
		fetchOptions,
	);

	if (!raw) return null;

	return {
		heroBackgroundUrl: raw.heroBackground
			? urlForImage(raw.heroBackground).width(HERO_IMAGE_WIDTH).auto('format').url()
			: null,
		heroEyebrow: raw.heroEyebrow ?? null,
		heroTitle: raw.heroTitle ?? null,
		heroTitleAccent: raw.heroTitleAccent ?? null,
		heroCopy: raw.heroCopy ?? null,
		heroPrimaryCta: raw.heroPrimaryCta ?? null,
		heroSecondaryCta: raw.heroSecondaryCta ?? null,

		pricingEyebrow: raw.pricingEyebrow ?? null,
		pricingTitle: raw.pricingTitle ?? null,
		pricingCopy: raw.pricingCopy ?? null,
		pricingTiers: (raw.pricingTiers ?? []).map(toPricingTier),
		pricingNote: raw.pricingNote ?? null,

		scopeEyebrow: raw.scopeEyebrow ?? null,
		scopeTitle: raw.scopeTitle ?? null,
		scopeCopy: raw.scopeCopy ?? null,
		scopeAccepted: cleanStrings(raw.scopeAccepted),
		scopeDeclined: cleanStrings(raw.scopeDeclined),

		processEyebrow: raw.processEyebrow ?? null,
		processTitle: raw.processTitle ?? null,
		processCopy: raw.processCopy ?? null,
		processSteps: (raw.processSteps ?? []).map(toProcessStep),

		ctaTitle: raw.ctaTitle ?? null,
		ctaCopy: raw.ctaCopy ?? null,
		ctaPrimary: raw.ctaPrimary ?? null,
		ctaSecondary: raw.ctaSecondary ?? null,
		ctaChecklistLabel: raw.ctaChecklistLabel ?? null,
		ctaChecklist: (raw.ctaChecklist ?? []).map(toChecklistItem),
	};
}
