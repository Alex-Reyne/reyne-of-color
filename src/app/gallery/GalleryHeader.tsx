'use client';

import Image from 'next/image';
import Link from 'next/link';
import {Clipboard, Tooltip, UNDER_CONSTRUCTION_NOTE} from '@/components/ui';
import {CONTACT_EMAIL} from '@/lib/site';
import styles from './page.module.css';

/**
 * Gallery header.
 *
 * Page chrome kept local to the gallery: the wordmark over two rails — the
 * external links (Instagram, email, Reyne Drops) and the in-app rail with the
 * current page marked. It reuses the shared `Clipboard` and `Tooltip` for the
 * copy-email trigger and the under-construction hints, and leans on the page's
 * own CSS module for its skin.
 */
export function GalleryHeader() {
	return (
		<header className={styles.header}>
			{/* The logo doubles as the route back to the landing page. */}
			<Link
				href='/'
				aria-label='Reyne of Color — home'
				className={styles.logoLink}
			>
				<Image
					src='/Reyne-of-Color-Logo.png'
					alt='Reyne of Color'
					width={260}
					height={134}
					priority
					className={styles.logo}
				/>
			</Link>
			<nav className={styles.headerNav}>
				<a
					href='https://instagram.com/reyne.of.color'
					target='_blank'
					rel='noopener noreferrer'
					className={styles.link}
				>
					Instagram
				</a>
				<span className={styles.linkDot}>·</span>
				{/* Copies the address instead of opening a mail client. */}
				<Clipboard text={CONTACT_EMAIL}>
					<button type='button' className={`button-reset ${styles.link}`}>
						Email
					</button>
				</Clipboard>
				<span className={styles.linkDot}>·</span>
				<a
					href='https://reynedrops.ca'
					target='_blank'
					rel='noopener noreferrer'
					className={styles.link}
				>
					Reyne Drops
				</a>
			</nav>
			{/* In-app rail — mirrors the landing-page header so the gallery can
			    reach the rest of the site. Same skin, quiet second line. */}
			<nav className={styles.headerNavSecondary}>
				<Link href='/' className={styles.link}>
					Home
				</Link>
				<span className={styles.linkDot}>·</span>
				{/* Not built yet — disabled, with the shared under-construction hint. */}
				<Tooltip label={UNDER_CONSTRUCTION_NOTE}>
					<span
						className={`${styles.link} ${styles.linkDisabled}`}
						aria-disabled='true'
					>
						Ledger
					</span>
				</Tooltip>
				<span className={styles.linkDot}>·</span>
				<Link
					href='/gallery'
					className={`${styles.link} ${styles.linkActive}`}
					aria-current='page'
				>
					Gallery
				</Link>
				<span className={styles.linkDot}>·</span>
				<Link href='/commissions' className={styles.link}>
					Commissions
				</Link>
				<span className={styles.linkDot}>·</span>
				{/* Not built yet — disabled, with the shared under-construction hint. */}
				<Tooltip label={UNDER_CONSTRUCTION_NOTE}>
					<span
						className={`${styles.link} ${styles.linkDisabled}`}
						aria-disabled='true'
					>
						Vault
					</span>
				</Tooltip>
			</nav>
		</header>
	);
}
