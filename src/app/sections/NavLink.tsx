import type {MouseEventHandler, ReactNode} from 'react';
import {CopyEmail, Tooltip} from '@/components/ui';
import styles from './NavLink.module.css';

/**
 * Hint shown on a rail whose destination is not built yet, so a visitor gets a
 * reason instead of a dead click. Declared here so the header rail and the two
 * full-page headers — which read it from this module — cannot drift apart.
 */
export const UNDER_CONSTRUCTION_NOTE =
	'This part of the website is still under construction';

export interface NavLinkProps {
	/** Where the link points — in-app route or an external URL. Omit it when `copy` is set. */
	href?: string;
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
	/**
	 * The destination does not exist yet. Renders the label muted and
	 * non-navigating, wrapped in the under-construction tooltip, so the link is
	 * disabled rather than dropped outright.
	 */
	disabled?: boolean;
	/**
	 * Copy this address to the clipboard on click rather than navigating, and
	 * confirm it with a tooltip. The footer's Email rail uses this now that the
	 * address is copied instead of handed to a mail client.
	 */
	copy?: string;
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
export function NavLink({
	href,
	external,
	separator,
	onClick,
	disabled,
	copy,
	children,
}: NavLinkProps) {
	return (
		<>
			{/* Three states, in priority order: a copy trigger, a disabled rail, or
			    a real anchor. The first two drop the anchor entirely — there is
			    nowhere to navigate. */}
			{copy ? (
				<CopyEmail email={copy} variant='link' className={styles.link}>
					{children}
				</CopyEmail>
			) : disabled ? (
				<Tooltip label={UNDER_CONSTRUCTION_NOTE}>
					<span
						className={`${styles.link} ${styles.linkDisabled}`}
						aria-disabled='true'
					>
						{children}
					</span>
				</Tooltip>
			) : (
				<a
					href={href}
					target={external ? '_blank' : '_self'}
					rel='noopener noreferrer'
					onClick={onClick}
					className={styles.link}
				>
					{children}
				</a>
			)}
			{separator ? <span className={styles.linkDot}>·</span> : null}
		</>
	);
}
