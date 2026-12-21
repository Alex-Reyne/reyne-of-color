import type {ReactNode} from 'react';
import {
	Brush,
	ButtonLink,
	Card,
	DiceD20,
	MagicPotion,
	Notification,
	SectionHead,
} from '@/components/ui';
import type {CommissionsContent, ServiceTierContent, ServiceTierIcon} from '@/lib/sanity/types';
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

/** Shipped tiers — used when Sanity supplies none. */
const DEFAULT_TIERS: ServiceTierContent[] = [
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
	{
		icon: 'dice',
		title: 'Tabletop Gaming',
		description:
			'Bespoke painting for your centerpiece miniatures and TTRPG campaigns. From heroic display adventurers to iconic dungeon encounters, built to elevate your narrative at the table.',
		startingPrice: '$50',
	},
];

export interface CommissionsProps {
	/** Band content from Sanity; any missing field falls back to the designed default. */
	content?: Partial<CommissionsContent> | null;
}

/** Landing band 3 — the three services, the scope note and the closing CTA. */
export function Commissions({content}: CommissionsProps) {
	const tiers = content?.serviceTiers?.length ? content.serviceTiers : DEFAULT_TIERS;

	return (
		<section className={styles.services} aria-labelledby='services'>
			<SectionHead
				id='services'
				eyebrow={content?.eyebrow ?? 'Commissions'}
				title={content?.headline ?? 'Custom Painting services'}
				copy={
					content?.intro ??
					'Every project begins with your vision. Share your reference photos and concept details, and I’ll provide a firm quote for your piece.'
				}
			/>

			<div className={styles.featureRow}>
				{/* Icons here are the Game Icons silhouettes — the one place on the
				    site the fantasy set is used, which is what the footer credit
				    covers. */}
				{tiers.map((tier, index) => {
					// The middle card carries the raised surface and salmon accent.
					const emphasised = index === 1;
					return (
						<Card
							key={tier.title}
							variant='feature'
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

			{/* Quote + deposit expectations — the same rider that sits under the
			    /commissions pricing grid, so the two pages agree on terms. */}
			<p className={styles.pricingNote}>
				{content?.pricingNote ??
					'Every commission includes a firm quote before painting begins, with a 50% deposit to lock your slot. You’ll get email updates at start and milestones, with an optional final-piece review before shipping. Prices are starting estimates in CAD.'}
			</p>

			{/* Scope note and closing CTA share a row — the note qualifies the cards
			    above, the CTA sits in-line with it as the section's next step. Each
			    keeps its own look (<Notification> / <ButtonLink>); this module only
			    places them. */}
			<div className={styles.scopeRow}>
				<Notification label='Project Scope' className={styles.commissionNote}>
					{content?.scopeNote ??
						'I specialize in one-off display pieces and small collections (1–5 figures). I don’t take on full-army or bulk-batch painting, or rush deadlines under two weeks.'}
				</Notification>
				<ButtonLink href='/commissions' variant='primary' size='lg'>
					{content?.ctaLabel ?? 'See Pricing & Details'}
				</ButtonLink>
			</div>
		</section>
	);
}
