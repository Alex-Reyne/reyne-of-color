import type {MouseEventHandler, ReactNode} from 'react';
import styles from './NavLink.module.css';

export interface NavLinkProps {
	/** Where the link points — in-app route, `mailto:` or an external URL. */
	href: string;
	/** Opens the target in a new tab (social, mail, other domains). */
	external?: boolean;
	/**
	 * Renders the trailing `·` separator after the link. The footer rail runs
	 * three links and spaces them apart; the header relies on its flex gap
	 * instead, matching the mockup.
	 */
	separator?: boolean;
	/** Fired on click — the mobile menu uses it to dismiss after navigating. */
	onClick?: MouseEventHandler<HTMLAnchorElement>;
	children: ReactNode;
}

/**
 * Small uppercase link used by the landing page's nav rails.
 *
 * Owns its own type skin (`.link`) and the separator dot (`.linkDot`), so the
 * header and footer do not have to duplicate either. Layout — the grid cell in
 * the header, the centred rail in the footer — stays with the section that
 * places it.
 */
export function NavLink({href, external, separator, onClick, children}: NavLinkProps) {
	return (
		<>
			<a
				href={href}
				target={external ? '_blank' : '_self'}
				rel='noopener noreferrer'
				onClick={onClick}
				className={styles.link}
			>
				{children}
			</a>
			{separator ? <span className={styles.linkDot}>·</span> : null}
		</>
	);
}
