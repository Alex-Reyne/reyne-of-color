import type {ReactNode} from 'react';
import {
	Brush,
	ButtonLink,
	Card,
	ContentBox,
	DiceD20,
	MagicPotion,
	SectionHead,
} from '@/components/ui';
import type {
	CommissionsContent,
	CtaContent,
	ServiceTierContent,
	ServiceTierIcon,
} from '@/lib/sanity/types';
import styles from './Commissions.module.css';

/** Starting estimate shown at the foot of each service card. */
function StartingPrice({amount}: {amount: string}) {
	return (
		<p className={styles.cardPrice}>
			<span className={styles.cardPriceFrom}>from</span>
			<span className={styles.cardPriceAmount}>{amount}</span>
			<span className={styles.cardPriceUnit}>CAD</span>
		</p>
	);
}

/** Sanity icon keys mapped to the Game Icons silhouettes the band renders. */
export const TIER_ICONS: Record<ServiceTierIcon, ReactNode> = {
	potion: <MagicPotion />,
	brush: <Brush />,
	dice: <DiceD20 />,
};

/** Shipped tiers — used when Sanity supplies none, in the order the page reads. */
const DEFAULT_TIERS: ServiceTierContent[] = [
	{
		icon: 'dice',
		title: 'Tabletop Gaming',
		description:
			'Bespoke painting for your centerpiece miniatures and TTRPG campaigns. From heroic display adventurers to iconic dungeon encounters, built for the table.',
		startingPrice: '$50',
	},
	{
		icon: 'potion',
		title: 'Artisanal Objects',
		description:
			'Hand-painted artifacts and unique display items. From custom artisan keycaps to bespoke desk showpieces, crafted specifically for collectors of the unusual.',
		startingPrice: '$75',
	},
	{
		icon: 'brush',
		title: 'Display Grade',
		description:
			'Competition-level craftsmanship designed for showcase presentation. Hand painted metals (NMM), advanced Object Source Lighting (OSL), and custom display bases.',
		startingPrice: '$200',
	},
];

/** The link beside the section heading — through to the pricing page. */
const DEFAULT_HEAD_CTA: CtaContent = {
	label: 'See Pricing & Details',
	href: '/commissions',
};

const DEFAULT_CLOSING_TITLE = 'Have a piece in mind?';
const DEFAULT_CLOSING_COPY =
	'Every commission includes a firm quote before painting begins, with a 50% deposit to lock your slot. You’ll get email updates at start and milestones, with an optional final-piece review before shipping.';
const DEFAULT_CLOSING_PRIMARY: CtaContent = {
	label: 'Start a Commission',
	href: '/commissions',
};
const DEFAULT_CLOSING_SECONDARY: CtaContent = {
	label: 'View the Gallery',
	href: '/gallery',
};
const DEFAULT_SCOPE_LABEL = 'Project Scope';
const DEFAULT_SCOPE_NOTE =
	'I specialize in one-off display pieces and small collections (1–5 figures). I don’t take on full-army or bulk-batch painting, or rush deadlines under two weeks.';
const DEFAULT_SCOPE_FOOTNOTE =
	'Prices are starting estimates in CAD. In-house 3D printing and retail sourcing are rolled into your final quote.';

export interface CommissionsProps {
	/** Band content from Sanity; any missing field falls back to the designed default. */
	content?: Partial<CommissionsContent> | null;
}

/**
 * Landing band — the three services, the pricing note and the closing CTA.
 *
 * The heading row carries a link through to the pricing page; the three tier
 * cards follow (the closing card carrying the raised surface and salmon accent),
 * then the pricing rider, and finally the halo `ContentBox` pairing the
 * invitation with a project-scope summary. Copy and tiers come from Sanity; each
 * field falls back to the shipped default.
 */
export function Commissions({content}: CommissionsProps) {
	const tiers = content?.serviceTiers?.length ? content.serviceTiers : DEFAULT_TIERS;

	// `headCta` supersedes the older `ctaLabel`; either fills the heading link.
	const headCtaLabel =
		content?.headCta?.label ?? content?.ctaLabel ?? DEFAULT_HEAD_CTA.label;
	const headCtaHref = content?.headCta?.href || DEFAULT_HEAD_CTA.href;

	const closingPrimary = content?.closingPrimary ?? DEFAULT_CLOSING_PRIMARY;
	const closingSecondary = content?.closingSecondary ?? DEFAULT_CLOSING_SECONDARY;

	return (
		<section className={styles.services} aria-labelledby='services'>
			<div className={styles.headRow}>
				<SectionHead
					id='services'
					eyebrow={content?.eyebrow ?? 'Commissions'}
					title={content?.headline ?? 'Custom Painting Services'}
					copy={
						content?.intro ??
						'Every project begins with your vision. Share your reference photos and concept details, and I’ll provide a firm quote for your piece.'
					}
				/>
				<ButtonLink href={headCtaHref} variant='secondary' size='sm'>
					{headCtaLabel}
					<span aria-hidden='true'>→</span>
				</ButtonLink>
			</div>

			<div className={styles.featureRow}>
				{/* Icons here are the Game Icons silhouettes — the one place on the
				    site the fantasy set is used, which is what the footer credit
				    covers. */}
				{tiers.map((tier, index) => {
					// The closing card carries the raised surface and salmon accent.
					const emphasised = index === tiers.length - 1;
					return (
						<Card
							key={tier.title}
							variant='tier'
							emphasis={emphasised}
							accent={emphasised ? 'accent' : 'primary'}
							icon={tier.icon ? TIER_ICONS[tier.icon] : undefined}
							title={tier.title}
							description={tier.description}
						>
							<StartingPrice amount={tier.startingPrice} />
						</Card>
					);
				})}
			</div>

			{/* Closing CTA — invitation and actions on the left, project-scope card
			    on the right, sharing the halo surface. */}
			<ContentBox
				as='section'
				className={styles.closing}
				aria-label='Start a commission'
			>
				<div className={styles.closingLead}>
					<h3 className={styles.closingTitle}>
						{content?.closingTitle ?? DEFAULT_CLOSING_TITLE}
					</h3>
					<p className={styles.closingCopy}>
						{content?.closingCopy ?? DEFAULT_CLOSING_COPY}
					</p>
					<div className={styles.closingActions}>
						<ButtonLink
							href={closingPrimary.href || DEFAULT_CLOSING_PRIMARY.href}
							variant='primary'
							size='lg'
						>
							{closingPrimary.label}
						</ButtonLink>
						<ButtonLink
							href={closingSecondary.href || DEFAULT_CLOSING_SECONDARY.href}
							variant='secondary'
							size='lg'
						>
							{closingSecondary.label}
						</ButtonLink>
					</div>
				</div>

				<div className={styles.scopeCard}>
					<p className={styles.scopeLabel}>
						{content?.scopeLabel ?? DEFAULT_SCOPE_LABEL}
					</p>
					<p className={styles.scopeNote}>
						{content?.scopeNote ?? DEFAULT_SCOPE_NOTE}
					</p>
					<p className={styles.scopeFootnote}>
						{content?.scopeFootnote ?? DEFAULT_SCOPE_FOOTNOTE}
					</p>
				</div>
			</ContentBox>
		</section>
	);
}
