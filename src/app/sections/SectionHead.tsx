import type {ReactNode} from 'react';
import styles from './SectionHead.module.css';

export interface SectionHeadProps {
	/** Heading id — the owning `<section aria-labelledby>` points at this. */
	id: string;
	/** Uppercase kicker above the headline. */
	eyebrow: ReactNode;
	/** Section headline. */
	title: ReactNode;
	/** One- or two-line summary under the headline. */
	copy: ReactNode;
}

/**
 * Eyebrow / headline / copy block that opens a landing-page section.
 *
 * Both the Selected Work and Commissions bands use the same block, so it lives
 * here instead of being duplicated — and instead of duplicating its CSS in two
 * modules (CSS modules scope class names, so one section could not style the
 * other's markup).
 */
export function SectionHead({id, eyebrow, title, copy}: SectionHeadProps) {
	return (
		<header className={styles.sectionHead}>
			<p className={styles.sectionEyebrow}>{eyebrow}</p>
			<h2 id={id} className={styles.sectionTitle}>
				{title}
			</h2>
			<p className={styles.sectionCopy}>{copy}</p>
		</header>
	);
}
