import styles from './page.module.css';

/**
 * Gallery footer — the copyright line only.
 *
 * The gallery is a full-bleed grid, so it closes on a single quiet line rather
 * than the site's full footer rail.
 */
export function GalleryFooter() {
	return (
		<footer className={styles.footer}>
			<p className={styles.copyright}>
				© {new Date().getFullYear()} Reyne of Color
			</p>
		</footer>
	);
}
