'use client';

import {useEffect, useState} from 'react';
import Image from 'next/image';
import {Button} from '@/components/ui';
import {NavLink} from './NavLink';
import styles from './Header.module.css';

/** The four top-level routes — shared by the desktop rail and the mobile menu. */
const NAV_ITEMS = [
	{href: '/ledger', label: 'Ledger'},
	{href: '/gallery', label: 'Gallery'},
	{href: '/commissions', label: 'Commissions'},
	{href: '/vault', label: 'Vault'},
] as const;

/**
 * Landing-page navbar: knight mark, section links, inquire CTA.
 *
 * On desktop the links sit in the rail (no `·` separators — the rail's own flex
 * gap does the spacing). Below 700px the rail collapses into a burger that
 * opens the same links in a slide-down panel, so the header never has to cram
 * four links beside the logo and CTA on a phone.
 */
export function Header() {
	const [menuOpen, setMenuOpen] = useState(false);

	const closeMenu = () => setMenuOpen(false);

	// Escape closes the mobile menu — mirrors the Modal's dismissal contract.
	useEffect(() => {
		if (!menuOpen) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') setMenuOpen(false);
		};
		document.addEventListener('keydown', onKey);
		return () => document.removeEventListener('keydown', onKey);
	}, [menuOpen]);

	return (
		<header className={styles.header}>
			<Image
				src='/Logo-knight-white-trans.png'
				alt='Reyne of Color'
				width={220}
				height={113}
				priority
				className={styles.logo}
			/>
			<nav className={styles.headerNav}>
				{NAV_ITEMS.map(item => (
					<NavLink key={item.href} href={item.href}>
						{item.label}
					</NavLink>
				))}
			</nav>
			<div className={styles.headerActions}>
				<Button variant='primary' size='sm'>
					Inquire
				</Button>
				{/* Burger — mobile only; three bars that fold into an ✕. */}
				<button
					type='button'
					className={styles.burger}
					onClick={() => setMenuOpen(open => !open)}
					aria-label={menuOpen ? 'Close menu' : 'Open menu'}
					aria-expanded={menuOpen}
					aria-controls='mobile-nav'
				>
					<span
						className={`${styles.burgerBar} ${menuOpen ? styles.burgerBarTop : ''}`}
					/>
					<span
						className={`${styles.burgerBar} ${menuOpen ? styles.burgerBarMid : ''}`}
					/>
					<span
						className={`${styles.burgerBar} ${menuOpen ? styles.burgerBarBottom : ''}`}
					/>
				</button>
			</div>
			{/* Slide-down panel — mobile only. Solid surface so the rail stays
			    legible over the hero artwork behind the translucent header. */}
			<nav
				id='mobile-nav'
				className={`${styles.mobileNav} ${menuOpen ? styles.mobileNavOpen : ''}`}
				aria-hidden={!menuOpen}
			>
				{NAV_ITEMS.map(item => (
					<NavLink key={item.href} href={item.href} onClick={closeMenu}>
						{item.label}
					</NavLink>
				))}
			</nav>
		</header>
	);
}

