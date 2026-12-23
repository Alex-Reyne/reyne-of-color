'use client';

import {useCallback} from 'react';
import type {ReactNode} from 'react';
import {
	BackToTop,
	Brush,
	Button,
	ButtonLink,
	Clipboard,
	ContentBox,
	DiceD20,
	Footer,
	Gem,
	Hero,
	NavBar,
	SectionHead,
} from '@/components/ui';
import type {
	ChecklistItemContent,
	CommissionsPageContent,
	PricingTierContent,
	PricingTierIcon,
	ProcessStepContent,
} from '@/lib/sanity/types';
import {CONTACT_EMAIL, NAV_ITEMS} from '@/lib/site';
import styles from './page.module.css';

/* ─── Fallbacks ───────────────────────────────────────────────────────────── */

/** Copy and artwork used wherever the Sanity document leaves a field empty. */
const HERO_FALLBACK = {
	background: '/display-feature-image.jpg',
	backgroundPosition: 'center 35%',
	eyebrow: 'Commissions',
	title: 'Custom Painting',
	titleAccent: 'Services',
	copy: 'Miniatures, display pieces, and collector objects painted to order. Check rates and scope before sending your brief.',
	primaryCtaLabel: 'Start Your Request',
	secondaryCtaLabel: 'Jump to Rates',
};

/** Sanity icon keys mapped to the Game Icons silhouettes the pricing cards render. */
const PRICING_ICONS: Record<PricingTierIcon, ReactNode> = {
	dice: <DiceD20 />,
	gem: <Gem />,
	brush: <Brush />,
};

/** Starting prices per tier — the note below qualifies them. */
const DEFAULT_PRICING: PricingTierContent[] = [
	{
		tier: 'Tabletop Gaming',
		icon: 'dice',
		price: '$50',
		detail:
			'Single heroes, characters, and RPG figures painted to a crisp, table-ready standard.',
	},
	{
		tier: 'Artisanal Objects',
		icon: 'gem',
		price: '$75',
		detail: 'Dice jails, terrain, custom keycaps, and painted desk buddies or chibi models.',
	},
	{
		tier: 'Display Grade',
		icon: 'brush',
		price: '$200',
		detail: 'Showcase and competition pieces featuring NMM, OSL, and custom basing.',
	},
];

const DEFAULT_PRICING_NOTE =
	'Every commission includes a firm quote before painting begins, with a 50% deposit to lock your slot. If I print or source the model for you, that cost is rolled into the quote. Prices are starting estimates in CAD.';

/** What the studio takes on — and what it deliberately turns down. */
const DEFAULT_ACCEPTED = [
	'One-off display pieces and small collections (1–5 figures)',
	'Tabletop heroes, bosses, and custom TTRPG characters',
	'Dice jails, terrain, custom keycaps, and desk buddies or chibi models',
	'Repaints (by request)',
	'In-house 3D printing, retail sourcing (e.g. Warhammer), or models you ship/drop off',
];

const DEFAULT_DECLINED = [
	'Full army commissions or bulk batch painting',
	'Rush deadlines under two weeks',
];

/**
 * The five steps every commission moves through, in order.
 * Kept to a single line of copy each so the step reads as a slim timeline node
 * rather than a card.
 */
const DEFAULT_PROCESS: ProcessStepContent[] = [
	{
		step: '01',
		title: 'Inquiry',
		copy: 'Share your model—3D printed, sourced for you, or yours to ship/drop off—plus target finish.',
	},
	{step: '02', title: 'Consultation', copy: 'We align on palette, basing, and timeline.'},
	{
		step: '03',
		title: 'Quote',
		copy: 'Approve the final quote and pay a 50% deposit to lock your slot.',
	},
	{
		step: '04',
		title: 'Creation',
		copy: 'Email updates on start and milestones; finished photos before shipping only if you want them.',
	},
	{
		step: '05',
		title: 'Delivery',
		copy: 'Optional final-piece review, protective packing, and tracked shipping.',
	},
];

/** The intake checklist shown beside the closing CTA. */
const DEFAULT_CTA_CHECKLIST: ChecklistItemContent[] = [
	{
		label: 'Model source',
		detail: 'in-house 3D print, retail sourcing (e.g. Warhammer), or ship/drop-off',
	},
	{
		label: 'Tier & look',
		detail: 'Tabletop, Artisanal, or Display Grade + reference/palette links',
	},
	{
		label: 'Timeline & city',
		detail: 'target deadline (2+ weeks out) and shipping city',
	},
];

/* ─── Component ───────────────────────────────────────────────────────────── */

export interface CommissionsClientProps {
	/** Page content from Sanity; any missing field falls back to the designed default. */
	content?: CommissionsPageContent | null;
}

/**
 * The interactive commissions page.
 *
 * Split out of the page so the page can stay a Server Component that fetches the
 * `commissionsPage` singleton. Every band resolves its own fallback from
 * `content`, so a half-filled document still renders the shipped copy.
 */
export function CommissionsClient({content}: CommissionsClientProps) {
	// Hero primary CTA jumps to the intake section at the foot of the page — that
	// is where the brief is actually sent, so it does not copy the address.
	const scrollToRequest = useCallback(() => {
		document.getElementById('request')?.scrollIntoView({behavior: 'smooth'});
	}, []);

	// Hero secondary CTA eases down to the pricing grid the same way the primary
	// eases to the request box.
	const scrollToRates = useCallback(() => {
		document.getElementById('starting-prices')?.scrollIntoView({behavior: 'smooth'});
	}, []);

	const pricingTiers = content?.pricingTiers?.length ? content.pricingTiers : DEFAULT_PRICING;
	const accepted = content?.scopeAccepted?.length ? content.scopeAccepted : DEFAULT_ACCEPTED;
	const declined = content?.scopeDeclined?.length ? content.scopeDeclined : DEFAULT_DECLINED;
	const processSteps = content?.processSteps?.length ? content.processSteps : DEFAULT_PROCESS;
	const ctaChecklist = content?.ctaChecklist?.length ? content.ctaChecklist : DEFAULT_CTA_CHECKLIST;

	const heroPrimaryCta = content?.heroPrimaryCta;
	const heroSecondaryCta = content?.heroSecondaryCta;
	const ctaPrimary = content?.ctaPrimary;
	const ctaSecondary = content?.ctaSecondary;

	return (
		<div className={styles.page}>
			{/* Shared slim navbar — same component as the Home page. */}
			<NavBar items={NAV_ITEMS} />

			{/* ── Main ── */}
			<main className={styles.main}>
				{/* Shared hero banner — the same <Hero> as the Home page, left-aligned. */}
				<Hero
					background={content?.heroBackgroundUrl ?? HERO_FALLBACK.background}
					backgroundPosition={HERO_FALLBACK.backgroundPosition}
					align='left'
					titleId='commissions-title'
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
					actions={
						<>
							{heroPrimaryCta?.href ? (
								<ButtonLink href={heroPrimaryCta.href} variant='primary' size='lg'>
									{heroPrimaryCta.label}
								</ButtonLink>
							) : (
								<Button type='button' variant='primary' size='lg' onClick={scrollToRequest}>
									{heroPrimaryCta?.label ?? HERO_FALLBACK.primaryCtaLabel}
								</Button>
							)}
							{heroSecondaryCta?.href ? (
								<ButtonLink href={heroSecondaryCta.href} variant='secondary' size='lg'>
									{heroSecondaryCta.label}
								</ButtonLink>
							) : (
								<Button type='button' variant='secondary' size='lg' onClick={scrollToRates}>
									{heroSecondaryCta?.label ?? HERO_FALLBACK.secondaryCtaLabel}
								</Button>
							)}
						</>
					}
				/>

				<div className={styles.content}>
					{/* Starting prices */}
					<section
						id='starting-prices'
						className={`${styles.band} ${styles.bandSurface}`}
						aria-labelledby='pricing-title'
					>
						<SectionHead
							id='pricing-title'
							eyebrow={content?.pricingEyebrow ?? 'Investment'}
							title={content?.pricingTitle ?? 'Starting prices'}
							copy={
								content?.pricingCopy ??
								'Final quotes depend on scale, prep work, and finish level.'
							}
						/>

						<div className={styles.pricingGrid}>
							{pricingTiers.map(tier => (
								<article key={tier.tier} className={styles.pricingCard}>
									<div className={styles.pricingHead}>
										<h3 className={styles.pricingTier}>{tier.tier}</h3>
										{tier.icon ? (
											<span className={styles.pricingIcon} aria-hidden='true'>
												{PRICING_ICONS[tier.icon]}
											</span>
										) : null}
									</div>
									<p className={styles.pricingAmount}>
										<span className={styles.pricingFrom}>from</span>
										{tier.price}
									</p>
									<p className={styles.pricingDetail}>{tier.detail}</p>
									<span className={styles.pricingRule} aria-hidden='true' />
								</article>
							))}
						</div>

						<p className={styles.pricingNote}>{content?.pricingNote ?? DEFAULT_PRICING_NOTE}</p>
					</section>

					{/* Scope */}
					<section
						className={`${styles.band} ${styles.bandBase}`}
						aria-labelledby='scope-title'
					>
						<SectionHead
							id='scope-title'
							eyebrow={content?.scopeEyebrow ?? 'Project Scope'}
							title={content?.scopeTitle ?? 'What I take on'}
							copy={
								content?.scopeCopy ??
								'The studio works in small batches so every piece gets the time it deserves — which means some briefs are a better fit than others.'
							}
						/>

						<div className={styles.scopeGrid}>
							<div className={`${styles.scopePanel} ${styles.scopeAccepted}`}>
								<h3 className={styles.scopeHeading}>Accepted</h3>
								<ul className={styles.scopeList}>
									{accepted.map(item => (
										<li key={item} className={styles.scopeItem}>
											<span className={styles.scopeMark} aria-hidden='true'>
												✓
											</span>
											{item}
										</li>
									))}
								</ul>
							</div>
							<div className={`${styles.scopePanel} ${styles.scopeDeclined}`}>
								<h3 className={styles.scopeHeading}>Not accepted</h3>
								<ul className={styles.scopeList}>
									{declined.map(item => (
										<li key={item} className={styles.scopeItem}>
											<span className={styles.scopeMark} aria-hidden='true'>
												✕
											</span>
											{item}
										</li>
									))}
								</ul>
							</div>
						</div>
					</section>

					{/* Process */}
					<section
						className={`${styles.band} ${styles.bandSurface}`}
						aria-labelledby='process-title'
					>
						<SectionHead
							id='process-title'
							eyebrow={content?.processEyebrow ?? 'How It Works'}
							title={content?.processTitle ?? 'From brief to finished piece'}
							copy={
								content?.processCopy ??
								'Five steps, no surprises. You approve the quote before any paint touches the model.'
							}
						/>

						<ol className={styles.processList}>
							{processSteps.map(item => (
								<li key={item.step} className={styles.processItem}>
									<span className={styles.processStep} aria-hidden='true'>
										{item.step}
									</span>
									<h3 className={styles.processTitle}>{item.title}</h3>
									<p className={styles.processCopy}>{item.copy}</p>
									<span className={styles.processRule} aria-hidden='true' />
								</li>
							))}
						</ol>
					</section>

					{/* CTA — invitation + actions on the left, intake checklist on the right. */}
					<section
						id='request'
						className={`${styles.band} ${styles.bandBase}`}
						aria-labelledby='cta-title'
					>
						<ContentBox>
							<div className={styles.ctaGrid}>
							<div className={styles.ctaLead}>
								<h2 id='cta-title' className={styles.ctaTitle}>
									{content?.ctaTitle ?? 'Ready to begin your project?'}
								</h2>
								<p className={styles.ctaCopy}>
									{content?.ctaCopy ??
										'Send a quick note with a few details and I’ll reply with availability and a tailored quote.'}
								</p>
								<div className={styles.ctaActions}>
									{ctaPrimary?.href ? (
										<ButtonLink href={ctaPrimary.href} variant='primary' size='lg'>
											{ctaPrimary.label}
										</ButtonLink>
									) : (
										<Clipboard text={CONTACT_EMAIL}>
											<Button type='button' variant='primary' size='lg'>
												{ctaPrimary?.label ?? 'Request a Commission'}
											</Button>
										</Clipboard>
									)}
									<ButtonLink
										href={ctaSecondary?.href ?? '/gallery'}
										variant='secondary'
										size='lg'
									>
										{ctaSecondary?.label ?? 'Browse the Gallery'}
									</ButtonLink>
								</div>
							</div>

							<div className={styles.ctaChecklist}>
								<p className={styles.ctaLabel}>
									{content?.ctaChecklistLabel ?? 'What to include'}
								</p>
								<ul className={styles.ctaList}>
									{ctaChecklist.map(item => (
										<li key={item.label} className={styles.ctaItem}>
											<strong>{item.label}</strong> &mdash; {item.detail}
										</li>
									))}
								</ul>
							</div>
						</div>
					</ContentBox>
				</section>
				</div>
			</main>

			{/* Shared footer — same component as the Home page. */}
			<Footer />

			{/* Shared back-to-top — the same primitive the gallery runs. */}
			<BackToTop />
		</div>
	);
}
