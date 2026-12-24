/**
 * Content shapes shared by the Sanity fetch layer and the band components.
 *
 * Kept free of runtime imports so a client component can import these types
 * without dragging the Sanity client into the browser bundle.
 */

/** A label + destination pair — the hero CTAs. */
export interface CtaContent {
	label: string;
	href: string;
}

/** One card in the Selected Work showcase row. */
export interface ShowcaseCardContent {
	title: string;
	meta?: string;
	/**
	 * Resolved CDN URL for the uploaded artwork; empty when none is uploaded, in
	 * which case the band falls back to its shipped image.
	 */
	imageUrl: string;
	alt: string;
	/** Gallery set name — matches an entry in the gallery so the lightbox opens. */
	gallerySetName: string;
}

/** The full-width featured piece beneath the showcase row. */
export interface FeaturedPieceContent {
	title: string;
	/** Eyebrow above the title, e.g. `Featured Build · Archive`. */
	meta?: string;
	description?: string;
	/**
	 * Resolved CDN URL for the uploaded artwork; empty when none is uploaded, in
	 * which case the band falls back to its shipped image.
	 */
	imageUrl: string;
	alt: string;
	gallerySetName: string;
	/** Underlined link at the foot of the card. */
	actionLabel?: string;
	actionHref?: string;
}

/** Content for the Selected Work band. */
export interface SelectedWorkContent {
	eyebrow: string;
	headline: string;
	intro: string;
	/** Link beside the headline — through to the gallery. */
	ctaLabel: string;
	ctaHref: string;
	cards: ShowcaseCardContent[];
	featuredPiece: FeaturedPieceContent;
}

/** Icon keys the Commissions band maps to UI icons. */
export type ServiceTierIcon = 'potion' | 'brush' | 'dice';

/** One of the three service tiers. */
export interface ServiceTierContent {
	icon?: ServiceTierIcon;
	title: string;
	description: string;
	startingPrice: string;
}

/** Content for the Commissions band. */
export interface CommissionsContent {
	eyebrow: string;
	headline: string;
	intro: string;
	serviceTiers: ServiceTierContent[];
	/** "See Pricing & Details" link beside the headline. */
	headCta?: CtaContent;
	scopeLabel: string;
	scopeNote: string;
	scopeFootnote: string;
	ctaLabel: string;
	closingTitle: string;
	closingCopy: string;
	closingPrimary?: CtaContent;
	closingSecondary?: CtaContent;
}

/** Icon keys the Competition Record band maps to UI icons. */
export type AwardIcon = 'crown' | 'crest' | 'sparkles' | 'gem';

/** One award card in the Competition Record strip. */
export interface AwardItemContent {
	icon?: AwardIcon;
	label: string;
	title: string;
	copy: string;
}

/** Content for the Competition Record band. */
export interface CompetitionRecordContent {
	eyebrow: string;
	headline: string;
	ctaLabel: string;
	ctaHref: string;
	awards: AwardItemContent[];
}

/* ─── page-builder block content ─── */

/** A standalone eyebrow / headline / copy band. */
export interface SectionHeadBlockContent {
	eyebrow?: string;
	headline?: string;
	copy?: string;
}

/** A standalone call-to-action button. */
export interface CtaBlockContent {
	variant?: 'primary' | 'secondary';
	label?: string;
	href?: string;
}

/** A standalone note / aside. */
export interface NotificationBlockContent {
	label?: string;
	text?: string;
}

/** A row of icon-led feature cards. */
export interface FeatureCardsBlockContent {
	cards?: ServiceTierContent[];
}

/**
 * A page-body block as it arrives from Sanity — a discriminated union keyed by
 * `_type`. Fields are partial because a block may be unfilled; the renderer and
 * each band fall back to their designed defaults.
 */
export type PageBuilderBlock =
	| ({_key: string; _type: 'selectedWork'; enabled?: boolean} & Partial<SelectedWorkContent>)
	| ({_key: string; _type: 'commissions'; enabled?: boolean} & Partial<CommissionsContent>)
	| ({_key: string; _type: 'competitionRecord'; enabled?: boolean} & Partial<CompetitionRecordContent>)
	| ({_key: string; _type: 'sectionHead'; enabled?: boolean} & SectionHeadBlockContent)
	| ({_key: string; _type: 'ctaButton'; enabled?: boolean} & CtaBlockContent)
	| ({_key: string; _type: 'notificationBlock'; enabled?: boolean} & NotificationBlockContent)
	| ({_key: string; _type: 'featureCards'; enabled?: boolean} & FeatureCardsBlockContent);

/** Everything the landing page needs, resolved from Sanity. */
export interface HomepageContent {
	heroBackgroundUrl: string | null;
	heroEyebrow: string | null;
	heroTitle: string | null;
	heroTitleLine2: string | null;
	heroCopy: string | null;
	heroPrimaryCta: CtaContent | null;
	heroSecondaryCta: CtaContent | null;
	/** The ordered page body — bands and atomic blocks. */
	sections: PageBuilderBlock[];
}

/* ─── commissions page ─── */

/** Icon keys the Commissions pricing grid maps to UI icons. */
export type PricingTierIcon = 'dice' | 'gem' | 'brush';

/** One starting-price card in the Commissions pricing grid. */
export interface PricingTierContent {
	tier: string;
	icon?: PricingTierIcon;
	price: string;
	detail: string;
}

/** One node in the Commissions process timeline. */
export interface ProcessStepContent {
	step: string;
	title: string;
	copy: string;
}

/** One bullet in the Commissions request checklist — a bold label plus its detail. */
export interface ChecklistItemContent {
	label: string;
	detail: string;
}

/**
 * Everything the commissions page needs, resolved from Sanity.
 *
 * The page owns a designed default for every field, so each value is nullable
 * and each list may be empty — the page falls back rather than rendering blank.
 */
export interface CommissionsPageContent {
	heroBackgroundUrl: string | null;
	heroEyebrow: string | null;
	heroTitle: string | null;
	/** Italic salmon tail rendered inline after `heroTitle`. */
	heroTitleAccent: string | null;
	heroCopy: string | null;
	heroPrimaryCta: CtaContent | null;
	heroSecondaryCta: CtaContent | null;

	pricingEyebrow: string | null;
	pricingTitle: string | null;
	pricingCopy: string | null;
	pricingTiers: PricingTierContent[];
	pricingNote: string | null;

	scopeEyebrow: string | null;
	scopeTitle: string | null;
	scopeCopy: string | null;
	scopeAccepted: string[];
	scopeDeclined: string[];

	processEyebrow: string | null;
	processTitle: string | null;
	processCopy: string | null;
	processSteps: ProcessStepContent[];

	ctaTitle: string | null;
	ctaCopy: string | null;
	ctaPrimary: CtaContent | null;
	ctaSecondary: CtaContent | null;
	ctaChecklistLabel: string | null;
	ctaChecklist: ChecklistItemContent[];
}

/* ─── studio page ─── */

/** Icon keys the Studio approach pillars map to UI icons. */
export type StudioPillarIcon = 'paintbrush' | 'flame' | 'shield';

/** One card in the Studio story's focus row (Display & Contest / Small Batches). */
export interface StudioFocusCardContent {
	title: string;
	label: string;
	description: string;
}

/** One pillar in the Studio approach strip. */
export interface StudioPillarContent {
	icon?: StudioPillarIcon;
	title: string;
	description: string;
}

/** One card in the Studio competition showcase — a featured or showcase-row card. */
export interface StudioShowcaseCardContent {
	/** Resolved CDN URL for the card artwork, or `null` when none is uploaded. */
	imageUrl: string | null;
	alt: string;
	badgeLabel: string;
	/** Optional right-aligned label (featured cards only). */
	label?: string;
	title: string;
	description: string;
}

/**
 * Everything the Studio page needs, resolved from Sanity.
 *
 * The page owns a designed default for every field, so each value is nullable
 * and each list may be empty — the page falls back rather than rendering blank.
 * Headline pairs split the leading text (`…Title`) from its italic accent tail
 * (`…TitleAccent`).
 */
export interface StudioPageContent {
	heroBackgroundUrl: string | null;
	heroEyebrow: string | null;
	heroTitle: string | null;
	heroTitleAccent: string | null;
	heroCopy: string | null;

	painterEyebrow: string | null;
	painterName: string | null;
	painterPortraitUrl: string | null;
	painterPortraitAlt: string | null;
	storyQuote: string | null;
	storyParagraphs: string[];
	focusCards: StudioFocusCardContent[];

	approachEyebrow: string | null;
	approachTitle: string | null;
	approachTitleAccent: string | null;
	approachPillars: StudioPillarContent[];

	competitionEyebrow: string | null;
	competitionTitle: string | null;
	competitionTitleAccent: string | null;
	competitionCta: CtaContent | null;
	competitionFeatured: StudioShowcaseCardContent[];
	competitionShowcase: StudioShowcaseCardContent[];

	ctaEyebrow: string | null;
	ctaTitle: string | null;
	ctaCopy: string | null;
	ctaPrimary: CtaContent | null;
	ctaSecondary: CtaContent | null;
}

/* ─── gallery ─── */

/**
 * A gallery filter category — a stable key, the chip label and an optional
 * default price for the pieces it groups. Structurally identical to the UI's
 * `GalleryCategory`, but declared here so the data layer stays dependency-free.
 */
export interface GalleryCategoryContent {
	key: string;
	label: string;
	/** Default price for pieces in this category (in CAD). */
	price?: number;
}

/** A piece's availability state, rendered as the card's corner stamp. */
export type GalleryItemStatus = 'available' | 'sold' | 'medalists';

/**
 * One gallery piece in its resolved form. `id` is derived at transform time
 * (`${category}/${slug(name)}`) rather than stored, so it can never drift from
 * the name it is built from.
 */
export interface GalleryItemContent {
	/** Stable identifier, unique within the gallery — used as the React key. */
	id: string;
	name: string;
	categories: string[];
	/** Image URLs; the first is the card thumbnail. */
	images: string[];
	/** Optional price override (in CAD). */
	price?: number;
	/** Mark the piece as sold / out of stock. */
	sold?: boolean;
	/** Category / scale line under the title, e.g. `CONTEST ENTRY · 32MM`. */
	label?: string;
	/** Corner stamp on the gallery card. */
	status?: GalleryItemStatus;
	/** Collection tag shown in place of a price on a sold / archived piece. */
	tag?: string;
}

/** Everything the gallery page needs, resolved from Sanity. */
export interface GalleryContent {
	categories: GalleryCategoryContent[];
	items: GalleryItemContent[];
	/** Search field placeholder from the `gallery` singleton. */
	searchPlaceholder?: string;
	/** Hero artwork URL, or `null` when none is uploaded. */
	heroBackgroundUrl: string | null;
	heroEyebrow: string | null;
	heroTitle: string | null;
	/** Italic salmon tail rendered inline after `heroTitle`. */
	heroTitleAccent: string | null;
	heroCopy: string | null;
	/** Total pieces in the collection — the count readout tail. */
	collectionCount: number | null;
	ctaEyebrow: string | null;
	ctaTitle: string | null;
	ctaCopy: string | null;
	ctaPrimary: CtaContent | null;
	ctaSecondary: CtaContent | null;
}

/* ─── archive page ─── */

/** How an archive card spans the grid. */
export type ArchiveCardSize =
	| 'feature'
	| 'square'
	| 'portrait'
	| 'wide'
	| 'landscape';

/** One framed photo in a case study — resolved URL plus its alt text. */
export interface ArchiveImageContent {
	imageUrl: string | null;
	alt: string;
}

/**
 * One piece in the archive: the grid card plus its build-notes case study. The
 * modal numeral is derived from the piece's order, so it is not stored here.
 */
export interface ArchivePieceContent {
	title: string;
	/** Case-study tag shown in the modal header. */
	tag: string;
	/** Optional category pill on the grid card. */
	badge: string;
	/** Short line under the card title. */
	meta: string;
	size: ArchiveCardSize;
	description: string;
	/** Extra paragraphs shown under the description in the case study. */
	paragraphs: string[];
	quote: string;
	notes: string[];
	mainImageUrl: string | null;
	mainImageAlt: string;
	detailImages: ArchiveImageContent[];
}

/**
 * Everything the archive page needs, resolved from Sanity.
 *
 * The page owns a designed default for every field, so each value is nullable
 * and each list may be empty — the page falls back rather than rendering blank.
 */
export interface ArchivePageContent {
	heroBackgroundUrl: string | null;
	heroEyebrow: string | null;
	heroTitle: string | null;
	heroTitleAccent: string | null;
	heroCopy: string | null;

	workEyebrow: string | null;
	workTitle: string | null;
	workHint: string | null;
	pieces: ArchivePieceContent[];

	ctaEyebrow: string | null;
	ctaTitle: string | null;
	ctaCopy: string | null;
	ctaPrimary: CtaContent | null;
	ctaSecondary: CtaContent | null;
}
