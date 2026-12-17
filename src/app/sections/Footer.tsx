import {ICON_CREDITS} from '@/components/ui';
import {CONTACT_EMAIL} from '@/lib/site';
import {NavLink} from './NavLink';
import styles from './Footer.module.css';

/**
 * Landing-page footer: contact rail, copyright and the icon licences that
 * require a visible credit.
 */
export function Footer() {
	return (
		<footer className={styles.footer}>
			<span className={styles.footerLinks}>
				<NavLink href='https://instagram.com/reyne.of.color' external separator>
					Instagram
				</NavLink>
				<NavLink copy={CONTACT_EMAIL} separator>
					Email
				</NavLink>
				<NavLink href='https://reynedrops.ca' external>
					ReyneDrops
				</NavLink>
			</span>
			<p className={styles.copyright}>
				© {new Date().getFullYear()} Reyne of Color · Painting by Alexander
				Reyne
			</p>
			{/* Licences that require a visible credit — currently the CC BY 3.0
			    game-icons glyphs. Driven by the generated ICON_CREDITS so the
			    wording cannot drift from what is actually bundled. */}
			{ICON_CREDITS.filter(credit => credit.authors).map(credit => (
				<p key={credit.prefix} className={styles.credits}>
					Icons made by {credit.authors}. Available on{' '}
					<a
						href={credit.url}
						target='_blank'
						rel='noopener noreferrer'
						className={styles.creditLink}
					>
						{credit.url.replace(/^https?:\/\//, '')}
					</a>{' '}
					({credit.license})
				</p>
			))}
		</footer>
	);
}
