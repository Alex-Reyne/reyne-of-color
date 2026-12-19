'use client';

import styled, {css} from 'styled-components';

/* ─── Types ─────────────────────────────────────────────────────────────── */

/** Transient props ($-prefixed) are consumed here and never hit the DOM. */
export interface StyledNavLinkProps {
	/** Destination not built yet — muted and non-navigating. */
	$disabled: boolean;
}

/* ─── Shared styles ─────────────────────────────────────────────────────── */

/**
 * The rail-link skin, shared by every root — the anchor, the disabled span and
 * the copy `<button>` — so they never drift apart. The button also wears the
 * shared `.button-reset` class, which clears the UA chrome underneath this skin.
 */
export const navLinkStyles = css<StyledNavLinkProps>`
	/* Warm cream, straight from the rail mockup. */
	color: ${({theme}) => theme.colors.sand};
	font-family: ${({theme}) => theme.fonts.headline};
	font-size: 0.82rem;
	letter-spacing: 0.2em;
	text-transform: uppercase;
	text-decoration: none;
	transition: ${({theme}) => theme.transitions.base};

	${({theme, $disabled}) =>
		$disabled
			? css`
					color: ${theme.colors.textMuted};
					opacity: 0.55;
					cursor: not-allowed;
				`
			: css`
					cursor: pointer;

					&:hover {
						color: ${theme.colors.accent};
					}
				`}

	@media (max-width: 900px) {
		letter-spacing: 0.14em;
	}

	@media (max-width: 700px) {
		font-size: 0.72rem;
		letter-spacing: 0.12em;
	}
`;

/* ─── Styled elements ───────────────────────────────────────────────────── */

/** Real destinations render as an anchor. */
export const StyledNavLink = styled.a<StyledNavLinkProps>`
	${navLinkStyles}
`;

/** Disabled rails render as an inert span — there is nowhere to navigate. */
export const StyledNavLinkSpan = styled.span<StyledNavLinkProps>`
	${navLinkStyles}
`;

/**
 * The copy rail's trigger. It copies rather than navigates, so it is a real
 * `<button>` — the rail stays keyboard-operable. It also carries the shared
 * `.button-reset` class (see globals.css), which clears the UA chrome the rail
 * skin should not have to fight.
 */
export const StyledNavLinkButton = styled.button<StyledNavLinkProps>`
	${navLinkStyles}
`;

/** Middle dot between two rail links. */
export const StyledNavLinkDot = styled.span`
	color: color-mix(in srgb, ${({theme}) => theme.colors.text} 22%, transparent);
	font-size: 1.1rem;
	line-height: 1;
`;

