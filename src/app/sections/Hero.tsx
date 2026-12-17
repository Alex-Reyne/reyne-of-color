import {ButtonLink} from '@/components/ui';
import styles from './Hero.module.css';

/** Full-bleed opening band: headline, strap-line and the two lead CTAs. */
export function Hero() {
	return (
		<section className={styles.hero}>
			<h1 className={styles.title}>
				Magic and Might,
				<br /> Painted to Life.
			</h1>
			<p className={styles.subtitle}>
				Commission a custom piece, or browse the gallery of finished models
				by Alexander Reyne.
			</p>

			<div className={styles.actions}>
				<ButtonLink href='/gallery' variant='secondary' size='lg'>
					View the Gallery
				</ButtonLink>
				<ButtonLink
					href='mailto:creativereyne@gmail.com'
					variant='primary'
					size='lg'
				>
					Request a Commission
				</ButtonLink>
			</div>
		</section>
	);
}
