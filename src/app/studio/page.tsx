import type {ReactNode} from 'react';
import Image from 'next/image';
import {
	ButtonLink,
	Card,
	ContentBox,
	Flame,
	Footer,
	Hero,
	NavBar,
	Paintbrush,
	SectionHead,
	Shield,
} from '@/components/ui';
import {getStudioPage} from '@/lib/sanity/studioPage';
import type {
	StudioFocusCardContent,
	StudioPillarContent,
	StudioPillarIcon,
	StudioShowcaseCardContent,
} from '@/lib/sanity/types';
import {NAV_ITEMS} from '@/lib/site';
import styles from './page.module.css';

/* ─── Fallbacks ───────────────────────────────────────────────────────────── */

/** Copy and artwork used wherever the Sanity document leaves a field empty. */
const HERO_FALLBACK = {
	background: '/high-priestess.jpg',
	eyebrow: 'About the Studio',
	title: 'The',
	titleAccent: 'Studio',
	copy: 'Background, studio philosophy, and competition history — how Alexander Reyne approaches miniature painting.',
};

/** The painter's name, portrait and the pull quote that opens the callout. */
const PAINTER_FALLBACK = {
	eyebrow: 'The Painter',
	name: 'Alexander Reyne',
	portrait: '/display-feature-image.jpg',
	portraitAlt: 'Nameless Hero — hand-painted competition miniature',
	quote:
		'“Every model starts the same way: good prep, clear lighting decisions, and taking the time to get the transitions right.”',
};

/** The two studio-focus cards beneath the callout. */
const FOCUS_FALLBACK: StudioFocusCardContent[] = [
	{
		title: 'Display & Contest',
		label: 'Primary Focus',
		description:
			'Custom basing, NMM, and OSL built for showcase shelves and judged competition floors.',
	},
	{
		title: 'Small Batches',
		label: 'Studio Workflow',
		description:
			'Taking on 1–5 figure projects at a time so each piece gets direct communication and dedicated bench hours.',
	},
];

/** Bio paragraphs shown under the pull quote. */
const STORY_FALLBACK = [
	'Reyne of Color is a solo miniature painting studio focused on one-off display pieces, competition entries, and small-batch tabletop projects. Rather than rushing through bulk army orders, every piece stays on the bench until the brushwork, basing, and finish hold up under close inspection.',
	'From non-metallic metals and object-source lighting to hand-sculpted bases and kitbashed dioramas, the goal is always the same: make the sculpt read cleanly from across the table and reward a closer look under studio light.',
];

/** The approach heading plus its three pillars. */
const APPROACH_FALLBACK = {
	eyebrow: 'Studio Approach',
	title: 'Built for',
	titleAccent: 'Close Inspection.',
};

const PILLARS_FALLBACK: StudioPillarContent[] = [
	{
		icon: 'paintbrush',
		title: 'Clean Prep & Basing',
		description:
			'Mold lines cleared, gaps filled, and bases built from scratch with sculpted terrain, resin water, or cast elements.',
	},
	{
		icon: 'flame',
		title: 'Lighting & Contrast',
		description:
			'Intentional value placement, non-metallic metals (NMM), and object-source lighting (OSL) that guide the eye.',
	},
	{
		icon: 'shield',
		title: 'Matte Archival Finish',
		description:
			'Sealed in durable matte varnish so display pieces and tabletop characters hold up without unwanted shine.',
	},
];

/** The competition showcase heading, its CTA and the two card rows. */
const RECORD_FALLBACK = {
	eyebrow: 'Exhibitions & Events',
	title: 'Competition',
	titleAccent: 'Showcase',
	cta: {label: 'Explore Commissions', href: '/commissions'},
};

/** The two large featured cards at the top of the showcase. */
const FEATURED_FALLBACK: StudioShowcaseCardContent[] = [
	{
		imageUrl: '/display-feature-image.jpg',
		alt: 'Display-grade painted miniatures alongside Game Con Canada competition medals',
		badgeLabel: '2026',
		label: 'Display & Contest',
		title: 'Game Con Canada — Display & Competition Entries',
		description:
			'Display-grade entries painted for the competition floor, including Nameless Hero and custom-based showcase pieces.',
	},
	{
		imageUrl: '/2b-feature-image.jpg',
		alt: 'Hand-painted display miniature shown beside a competition medal',
		badgeLabel: 'Competition Award',
		label: 'Medal Winner',
		title: 'Red’s Choice Award — Morrigan',
		description:
			'Single-figure competition entry awarded the Red’s Choice medal for brushwork, colour harmony, and finish.',
	},
];

/** The smaller cards in the row beneath the featured pair. */
const SHOWCASE_FALLBACK: StudioShowcaseCardContent[] = [
	{
		imageUrl: '/beyond-the-wall-case-study.jpg',
		alt: 'Beyond The Wall competition diorama with hand-sculpted terrain and resin water',
		badgeLabel: 'Red Claw Gaming · 2025',
		title: 'Spooky Spectacular — Beyond The Wall',
		description: 'Multi-kit diorama with hand-sculpted terrain and resin water.',
	},
	{
		imageUrl: '/contest-models/Casca/Completed/casca-bust-front.jpg',
		alt: 'Hand-painted Casca bust with warm amber light and cool steel-blue NMM shadows',
		badgeLabel: 'In-House Studio',
		title: 'Display Busts & Sculpted Dioramas',
		description: 'Custom 3D prints, busts, and cast pieces built around NMM and OSL.',
	},
	{
		imageUrl: '/kirby-feature-image.jpg',
		alt: 'Hand-painted Kirby artisan mechanical keycaps on a dark slate backdrop',
		badgeLabel: 'Tabletop to Display',
		title: 'Artisan Keycaps & Small Batches',
		description: 'Hand-painted mechanical keycaps and 1–5 figure commission runs.',
	},
];

/** The closing call-to-action copy and its two actions. */
const CTA_FALLBACK = {
	eyebrow: 'Next Step',
	title: 'Have a piece in mind?',
	copy: 'Commissions are open for single heroes, display models, and custom objects. Browse finished work in the gallery or check rates to start a brief.',
	primary: {label: 'Explore Commissions', href: '/commissions'},
	secondary: {label: 'Open Gallery', href: '/gallery'},
};

/** Sanity icon keys mapped to the curated icons the approach pillars render. */
const PILLAR_ICONS: Record<StudioPillarIcon, ReactNode> = {
	paintbrush: <Paintbrush />,
	flame: <Flame />,
	shield: <Shield />,
};

/* ─── Showcase card ───────────────────────────────────────────────────────── */

/**
 * One card in the competition showcase.
 *
 * `featured` picks the larger top-row treatment (bigger type, a right-aligned
 * label, and the salmon rule on the second card); `number` is passed in so the
 * bottom row keeps counting after the featured pair. Local to this page — the
 * layout is not reused elsewhere, so it stays here rather than in the library.
 */
function StudioShowcaseCard({
	card,
	featured,
	number,
}: {
	card: StudioShowcaseCardContent;
	featured: boolean;
	number: string;
}) {
	// The second featured card carries the salmon rule; everything else oxblood.
	const salmonRule = featured && number === '02';

	return (
		<article
			className={`${styles.showcaseCard} ${featured ? styles.showcaseCardFeatured : ''}`}
		>
			<div className={styles.showcaseMedia}>
				{card.imageUrl ? (
					<Image
						src={card.imageUrl}
						alt={card.alt}
						fill
						sizes={
							featured ? '(max-width: 900px) 100vw, 50vw' : '(max-width: 900px) 100vw, 33vw'
						}
						className={styles.showcaseImage}
					/>
				) : null}
			</div>
			<div className={styles.showcaseBody}>
				<div className={styles.showcaseTop}>
					<div className={styles.showcaseMeta}>
						<div className={styles.showcaseMetaLeft}>
							<span className={`${styles.badge} ${featured ? styles.badgeLarge : ''}`}>
								{number}
							</span>
							<span className={featured ? styles.badgeLabelAccent : styles.badgeLabelMuted}>
								{card.badgeLabel}
							</span>
						</div>
						{featured && card.label ? (
							<span className={styles.badgeRight}>{card.label}</span>
						) : null}
					</div>
					<h3 className={`${styles.showcaseTitle} ${featured ? styles.showcaseTitleLg : ''}`}>
						{card.title}
					</h3>
					<p className={`${styles.showcaseCopy} ${featured ? styles.showcaseCopyLg : ''}`}>
						{card.description}
					</p>
				</div>
				<span
					className={`${styles.rule} ${salmonRule ? styles.ruleAccent : styles.rulePrimary}`}
					aria-hidden='true'
				/>
			</div>
		</article>
	);
}

/* ─── Component ───────────────────────────────────────────────────────────── */

/**
 * Studio page — composition.
 *
 * Hero, painter profile, the studio-focus cards, the approach strip and the
 * competition record all come from the `studioPage` singleton in Sanity. Every
 * field falls back to the designed default, so an unseeded or half-filled
 * document still renders the shipped page. The shared chrome (`<NavBar>`,
 * `<Footer>`, `<Hero>`, `<SectionHead>`) and the approach pillars (`<Card>`,
 * feature variant) are reused as-is; the page-specific layouts live in
 * `page.module.css`.
 */
export default async function StudioPage() {
	const content = await getStudioPage();

	const focusCards = content?.focusCards?.length ? content.focusCards : FOCUS_FALLBACK;
	const storyParagraphs = content?.storyParagraphs?.length
		? content.storyParagraphs
		: STORY_FALLBACK;
	const pillars = content?.approachPillars?.length ? content.approachPillars : PILLARS_FALLBACK;
	const featured = content?.competitionFeatured?.length
		? content.competitionFeatured
		: FEATURED_FALLBACK;
	const showcase = content?.competitionShowcase?.length
		? content.competitionShowcase
		: SHOWCASE_FALLBACK;

	const recordCta = content?.competitionCta;

	const ctaPrimary = content?.ctaPrimary ?? CTA_FALLBACK.primary;
	const ctaSecondary = content?.ctaSecondary ?? CTA_FALLBACK.secondary;

	return (
		<div className={styles.page}>
			{/* Shared slim navbar — same component as the Home and Commissions pages. */}
			<NavBar items={NAV_ITEMS} />

			<main className={styles.main}>
				{/* ── Hero — shared left editorial banner, accent tail on the headline. ── */}
				<Hero
					background={content?.heroBackgroundUrl ?? HERO_FALLBACK.background}
					align='left'
					titleId='studio-title'
					eyebrow={content?.heroEyebrow ?? HERO_FALLBACK.eyebrow}
					title={
						<>
							{content?.heroTitle ?? HERO_FALLBACK.title}{' '}
							<span className={styles.accent}>
								{content?.heroTitleAccent ?? HERO_FALLBACK.titleAccent}
							</span>
						</>
					}
					copy={content?.heroCopy ?? HERO_FALLBACK.copy}
				/>

				{/* ── Story & painter profile ── */}
				<section className={styles.story} aria-labelledby='painter-name'>
					<div className={styles.storyGrid}>
						<div className={styles.painter}>
							<p className={styles.eyebrow}>
								{content?.painterEyebrow ?? PAINTER_FALLBACK.eyebrow}
							</p>
							<h2 id='painter-name' className={styles.painterName}>
								{content?.painterName ?? PAINTER_FALLBACK.name}
							</h2>
							<div className={styles.portrait}>
								<Image
									src={content?.painterPortraitUrl ?? PAINTER_FALLBACK.portrait}
									alt={content?.painterPortraitAlt ?? PAINTER_FALLBACK.portraitAlt}
									fill
									sizes='(max-width: 900px) 100vw, 33vw'
									className={styles.portraitImage}
								/>
							</div>
						</div>

						<div className={styles.storyBody}>
							<article className={styles.callout}>
								<blockquote className={styles.quote}>
									{content?.storyQuote ?? PAINTER_FALLBACK.quote}
								</blockquote>
								<div className={styles.bio}>
									{storyParagraphs.map(paragraph => (
										<p key={paragraph} className={styles.bioParagraph}>
											{paragraph}
										</p>
									))}
								</div>
							</article>

							<div className={styles.focusRow}>
								{focusCards.map((card, index) => {
									// The second card carries the raised surface and salmon rule.
									const emphasised = index === 1;
									return (
										<article
											key={card.title}
											className={`${styles.focusCard} ${
												emphasised ? styles.focusCardEmphasis : ''
											}`}
										>
											<header className={styles.focusHeader}>
												<span className={styles.focusTitle}>{card.title}</span>
												<h3 className={styles.focusLabel}>{card.label}</h3>
											</header>
											<div className={styles.focusFooter}>
												<p className={styles.focusCopy}>{card.description}</p>
												<span
													className={`${styles.rule} ${
														emphasised ? styles.ruleAccent : styles.rulePrimary
													}`}
													aria-hidden='true'
												/>
											</div>
										</article>
									);
								})}
							</div>
						</div>
					</div>
				</section>

				{/* ── Approach ── */}
				<section className={styles.approach} aria-labelledby='approach-title'>
					<div className={styles.approachInner}>
						<SectionHead
							id='approach-title'
							eyebrow={content?.approachEyebrow ?? APPROACH_FALLBACK.eyebrow}
							title={
								<>
									{content?.approachTitle ?? APPROACH_FALLBACK.title}{' '}
									<span className={styles.accent}>
										{content?.approachTitleAccent ?? APPROACH_FALLBACK.titleAccent}
									</span>
								</>
							}
							copy=''
						/>

						<div className={styles.pillarRow}>
							{pillars.map((pillar, index) => {
								// The middle pillar carries the raised surface and salmon accent.
								const emphasised = index === 1;
								return (
									<Card
										key={pillar.title}
										variant='feature'
										emphasis={emphasised}
										accent={emphasised ? 'accent' : 'primary'}
										icon={pillar.icon ? PILLAR_ICONS[pillar.icon] : undefined}
										title={pillar.title}
										description={pillar.description}
									/>
								);
							})}
						</div>
					</div>
				</section>

				{/* ── Competition showcase ── */}
				<section className={styles.record} aria-labelledby='record-title'>
					<div className={styles.recordInner}>
						<div className={styles.recordHeader}>
							<div className={styles.recordHeading}>
								<p className={styles.eyebrow}>
									{content?.competitionEyebrow ?? RECORD_FALLBACK.eyebrow}
								</p>
								<h2 id='record-title' className={styles.recordTitle}>
									{content?.competitionTitle ?? RECORD_FALLBACK.title}{' '}
									<span className={styles.accent}>
										{content?.competitionTitleAccent ?? RECORD_FALLBACK.titleAccent}
									</span>
								</h2>
							</div>
							<ButtonLink
								href={recordCta?.href ?? RECORD_FALLBACK.cta.href}
								variant='secondary'
								size='md'
							>
								{recordCta?.label ?? RECORD_FALLBACK.cta.label}
							</ButtonLink>
						</div>

						<div className={styles.showcaseFeaturedGrid}>
							{featured.map((card, index) => (
								<StudioShowcaseCard
									key={card.title}
									card={card}
									featured
									number={String(index + 1).padStart(2, '0')}
								/>
							))}
						</div>

						<div className={styles.showcaseGrid}>
							{showcase.map((card, index) => (
								<StudioShowcaseCard
									key={card.title}
									card={card}
									featured={false}
									number={String(featured.length + index + 1).padStart(2, '0')}
								/>
							))}
						</div>
					</div>
				</section>

				{/* ── Closing CTA — the shared halo box, invitation + actions. ── */}
				<section className={styles.cta} aria-label='Start a commission'>
					<ContentBox className={styles.ctaBox}>
						<div className={styles.ctaGrid}>
							<div className={styles.ctaLead}>
								<span className={styles.ctaEyebrow}>
									{content?.ctaEyebrow ?? CTA_FALLBACK.eyebrow}
								</span>
								<h2 className={styles.ctaTitle}>
									{content?.ctaTitle ?? CTA_FALLBACK.title}
								</h2>
								<p className={styles.ctaCopy}>
									{content?.ctaCopy ?? CTA_FALLBACK.copy}
								</p>
							</div>
							<div className={styles.ctaActions}>
								<ButtonLink href={ctaPrimary.href} variant='primary' size='lg'>
									{ctaPrimary.label}
								</ButtonLink>
								<ButtonLink
									href={ctaSecondary.href}
									variant='secondary'
									size='lg'
								>
									{ctaSecondary.label}
								</ButtonLink>
							</div>
						</div>
					</ContentBox>
				</section>
			</main>

			{/* Shared footer — same component as the Home and Commissions pages. */}
			<Footer />
		</div>
	);
}
