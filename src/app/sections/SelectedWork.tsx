import {Card} from '@/components/ui';
import {SectionHead} from './SectionHead';
import styles from './SelectedWork.module.css';

/** Landing band 2 — three recent pieces plus a full-width gallery teaser. */
export function SelectedWork() {
	return (
		<section className={styles.work} aria-labelledby='selected-work'>
			<SectionHead
				id='selected-work'
				eyebrow='Selected Work'
				title='Recently off the desk'
				copy='A few pieces straight from the gallery — competition entries and display models, each photographed from every angle.'
			/>

			<div className={styles.workGrid}>
				{/* media — artwork matted inside the card surface */}
				<Card
					variant='media'
					ratio='square'
					insetMedia
					href='/gallery'
					title='Nameless Hero'
					meta='Competition Model'
					media={{
						src: '/display-feature-image.jpg',
						alt: 'Nameless Hero — competition model shown with its Game Con Canada awards',
					}}
				/>

				{/* media — full-bleed artwork, caption raised onto a lighter band */}
				<Card
					variant='media'
					ratio='square'
					insetMedia
					href='/gallery'
					title='2B'
					meta='Display Model'
					media={{
						src: '/2b-feature-image.jpg',
						alt: '2B — painted display model',
					}}
				/>

				{/* media — plain base: full-bleed artwork, caption on the card surface */}
				<Card
					variant='media'
					ratio='square'
					insetMedia
					href='/gallery'
					title='Kirby'
					meta='Artisan Keycaps · Hand-Painted'
					media={{
						src: '/kirby-feature-image.jpg',
						alt: 'Kirby — hand-painted artisan keycaps',
					}}
				/>
			</div>

			{/* split — italic headline, copy and an underlined CTA */}
			<Card
				variant='split'
				ratio='landscape'
				title='Beyond The Wall'
				description='I combined mutiple 3d printed, casted models, and a hand sculpted base to create this piece for the 2025 spooky spectacular contest at Red Claw Gaming.'
				action={{label: 'Examine the details', href: '/gallery'}}
				media={{
					src: '/beyond-the-wall-case-study.jpg',
					alt: 'Beyond the Wall — competition model',
				}}
			/>
		</section>
	);
}
