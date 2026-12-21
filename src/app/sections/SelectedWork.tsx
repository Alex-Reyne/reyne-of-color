'use client';

import {useCallback, useEffect, useState} from 'react';
import type {KeyboardEvent, ReactNode} from 'react';
import Image from 'next/image';
import {createPortal} from 'react-dom';
import {
	Card,
	ChevronLeft,
	ChevronRight,
	Modal,
	SectionHead,
} from '@/components/ui';
import type {
	FeaturedPieceContent,
	GalleryItemContent,
	SelectedWorkContent,
	ShowcaseCardContent,
} from '@/lib/sanity/types';
import styles from './SelectedWork.module.css';

/** One gallery piece opened in the band's lightbox, resolved from Sanity. */
type ImageSet = GalleryItemContent;

/** Shipped showcase cards — used when Sanity supplies none. */
const DEFAULT_CARDS: ShowcaseCardContent[] = [
	{
		title: 'Nameless Hero',
		meta: 'Competition Model',
		imageUrl: '/display-feature-image.jpg',
		alt: 'Nameless Hero — competition model shown with its Game Con Canada awards',
		gallerySetName: 'Nameless Hero',
	},
	{
		title: '2B',
		meta: 'Display Model',
		imageUrl: '/2b-feature-image.jpg',
		alt: '2B — painted display model',
		gallerySetName: '2B',
	},
	{
		title: 'Kirby',
		meta: 'Artisan Keycaps · Hand-Painted',
		imageUrl: '/kirby-feature-image.jpg',
		alt: 'Kirby — hand-painted artisan keycaps',
		gallerySetName: 'Kirby',
	},
];

/** Shipped featured piece — used when Sanity supplies none. */
const DEFAULT_FEATURED: FeaturedPieceContent = {
	title: 'Beyond The Wall',
	description:
		'I combined mutiple 3d printed, casted models, and a hand sculpted base to create this piece for the 2025 spooky spectacular contest at Red Claw Gaming.',
	imageUrl: '/beyond-the-wall-case-study.jpg',
	alt: 'Beyond the Wall — competition model',
	gallerySetName: 'Beyond the Wall',
};

/**
 * Clickable shell around a `Card`.
 *
 * A plain `div` with `role='button'` keeps the markup valid — wrapping the
 * card's `<article>` in a real `<button>` would nest flow content in a control.
 * `name` is the gallery set to open; `label` is the accessible name.
 */
function WorkTrigger({
	name,
	label,
	onOpen,
	children,
}: {
	name: string;
	label: string;
	onOpen: (name: string) => void;
	children: ReactNode;
}) {
	const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			onOpen(name);
		}
	};

	return (
		<div
			role='button'
			tabIndex={0}
			className={styles.workCard}
			aria-label={label}
			onClick={() => onOpen(name)}
			onKeyDown={handleKeyDown}
		>
			{children}
		</div>
	);
}

export interface SelectedWorkProps {
	/** Band content from Sanity; any missing field falls back to the designed default. */
	content?: Partial<SelectedWorkContent> | null;
	/** Resolved gallery pieces, matched by name when a card is opened. */
	galleryItems?: GalleryItemContent[];
}

/**
 * Landing band 2 — three recent pieces plus a full-width feature.
 *
 * Each card opens the matching gallery set in the shared `Modal` lightbox
 * rather than navigating away, so the band stays a self-contained sampler.
 * Copy and cards come from Sanity; each field falls back to the shipped default.
 */
export function SelectedWork({content, galleryItems = []}: SelectedWorkProps) {
	const cards = content?.cards?.length ? content.cards : DEFAULT_CARDS;
	const featured = content?.featuredPiece ?? DEFAULT_FEATURED;

	const [modalSet, setModalSet] = useState<ImageSet | null>(null);
	const [imageIndex, setImageIndex] = useState(0);
	// Portals need a live DOM node, so the dialog waits for the client mount.
	const [mounted, setMounted] = useState(false);

	const openSet = useCallback(
		(name: string) => {
			const set = galleryItems.find(s => s.name === name);
			if (!set) return;
			setModalSet(set);
			setImageIndex(0);
		},
		[galleryItems],
	);

	const closeModal = useCallback(() => setModalSet(null), []);

	const goToPrevImage = useCallback(() => {
		if (!modalSet) return;
		const len = modalSet.images.length;
		setImageIndex(i => (i - 1 + len) % len);
	}, [modalSet]);

	const goToNextImage = useCallback(() => {
		if (!modalSet) return;
		const len = modalSet.images.length;
		setImageIndex(i => (i + 1) % len);
	}, [modalSet]);

	useEffect(() => setMounted(true), []);

	// ← / → walk the open set's photos. Closing is the Modal's concern.
	useEffect(() => {
		if (!modalSet) return;
		const onKey = (e: globalThis.KeyboardEvent) => {
			if (e.key === 'ArrowLeft') goToPrevImage();
			if (e.key === 'ArrowRight') goToNextImage();
		};
		document.addEventListener('keydown', onKey);
		return () => document.removeEventListener('keydown', onKey);
	}, [modalSet, goToPrevImage, goToNextImage]);

	return (
		<section className={styles.work} aria-labelledby='selected-work'>
			<SectionHead
				id='selected-work'
				eyebrow={content?.eyebrow ?? 'Selected Work'}
				title={content?.headline ?? 'Recently off the desk'}
				copy={
					content?.intro ??
					'A few pieces straight from the gallery — competition entries and display models, each photographed from every angle.'
				}
			/>

			<div className={styles.workGrid}>
				{cards.map(card => (
					<WorkTrigger
						key={card.gallerySetName}
						name={card.gallerySetName}
						label={`View ${card.title}`}
						onOpen={openSet}
					>
						<Card
							variant='media'
							ratio='square'
							insetMedia
							title={card.title}
							meta={card.meta}
							media={{src: card.imageUrl, alt: card.alt}}
						/>
					</WorkTrigger>
				))}
			</div>

			{/* split — italic headline and copy; the whole card opens the set */}
			<WorkTrigger
				name={featured.gallerySetName}
				label={`View ${featured.title}`}
				onOpen={openSet}
			>
				<Card
					variant='split'
					ratio='landscape'
					title={featured.title}
					description={featured.description}
					media={{
						src: featured.imageUrl,
						alt: featured.alt,
					}}
				/>
			</WorkTrigger>

			{/* Portal to <body> so the dialog escapes the section's stacking
			    context and paints above the fixed header. */}
			{mounted &&
				modalSet &&
				createPortal(
					<Modal
						isOpen
						onClose={closeModal}
						aria-label={modalSet.name}
						footer={<p className={styles.modalCaption}>{modalSet.name}</p>}
						thumbnails={
							modalSet.images.length > 1
								? {
										images: modalSet.images,
										activeIndex: imageIndex,
										onSelect: setImageIndex,
										label: `${modalSet.name} images`,
									}
								: undefined
						}
					>
						{modalSet.images.length > 1 && (
							<button
								type='button'
								className={`${styles.navBtn} ${styles.navBtnPrev}`}
								onClick={goToPrevImage}
								aria-label='Previous photo'
							>
								<ChevronLeft size='1.15rem' />
							</button>
						)}
						<div className={styles.modalImageWrapper}>
							<Image
								src={modalSet.images[imageIndex]}
								alt={`${modalSet.name} — photo ${imageIndex + 1}`}
								fill
								sizes='(max-width: 768px) 90vw, 80vw'
								className={styles.modalImage}
								priority
							/>
						</div>
						{modalSet.images.length > 1 && (
							<button
								type='button'
								className={`${styles.navBtn} ${styles.navBtnNext}`}
								onClick={goToNextImage}
								aria-label='Next photo'
							>
								<ChevronRight size='1.15rem' />
							</button>
						)}
					</Modal>,
					document.body,
				)}
		</section>
	);
}
