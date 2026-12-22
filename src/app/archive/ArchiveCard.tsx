'use client';

import Image from 'next/image';
import {Badge} from '@/components/ui';
import styles from './page.module.css';

export interface ArchiveCardProps {
	/** Card headline. */
	title: string;
	/** Short line under the title. */
	meta?: string;
	/** Optional category pill over the artwork. */
	badge?: string;
	/** Card artwork URL; `null` renders the empty surface. */
	imageUrl?: string | null;
	imageAlt?: string;
	/** Fired when the card is pressed — the grid opens the dialog. */
	onOpen: () => void;
	/** Grid-placement class only — never a skin. */
	className?: string;
}

/**
 * One card in the archive grid.
 *
 * A `<button>` showing a piece's artwork with an optional status badge and a
 * caption carrying the title, meta line and a “Build Notes” affordance. It is
 * presentation only — the grid owns what happens on press. Local to the archive
 * page: `Card`'s media variant cannot overlay a badge or act as a button, and
 * `GalleryCard` is a fixed square tile with a hover-only caption.
 */
export function ArchiveCard({
	title,
	meta,
	badge,
	imageUrl,
	imageAlt,
	onOpen,
	className,
}: ArchiveCardProps) {
	return (
		<button
			type='button'
			onClick={onOpen}
			className={`${styles.card} ${className ?? ''}`}
			aria-label={`Read the build notes for ${title}`}
		>
			<span className={styles.cardMedia}>
				{imageUrl ? (
					<Image
						src={imageUrl}
						alt={imageAlt ?? title}
						fill
						sizes='(max-width: 900px) 100vw, 33vw'
						className={styles.cardImage}
					/>
				) : null}
				{badge ? (
					<span className={styles.cardBadge}>
						<Badge variant='status'>{badge}</Badge>
					</span>
				) : null}
			</span>
			<span className={styles.cardBody}>
				<span className={styles.cardText}>
					<span className={styles.cardTitle}>{title}</span>
					{meta ? <span className={styles.cardMeta}>{meta}</span> : null}
				</span>
				<span className={styles.cardCta}>Build Notes →</span>
			</span>
		</button>
	);
}
