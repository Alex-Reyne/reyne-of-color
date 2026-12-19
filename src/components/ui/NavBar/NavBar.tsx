'use client';

import type {ReactNode} from 'react';
import {useCallback, useEffect, useRef} from 'react';
import {NavLink} from '../NavLink';
import type {BurgerBar} from './NavBar.styles';
import {
	StyledActions,
	StyledBurger,
	StyledBurgerBar,
	StyledDetails,
	StyledLogo,
	StyledLogoLink,
	StyledMobileNav,
	StyledNav,
	StyledNavBar,
} from './NavBar.styles';

/** A single rail destination, shared by the desktop rail and the mobile panel. */
export interface NavItem {
	/** Where the link points — an in-app route or an external URL. Omit it when `copy` is set. */
	href?: string;
	/** Visible label. */
	label: string;
	/**
	 * The destination is not built yet: the rail renders it muted with the
	 * under-construction tooltip instead of a dead link.
	 */
	disabled?: boolean;
	/**
	 * Copy this address to the clipboard on click instead of navigating — the
	 * rail renders a `<button>` and confirms with a tooltip. No `href` needed.
	 */
	copy?: string;
}

export interface NavBarProps {
	/** The rail's destinations, in order. */
	items: readonly NavItem[];
	/** Logo image source. Defaults to the knight mark. */
	logoSrc?: string;
	/** Logo alt text. Defaults to the brand name. */
	logoAlt?: string;
	/** Where the logo links. Defaults to the landing page. */
	logoHref?: string;
	/** Intrinsic logo width (next/image). Defaults to the knight's. */
	logoWidth?: number;
	/** Intrinsic logo height (next/image). Defaults to the knight's. */
	logoHeight?: number;
	/** Accessible name for the logo link. Defaults to a home hint. */
	logoAriaLabel?: string;
	/**
	 * Extra content rendered in the actions cell, before the burger — a CTA, a
	 * theme toggle, or any other control. The burger stays last so the mobile
	 * menu trigger is always in the same spot.
	 */
	children?: ReactNode;
	/** Extra class for the outer `<header>`, for page-level tweaks. */
	className?: string;
}

/**
 * The burger's three bars, in paint order. Typed so the `data-bar` hooks cannot
 * drift from the `[data-bar=…]` rules in the styles.
 */
const BARS: readonly BurgerBar[] = ['top', 'mid', 'bottom'];

/**
 * Sticky site navbar: a logo mark, the section rail, and (below 700px) a burger
 * that opens the same links in a slide-down panel.
 *
 * The routes arrive via `items`, so any page can supply its own rail; the logo
 * and its link are overridable too. On desktop the links sit in the rail (no
 * `·` separators — the rail's own flex gap does the spacing). Below 700px the
 * rail collapses into a burger, so the navbar never has to cram the links
 * beside the logo on a phone. Extra controls can be dropped into the actions
 * cell via `children`.
 *
 * The burger is a native `<details>`: the browser owns the open state, so the
 * panel responds to the very first tap — even before React has hydrated, when a
 * JS `onClick` could only be replayed afterwards. React only handles the
 * closing the platform cannot: a link tap, or `Escape`.
 */
export function NavBar({
	items,
	logoSrc = '/Logo-knight-white-trans.png',
	logoAlt = 'Reyne of Color',
	logoHref = '/',
	logoWidth = 220,
	logoHeight = 113,
	logoAriaLabel = 'Reyne of Color — home',
	children,
	className,
}: NavBarProps) {
	const detailsRef = useRef<HTMLDetailsElement>(null);

	// Shut the panel. The browser opens it on its own; this is the only part
	// that needs JS — after navigating, or on Escape (mirrors the Modal's
	// dismissal contract). Silently no-ops if the ref is not mounted yet.
	const closeMenu = useCallback(() => {
		if (detailsRef.current) detailsRef.current.open = false;
	}, []);

	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') closeMenu();
		};
		document.addEventListener('keydown', onKey);
		return () => document.removeEventListener('keydown', onKey);
	}, [closeMenu]);

	return (
		<StyledNavBar className={className}>
			{/* The logo doubles as the route back to the landing page. */}
			<StyledLogoLink href={logoHref} aria-label={logoAriaLabel}>
				<StyledLogo
					src={logoSrc}
					alt={logoAlt}
					width={logoWidth}
					height={logoHeight}
					priority
				/>
			</StyledLogoLink>
			<StyledNav>
				{items.map(item => (
					<NavLink
						key={item.href ?? item.label}
						href={item.href}
						disabled={item.disabled}
						copy={item.copy}
					>
						{item.label}
					</NavLink>
				))}
			</StyledNav>
			<StyledActions>
				{children}
				{/* Burger + panel — mobile only. A native `<details>` owns the open
				    state, so the tap is handled by the browser itself and the menu
				    appears at once — hydration or not. The summary is the three-bar
				    trigger. */}
				<StyledDetails ref={detailsRef}>
					<StyledBurger aria-label='Menu' aria-controls='mobile-nav'>
						{BARS.map(bar => (
							<StyledBurgerBar key={bar} data-bar={bar} />
						))}
					</StyledBurger>
					{/* Slide-down panel — solid surface so the rail stays legible
					    over the hero artwork behind the translucent bar. */}
					<StyledMobileNav id='mobile-nav'>
						{items.map(item => (
							<NavLink
								key={item.href ?? item.label}
								href={item.href}
								disabled={item.disabled}
								copy={item.copy}
								onClick={closeMenu}
							>
								{item.label}
							</NavLink>
						))}
					</StyledMobileNav>
				</StyledDetails>
			</StyledActions>
		</StyledNavBar>
	);
}
