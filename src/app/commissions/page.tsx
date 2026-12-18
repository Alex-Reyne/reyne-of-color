'use client';

import {useState, useEffect, useCallback} from 'react';
import {ButtonLink, CopyEmail} from '@/components/ui';
import {Footer, Header, SectionHead} from '@/app/sections';
import {CONTACT_EMAIL} from '@/lib/site';
import styles from './page.module.css';

/* ─── Content ─────────────────────────────────────────────────────────────── */

/**
 * The five steps every commission moves through, in order.
 * Kept to a single line of copy each so the step reads as a slim timeline node
 * rather than a card.
 */
const PROCESS = [
	{
		step: '01',
		title: 'Inquiry',
		copy: 'Share your model—3D printed, sourced for you, or yours to ship/drop off—plus target finish.',
	},
	{
		step: '02',
		title: 'Consultation',
		copy: 'We align on palette, basing, and timeline.',
	},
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
] as const;

/** Starting prices per tier — the note below qualifies them. */
const PRICING = [
	{
		tier: 'Tabletop Gaming',
		price: '$50',
		detail:
			'Single heroes, characters, and RPG figures painted to a crisp, table-ready standard.',
	},
	{
		tier: 'Artisanal Objects',
		price: '$75',
		detail:
			'Dice jails, terrain, custom keycaps, and painted desk buddies or chibi models.',
	},
	{
		tier: 'Display Grade',
		price: '$200',
		detail:
			'Showcase and competition pieces featuring NMM, OSL, and custom basing.',
	},
] as const;

/** What the studio takes on — and what it deliberately turns down. */
const ACCEPTED = [
	'One-off display pieces and small collections (1–5 figures)',
	'Tabletop heroes, bosses, and custom TTRPG characters',
	'Dice jails, terrain, custom keycaps, and desk buddies or chibi models',
	'Repaints (by request)',
	'In-house 3D printing, retail sourcing (e.g. Warhammer), or models you ship/drop off',
];

const DECLINED = [
	'Full army commissions or bulk batch painting',
	'Rush deadlines under two weeks',
];

/* ─── Page ────────────────────────────────────────────────────────────────── */

export default function CommissionsPage() {
	// ── Back-to-top visibility ────────────────────────────────────────────────
	const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

	useEffect(() => {
		const onScroll = () => setShowBackToTop(window.scrollY > 200);
		window.addEventListener('scroll', onScroll, {passive: true});
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	const scrollToTop = useCallback(() => {
		window.scrollTo({top: 0, behavior: 'smooth'});
	}, []);

	return (
		<div className={styles.page}>
			{/* Shared slim navbar — same component as the Home page. */}
			<Header />

			{/* ── Main ── */}
			<main className={styles.main}>
				{/* Editorial hero banner — full-bleed artwork, left-aligned copy. */}
				<section className={styles.hero} aria-labelledby='commissions-title'>
					<div className={styles.heroInner}>
						<p className={styles.eyebrow}>Commissions</p>
						<h1 id='commissions-title' className={styles.heroTitle}>
							Custom Painting Services
						</h1>
						<p className={styles.heroCopy}>
							Miniatures, display pieces, and collector objects painted to
							order. Check rates and scope before sending your brief.
						</p>
						<div className={styles.heroActions}>
							<CopyEmail email={CONTACT_EMAIL} variant='primary' size='lg'>
								Request a Commission
							</CopyEmail>
							<ButtonLink href='#starting-prices' variant='secondary' size='lg'>
								Jump to Rates
							</ButtonLink>
						</div>
					</div>
				</section>

				<div className={styles.content}>
					{/* Starting prices */}
					<section
						id='starting-prices'
						className={styles.section}
						aria-labelledby='pricing-title'
					>
						<SectionHead
							id='pricing-title'
							eyebrow='Investment'
							title='Starting prices'
							copy='Final quotes depend on scale, prep work, and finish level.'
						/>

						<div className={styles.pricingGrid}>
							{PRICING.map(tier => (
								<article key={tier.tier} className={styles.pricingCard}>
									<h3 className={styles.pricingTier}>{tier.tier}</h3>
									<p className={styles.pricingAmount}>
										<span className={styles.pricingFrom}>from</span>
										{tier.price}
									</p>
									<p className={styles.pricingDetail}>{tier.detail}</p>
								</article>
							))}
						</div>

						<p className={styles.pricingNote}>
							Every commission includes a firm quote before painting begins,
							with a 50% deposit to lock your slot. If I print or source the
							model for you, that cost is rolled into the quote. Prices are
							starting estimates in CAD.
						</p>
					</section>

					{/* Scope */}
					<section className={styles.section} aria-labelledby='scope-title'>
						<SectionHead
							id='scope-title'
							eyebrow='Project Scope'
							title='What I take on'
							copy='The studio works in small batches so every piece gets the time it deserves — which means some briefs are a better fit than others.'
						/>

						<div className={styles.scopeGrid}>
							<div className={`${styles.scopePanel} ${styles.scopeAccepted}`}>
								<h3 className={styles.scopeHeading}>Accepted</h3>
								<ul className={styles.scopeList}>
									{ACCEPTED.map(item => (
										<li key={item} className={styles.scopeItem}>
											{item}
										</li>
									))}
								</ul>
							</div>
							<div className={`${styles.scopePanel} ${styles.scopeDeclined}`}>
								<h3 className={styles.scopeHeading}>Not accepted</h3>
								<ul className={styles.scopeList}>
									{DECLINED.map(item => (
										<li key={item} className={styles.scopeItem}>
											{item}
										</li>
									))}
								</ul>
							</div>
						</div>
					</section>

					{/* Process */}
					<section className={styles.section} aria-labelledby='process-title'>
						<SectionHead
							id='process-title'
							eyebrow='How It Works'
							title='From brief to finished piece'
							copy='Five steps, no surprises. You approve the quote before any paint touches the model.'
						/>

						<ol className={styles.processList}>
							{PROCESS.map(item => (
								<li key={item.step} className={styles.processItem}>
									<span className={styles.processStep} aria-hidden='true'>
										{item.step}
									</span>
									<div className={styles.processBody}>
										<h3 className={styles.processTitle}>{item.title}</h3>
										<p className={styles.processCopy}>{item.copy}</p>
									</div>
								</li>
							))}
						</ol>
					</section>

					{/* CTA — invitation + actions on the left, intake checklist on the right. */}
					<section className={styles.cta} aria-labelledby='cta-title'>
						<div className={styles.ctaGrid}>
							<div className={styles.ctaLead}>
								<h2 id='cta-title' className={styles.ctaTitle}>
									Ready to begin your project?
								</h2>
								<p className={styles.ctaCopy}>
									Send a quick note with a few details and I&rsquo;ll reply
									with availability and a tailored quote.
								</p>
								<div className={styles.ctaActions}>
									<CopyEmail email={CONTACT_EMAIL} variant='primary' size='lg'>
										Request a Commission
									</CopyEmail>
									<ButtonLink href='/gallery' variant='secondary' size='lg'>
										Browse the Gallery
									</ButtonLink>
								</div>
							</div>

							<div className={styles.ctaChecklist}>
								<p className={styles.ctaLabel}>What to include</p>
								<ul className={styles.ctaList}>
									<li className={styles.ctaItem}>
										<strong>Model source</strong> &mdash; in-house 3D print,
										retail sourcing (e.g. Warhammer), or ship/drop-off
									</li>
									<li className={styles.ctaItem}>
										<strong>Tier &amp; look</strong> &mdash; Tabletop, Artisanal,
										or Display Grade + reference/palette links
									</li>
									<li className={styles.ctaItem}>
										<strong>Timeline &amp; city</strong> &mdash; target deadline
										(2+ weeks out) and shipping city
									</li>
								</ul>
							</div>
						</div>
					</section>
				</div>
			</main>

			{/* Shared footer — same component as the Home page. */}
			<Footer />

			{/* ── Back to top ── */}
			<button
				className={`${styles.backToTop} ${showBackToTop ? styles.backToTopVisible : ''}`}
				onClick={scrollToTop}
				aria-label='Back to top'
			>
				↑
			</button>
		</div>
	);
}
