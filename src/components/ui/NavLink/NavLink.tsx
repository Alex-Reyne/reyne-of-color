import type {MouseEventHandler, ReactNode} from 'react';
import {Clipboard} from '../Clipboard';
import {Tooltip} from '../Tooltip';
import {
	StyledNavLink,
	StyledNavLinkButton,
	StyledNavLinkDot,
	StyledNavLinkSpan,
} from './NavLink.styles';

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
	/** Fired on click — the mobile menu uses it to dismiss after navigating or copying. */
	onClick?: MouseEventHandler<HTMLElement>;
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
 * Small uppercase link used by the nav rails.
 *
 * Owns its own type skin and the separator dot, so the navbar and footer do not
 * have to duplicate either. Layout — the grid cell in the navbar, the centred
 * rail in the footer — stays with the section that places it.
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
				<Clipboard text={copy}>
					<StyledNavLinkButton
						className='button-reset'
						$disabled={false}
						onClick={onClick}
					>
						{children}
					</StyledNavLinkButton>
				</Clipboard>
			) : disabled ? (
				<Tooltip label={UNDER_CONSTRUCTION_NOTE}>
					<StyledNavLinkSpan $disabled aria-disabled='true'>
						{children}
					</StyledNavLinkSpan>
				</Tooltip>
			) : (
				<StyledNavLink
					$disabled={false}
					href={href}
					target={external ? '_blank' : undefined}
					rel={external ? 'noopener noreferrer' : undefined}
					onClick={onClick}
				>
					{children}
				</StyledNavLink>
			)}
			{separator ? <StyledNavLinkDot>·</StyledNavLinkDot> : null}
		</>
	);
}
