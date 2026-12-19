import {
	Brush,
	ButtonLink,
	Card,
	DiceD20,
	MagicPotion,
	Notification,
	SectionHead,
} from '@/components/ui';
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

/** Landing band 3 — the three services, the scope note and the closing CTA. */
export function Commissions() {
	return (
		<section className={styles.services} aria-labelledby='services'>
			<SectionHead
				id='services'
				eyebrow='Commissions'
				title='Custom Painting services'
				copy='Every project begins with your vision. Share your reference photos and concept details, and I&rsquo;ll provide a firm quote for your piece.'
			/>

			<div className={styles.featureRow}>
				{/* Icons here are the Game Icons silhouettes — the one place on the
				    site the fantasy set is used, which is what the footer credit
				    covers. */}
				<Card
					variant='feature'
					icon={<MagicPotion />}
					title='Artisanal Objects'
					description='Hand-painted artifacts and unique display items. From custom artisan keycaps to bespoke desk showpieces, crafted specifically for collectors of the unusual.'
				>
					<StartingPrice amount='$75' />
				</Card>
				<Card
					variant='feature'
					emphasis
					accent='accent'
					icon={<Brush />}
					title='Display Grade'
					description='Competition-level craftsmanship designed for showcase presentation. Hand painted metals (NMM), advanced Object Source Lighting (OSL), and custom display bases.'
				>
					<StartingPrice amount='$200' />
				</Card>
				<Card
					variant='feature'
					icon={<DiceD20 />}
					title='Tabletop Gaming'
					description='Bespoke painting for your centerpiece miniatures and TTRPG campaigns. From heroic display adventurers to iconic dungeon encounters, built to elevate your narrative at the table.'
				>
					<StartingPrice amount='$50' />
				</Card>
			</div>

			{/* Quote + deposit expectations — the same rider that sits under the
			    /commissions pricing grid, so the two pages agree on terms. */}
			<p className={styles.pricingNote}>
				Every commission includes a firm quote before painting begins, with a
				50% deposit to lock your slot. You&rsquo;ll get email updates at start
				and milestones, with an optional final-piece review before shipping.
				Prices are starting estimates in CAD.
			</p>

			{/* Scope note and closing CTA share a row — the note qualifies the cards
			    above, the CTA sits in-line with it as the section's next step. Each
			    keeps its own look (<Notification> / <ButtonLink>); this module only
			    places them. */}
			<div className={styles.scopeRow}>
				<Notification label='Project Scope' className={styles.commissionNote}>
					I specialize in one-off display pieces and small collections (1–5
					figures). I don&rsquo;t take on full-army or bulk-batch painting, or
					rush deadlines under two weeks.
				</Notification>
				<ButtonLink href='/commissions' variant='primary' size='lg'>
					See Pricing &amp; Details
				</ButtonLink>
			</div>
		</section>
	);
}
