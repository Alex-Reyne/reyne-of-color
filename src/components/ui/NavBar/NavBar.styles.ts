'use client';

import Image from 'next/image';
import Link from 'next/link';
import styled from 'styled-components';

/* ─── Types ─────────────────────────────────────────────────────────────── */

/**
 * Which of the three burger bars this is. Doubles as the `data-bar` hook the
 * open-state rules in `StyledDetails` target: the fold now hangs off the
 * `<details>` element's native `[open]` attribute instead of an `$open` prop,
 * so the bars style correctly even before hydration.
 */
export type BurgerBar = 'top' | 'mid' | 'bottom';

/* ─── Styled elements ───────────────────────────────────────────────────── */

/**
 * Sticky (not fixed): the navbar keeps its own space in the flow, so page
 * content — heroes included — always begins below it and is never covered,
 * while it still stays pinned to the top while scrolling.
 */
export const StyledNavBar = styled.header`
	position: sticky;
	top: 0;
	z-index: 10;
	display: grid;
	/* logo | nav | actions — nav stays centred. */
	grid-template-columns: 1fr auto 1fr;
	align-items: center;
	gap: 1rem;
	padding: 1.35rem 2.5rem;
	border-bottom: 1px solid ${({theme}) => theme.colors.border};
	/* Translucent bar — the page background reads faintly through it. */
	background-color: color-mix(
		in srgb,
		${({theme}) => theme.colors.background} 60%,
		transparent
	);

	@media (max-width: 700px) {
		/* logo | actions — the nav moves into the slide-down panel. */
		grid-template-columns: 1fr auto;
		padding: 1.1rem 1.25rem;
		gap: 0.75rem;
	}
`;

/* The mockup spaces the nav items apart, so no separator dots are rendered
   here — only the gap below. */
export const StyledNav = styled.nav`
	justify-self: center;
	display: flex;
	align-items: center;
	gap: 2.25rem;
	white-space: nowrap;

	@media (max-width: 900px) {
		gap: 1.5rem;
	}

	@media (max-width: 700px) {
		/* The desktop rail gives way to the burger + panel. */
		display: none;
	}
`;

/* Wraps the logo so it links home; inline-flex trims the anchor's baseline gap. */
export const StyledLogoLink = styled(Link)`
	justify-self: start;
	display: inline-flex;
	line-height: 0;
`;

export const StyledLogo = styled(Image)`
	width: auto;
	height: auto;
	max-width: 45px;
	filter: drop-shadow(0 2px 10px rgba(0, 0, 0, 0.5));

	@media (max-width: 700px) {
		max-width: 38px;
	}
`;

/* Burger cell — grid placement only; the control styles itself. */
export const StyledActions = styled.div`
	justify-self: end;
	display: flex;
	align-items: center;
	gap: 0.6rem;
`;

/**
 * The burger itself — a `<summary>`, so the browser toggles the menu with no
 * JavaScript at all. That matters on mobile, where a React `onClick` only lands
 * once the page has hydrated; a native toggle responds to the very first tap.
 */
export const StyledBurger = styled.summary`
	/* summary usually lays out as list-item; the bars need the flex column. */
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	gap: 5px;
	width: 2.5rem;
	height: 2.5rem;
	padding: 0;
	background: transparent;
	border: 1px solid transparent;
	border-radius: ${({theme}) => theme.radii.sm};
	cursor: pointer;
	/* Drop mobile's double-tap-zoom detection — the tap registers at once. */
	touch-action: manipulation;
	list-style: none;

	&::-webkit-details-marker {
		display: none;
	}

	&:focus-visible {
		outline: 2px solid ${({theme}) => theme.colors.accent};
		outline-offset: 2px;
	}
`;

export const StyledBurgerBar = styled.span`
	display: block;
	width: 1.5rem;
	height: 2px;
	border-radius: 2px;
	background-color: ${({theme}) => theme.colors.accent};
	transition:
		transform 0.25s ease,
		opacity 0.2s ease;
`;

/**
 * Slide-down panel — mobile only. Solid surface so the rail stays legible over
 * the hero artwork behind the translucent bar. Hidden on desktop; the media
 * query reveals it, and `StyledDetails[open]` animates it in.
 */
export const StyledMobileNav = styled.nav`
	display: none;

	@media (max-width: 700px) {
		position: absolute;
		top: 100%;
		left: 0;
		right: 0;
		/* Laid out even while closed — the closed look is the visibility block
		   below. flex here also overrides the UA's
		   details:not([open]) > * hiding, so the panel can still fade out. */
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1.1rem;
		padding: 1.5rem 1.25rem 1.75rem;
		background-color: ${({theme}) => theme.colors.background};
		border-bottom: 1px solid ${({theme}) => theme.colors.border};
		/* Hidden until opened — kept in the DOM so the slide animates.
		   visibility also keeps the links out of the tab order and off the
		   accessibility tree while the menu is shut. */
		opacity: 0;
		visibility: hidden;
		pointer-events: none;
		transform: translateY(-0.5rem);
		transition:
			opacity 0.25s ease,
			transform 0.25s ease,
			visibility 0.25s ease;
	}
`;

/**
 * The mobile menu's toggle. A native `<details>`, so the browser opens and
 * closes the panel itself — the tap is handled by the platform, not by React,
 * which means it responds instantly even on the very first tap after a load
 * (before hydration, a JS `onClick` would only be replayed once it finished).
 *
 * Every open-state style hangs off `[open]`, so it applies the moment the
 * attribute flips; React is left to do the closing the platform can't — link
 * taps and `Escape` (see `NavBar.tsx`).
 */
export const StyledDetails = styled.details`
	/* Desktop keeps the rail, so the toggle leaves the tree entirely — and with
	   it the actions cell's flex gap, exactly as the old hidden button did. */
	display: none;

	/* Stays at its natural size, so the burger is never squeezed by an
	   actions-cell CTA. Static on purpose: the panel inside anchors to the
	   sticky header, so it still spans edge-to-edge below the bar. */
	flex: none;

	@media (max-width: 700px) {
		display: block;
	}

	/* Keep our own hidden state in charge rather than the UA's. Without this,
	   engines that ship ::details-content (Chrome 131+, Safari 18.4+) skip the
	   closed panel's subtree, and the fade-out would not run. Browsers without
	   the pseudo-element drop just this rule and hide via display: none
	   instead — the closed look still comes from StyledMobileNav. */
	&::details-content {
		content-visibility: visible;
	}

	&[open] {
		/* Fold the three bars into an ✕. */
		${StyledBurgerBar}[data-bar='top'] {
			transform: translateY(7px) rotate(45deg);
		}

		${StyledBurgerBar}[data-bar='mid'] {
			opacity: 0;
		}

		${StyledBurgerBar}[data-bar='bottom'] {
			transform: translateY(-7px) rotate(-45deg);
		}

		/* Slide the panel in. */
		${StyledMobileNav} {
			opacity: 1;
			visibility: visible;
			pointer-events: auto;
			transform: translateY(0);
		}
	}
`;

