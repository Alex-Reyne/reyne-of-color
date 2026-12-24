'use client';

import {useCallback, useMemo, useState} from 'react';
import {CaseStudyModal, ZoomIn} from '@/components/ui';
import type {CaseStudy} from '@/components/ui';
import type {ArchiveCardSize, ArchivePieceContent} from '@/lib/sanity/types';
import {ArchiveCard} from './ArchiveCard';
import styles from './page.module.css';

export interface ArchiveClientProps {
	/** Band eyebrow, e.g. “Selected Pieces”. */
	eyebrow: string;
	/** Band heading, e.g. “Archived Work”. */
	title: string;
	/** Small hint beside the heading. */
	hint: string;
	/** The pieces, in grid order. */
	pieces: ArchivePieceContent[];
}

/** Each piece's grid size mapped to the span class that places it. */
const SIZE_CLASS: Record<ArchiveCardSize, string> = {
	feature: styles.spanFeature,
	square: styles.spanSquare,
	portrait: styles.spanPortrait,
	wide: styles.spanWide,
	landscape: styles.spanLandscape,
};

/**
 * The interactive archive grid.
 *
 * Owns the open piece and resolves it into the dialog's `CaseStudy` shape, so
 * the page stays a Server Component. Each card is a trigger; pressing one opens
 * the build-notes dialog, which returns focus to that card on close.
 */
export function ArchiveClient({
	eyebrow,
	title,
	hint,
	pieces,
}: ArchiveClientProps) {
	const [active, setActive] = useState<number | null>(null);

	const study = useMemo<CaseStudy | null>(() => {
		if (active === null) return null;
		const piece = pieces[active];
		if (!piece) return null;

		const images = [
			...(piece.mainImageUrl
				? [{src: piece.mainImageUrl, alt: piece.mainImageAlt || piece.title}]
				: []),
			...piece.detailImages
				.filter(detail => detail.imageUrl)
				.map(detail => ({
					src: detail.imageUrl as string,
					alt: detail.alt || piece.title,
				})),
		];

		return {
			index: String(active + 1).padStart(2, '0'),
			tag: piece.tag,
			title: piece.title,
			description: piece.description,
			paragraphs: piece.paragraphs,
			quote: piece.quote,
			notes: piece.notes,
			images,
		};
	}, [active, pieces]);

	const close = useCallback(() => setActive(null), []);

	return (
		<section className={styles.work} aria-labelledby='archived-work'>
			<div className={styles.workInner}>
				<header className={styles.workHeader}>
					<div className={styles.workHeading}>
						<span className={styles.eyebrow}>{eyebrow}</span>
						<h2 id='archived-work' className={styles.workTitle}>
							{title}
						</h2>
					</div>
					{hint ? (
						<p className={styles.hint}>
							<ZoomIn size='1rem' />
							<span>{hint}</span>
						</p>
					) : null}
				</header>

				<div className={styles.grid}>
					{pieces.map((piece, index) => (
						<ArchiveCard
							key={piece.title}
							className={SIZE_CLASS[piece.size] ?? styles.spanSquare}
							title={piece.title}
							meta={piece.meta}
							badge={piece.badge}
							imageUrl={piece.mainImageUrl}
							imageAlt={piece.mainImageAlt}
							onOpen={() => setActive(index)}
						/>
					))}
				</div>
			</div>

			<CaseStudyModal
				isOpen={active !== null}
				onClose={close}
				study={study}
				titleId='case-study-title'
			/>
		</section>
	);
}
