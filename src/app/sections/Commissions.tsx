import {
	Brush,
	ButtonLink,
	Card,
	DiceD20,
	MagicPotion,
	Notification,
} from '@/components/ui';
import {SectionHead} from './SectionHead';
import styles from './Commissions.module.css';

/** Landing band 3 — the three services, the scope note and the closing CTA. */
export function Commissions() {
	return (
		<section className={styles.services} aria-labelledby='services'>
			<SectionHead
				id='services'
				eyebrow='Commissions'
				title='Custom Painting services'
				copy='Every project begins with your vision. Share your reference photos and concept details, and we’ll provide a tailored quote for your piece.'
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
				/>
				<Card
					variant='feature'
					emphasis
					accent='accent'
					icon={<Brush />}
					title='Display Grade'
					description='Competition-level craftsmanship designed for showcase presentation. Hand painted metals (NMM), advanced Object Source Lighting (OSL), and custom display bases.'
				/>
				<Card
					variant='feature'
					icon={<DiceD20 />}
					title='Tabletop Gaming'
					description='Bespoke painting for your centerpiece miniatures and TTRPG campaigns. From heroic display adventurers to iconic dungeon encounters, built to elevate your narrative at the table.'
				/>
			</div>

			{/* Scope note and closing CTA share a row — the note qualifies the cards
			    above, the CTA sits in-line with it as the section's next step. Each
			    keeps its own look (<Notification> / <ButtonLink>); this module only
			    places them. */}
			<div className={styles.scopeRow}>
				<Notification label='Project Scope' className={styles.commissionNote}>
					I specialize in one-off display pieces and small collections (2 to 6
					figures). I do not accept full army commissions at this time.
				</Notification>
				<ButtonLink href='/commissions' variant='primary' size='lg'>
					Request a Commission
				</ButtonLink>
			</div>
		</section>
	);
}
