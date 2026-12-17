'use client';

import {useState, useEffect, useCallback} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {ButtonLink, CopyEmail, Notification, Tooltip} from '@/components/ui';
import {UNDER_CONSTRUCTION_NOTE} from '@/app/sections/NavLink';
import {CONTACT_EMAIL} from '@/lib/site';
import styles from './page.module.css';

/* ─── Content ─────────────────────────────────────────────────────────────── */

/** The five steps every commission moves through, in order. */
const PROCESS = [
	{
		step: '01',
		title: 'Inquiry',
		copy: 'Send reference photos and a short brief describing the piece, the mood you want, and any deadline you are working to.',
	},
	{
		step: '02',
		title: 'Consultation',
		copy: 'We discuss scope, style, basing and timeline, and settle on the level of detail that fits your budget.',
	},
	{
		step: '03',
		title: 'Quote',
		copy: 'You receive a tailored, itemised quote. Nothing is painted until you have approved it.',
	},
	{
		step: '04',
		title: 'Creation',
		copy: 'I paint your piece in stages, sharing progress photos so you can follow the work as it comes together.',
	},
	{
		step: '05',
		title: 'Delivery',
		copy: 'The finished model is sealed, professionally packed, and shipped fully insured to your door.',
	},
] as const;

/** Starting prices per tier — the detail note below qualifies them. */
const PRICING = [
	{
		tier: 'Tabletop Gaming',
		price: '$50',
		detail:
			'Single miniatures and character pieces. A clean tabletop-plus standard with a display-quality finish on the focal points.',
	},
	{
		tier: 'Artisanal Objects',
		price: '$75',
		detail:
			'Keycaps, tokens and small display items. Bespoke, hand-painted pieces for collectors of the unusual.',
	},
	{
		tier: 'Display Grade',
		price: '$200',
		detail:
			'Competition and showcase pieces. Full NMM, advanced OSL, custom basing and freehand detail.',
	},
] as const;

/** What the studio takes on — and what it deliberately turns down. */
const ACCEPTED = [
	'One-off display pieces and small collections of 2 to 6 figures',
	'Custom basing, freehand detail, NMM and OSL',
	'Character and centrepiece miniatures for TTRPGs',
	'Artisan keycaps and hand-painted display objects',
];

const DECLINED = [
	'Full army commissions',
	'Assembly-only or priming-only jobs',
	'Rush orders with less than two weeks’ notice',
	'Recasts or unlicensed third-party models',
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
			{/* ── Header ── */}
			<header className={styles.header}>
				{/* The logo doubles as the route back to the landing page. */}
				<Link
					href='/'
					aria-label='Reyne of Color — home'
					className={styles.logoLink}
				>
					<Image
						src='/Reyne-of-Color-Logo.png'
						alt='Reyne of Color'
						width={260}
						height={134}
						priority
						className={styles.logo}
					/>
				</Link>
				<nav className={styles.headerNav}>
					<a
						href='https://instagram.com/reyne.of.color'
						target='_blank'
						rel='noopener noreferrer'
						className={styles.link}
					>
						Instagram
					</a>
					<span className={styles.linkDot}>·</span>
					{/* Copies the address instead of opening a mail client. */}
					<CopyEmail
						email={CONTACT_EMAIL}
						variant='link'
						className={styles.link}
					>
						Email
					</CopyEmail>
					<span className={styles.linkDot}>·</span>
					<a
						href='https://reynedrops.ca'
						target='_blank'
						rel='noopener noreferrer'
						className={styles.link}
					>
						Reyne Drops
					</a>
				</nav>
				{/* In-app rail — mirrors the gallery header so the page can reach
				    the rest of the site. Same skin, quiet second line. */}
				<nav className={styles.headerNavSecondary}>
					<Link href='/' className={styles.link}>
						Home
					</Link>
					<span className={styles.linkDot}>·</span>
					{/* Not built yet — disabled, with the shared under-construction hint. */}
					<Tooltip label={UNDER_CONSTRUCTION_NOTE}>
						<span
							className={`${styles.link} ${styles.linkDisabled}`}
							aria-disabled='true'
						>
							Ledger
						</span>
					</Tooltip>
					<span className={styles.linkDot}>·</span>
					<Link href='/gallery' className={styles.link}>
						Gallery
					</Link>
					<span className={styles.linkDot}>·</span>
					<Link
						href='/commissions'
						className={`${styles.link} ${styles.linkActive}`}
						aria-current='page'
					>
						Commissions
					</Link>
					<span className={styles.linkDot}>·</span>
					{/* Not built yet — disabled, with the shared under-construction hint. */}
					<Tooltip label={UNDER_CONSTRUCTION_NOTE}>
						<span
							className={`${styles.link} ${styles.linkDisabled}`}
							aria-disabled='true'
						>
							Vault
						</span>
					</Tooltip>
				</nav>
			</header>

			{/* ── Main ── */}
			<main className={styles.main}>
				{/* Hero */}
				<section className={styles.hero} aria-labelledby='commissions-title'>
					<p className={styles.eyebrow}>Commissions</p>
					<h1 id='commissions-title' className={styles.heroTitle}>
						Custom Painting Services
					</h1>
					<p className={styles.heroCopy}>
						Every project begins with your vision. Share your reference photos
						and concept details, and I&rsquo;ll provide a tailored quote for
						your piece &mdash; from a single hero miniature to a small display
						collection.
					</p>
				</section>

				{/* Process */}
				<section className={styles.section} aria-labelledby='process-title'>
					<header className={styles.sectionHead}>
						<p className={styles.sectionEyebrow}>How It Works</p>
						<h2 id='process-title' className={styles.sectionTitle}>
							From brief to finished piece
						</h2>
						<p className={styles.sectionCopy}>
							Five steps, no surprises. You approve the quote before any paint
							touches the model.
						</p>
					</header>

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

				{/* Pricing */}
				<section className={styles.section} aria-labelledby='pricing-title'>
					<header className={styles.sectionHead}>
						<p className={styles.sectionEyebrow}>Investment</p>
						<h2 id='pricing-title' className={styles.sectionTitle}>
							Starting prices
						</h2>
						<p className={styles.sectionCopy}>
							A guide, not a quote. Final pricing depends on model size,
							complexity and the level of detail you choose.
						</p>
					</header>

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

					<Notification label='Please note' className={styles.pricingNote}>
						Every quote is itemised and confirmed in writing before work begins.
						Nothing is painted until you approve it.
					</Notification>
				</section>

				{/* Scope */}
				<section className={styles.section} aria-labelledby='scope-title'>
					<header className={styles.sectionHead}>
						<p className={styles.sectionEyebrow}>Project Scope</p>
						<h2 id='scope-title' className={styles.sectionTitle}>
							What I take on
						</h2>
						<p className={styles.sectionCopy}>
							The studio works in small batches so every piece gets the time it
							deserves &mdash; which means some briefs are a better fit than
							others.
						</p>
					</header>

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

					<Notification label='Lead time' className={styles.scopeNote}>
						Most pieces are scheduled one to two months out. If you have a
						deadline, mention it in your inquiry and I&rsquo;ll let you know
						what is possible.
					</Notification>
				</section>

				{/* CTA */}
				<section className={styles.cta} aria-labelledby='cta-title'>
					<h2 id='cta-title' className={styles.ctaTitle}>
						Ready to begin your project?
					</h2>
					<p className={styles.ctaCopy}>
						Tell me about the piece you have in mind. Send a few reference
						photos and I&rsquo;ll reply with a tailored quote.
					</p>
					<div className={styles.ctaActions}>
						<CopyEmail email={CONTACT_EMAIL} variant='primary' size='lg'>
							Request a Commission
						</CopyEmail>
						<ButtonLink href='/gallery' variant='secondary' size='lg'>
							Browse the Gallery
						</ButtonLink>
					</div>
				</section>
			</main>

			{/* ── Footer ── */}
			<footer className={styles.footer}>
				<p className={styles.copyright}>
					© {new Date().getFullYear()} Reyne of Color · Painting by Alexander
					Reyne
				</p>
			</footer>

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

