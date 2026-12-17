import Image from 'next/image';
import {Button} from '@/components/ui';
import {NavLink} from './NavLink';
import styles from './Header.module.css';

/**
 * Landing-page navbar: knight mark, section links, inquire CTA.
 *
 * The links carry no `·` separators — the mockup spaces the items apart — so
 * the rail's own flex gap does the work.
 */
export function Header() {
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
				<NavLink href='/ledger'>Ledger</NavLink>
				<NavLink href='/gallery'>Gallery</NavLink>
				<NavLink href='/commissions'>Commissions</NavLink>
				<NavLink href='/vault'>Vault</NavLink>
			</nav>
			<Button variant='primary' size='sm' className={styles.headerCta}>
				Inquire
			</Button>
		</header>
	);
}
