import {
	Brush,
	Card,
	DiceD20,
	MagicPotion,
	Notification,
} from '@/components/ui';
import {SectionHead} from './SectionHead';
import styles from './Commissions.module.css';

/** Landing band 3 — the three services offered, plus the scope note. */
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

			{/* Scope note — the briefs taken on are deliberately small-batch, so the
			    row above is qualified before anyone inquires. The look lives in the
			    <Notification> primitive; this module is left to place it. */}
			<Notification label='Project Scope' className={styles.commissionNote}>
				I specialize in one-off display pieces and small collections (2 to 6
				figures). I do not accept full army commissions at this time.
			</Notification>
		</section>
	);
}
