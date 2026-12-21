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
import {ALL_SETS, type ImageSet} from '@/app/gallery/galleryData';
import styles from './SelectedWork.module.css';

/** The three-up band's media cards — display title + its feature artwork. */
const MEDIA_CARDS = [
	{
		title: 'Nameless Hero',
		meta: 'Competition Model',
		src: '/display-feature-image.jpg',
		alt: 'Nameless Hero — competition model shown with its Game Con Canada awards',
	},
	{
		title: '2B',
		meta: 'Display Model',
		src: '/2b-feature-image.jpg',
		alt: '2B — painted display model',
	},
	{
		title: 'Kirby',
		meta: 'Artisan Keycaps · Hand-Painted',
		src: '/kirby-feature-image.jpg',
		alt: 'Kirby — hand-painted artisan keycaps',
	},
] as const;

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

/**
 * Landing band 2 — three recent pieces plus a full-width feature.
 *
 * Each card opens the matching gallery set in the shared `Modal` lightbox
 * rather than navigating away, so the band stays a self-contained sampler.
 */
export function SelectedWork() {
	const [modalSet, setModalSet] = useState<ImageSet | null>(null);
	const [imageIndex, setImageIndex] = useState(0);
	// Portals need a live DOM node, so the dialog waits for the client mount.
	const [mounted, setMounted] = useState(false);

	const openSet = useCallback((name: string) => {
		const set = ALL_SETS.find(s => s.name === name);
		if (!set) return;
		setModalSet(set);
		setImageIndex(0);
	}, []);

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
				eyebrow='Selected Work'
				title='Recently off the desk'
				copy='A few pieces straight from the gallery — competition entries and display models, each photographed from every angle.'
			/>

			<div className={styles.workGrid}>
				{MEDIA_CARDS.map(card => (
					<WorkTrigger
						key={card.title}
						name={card.title}
						label={`View ${card.title}`}
						onOpen={openSet}
					>
						<Card
							variant='media'
							ratio='square'
							insetMedia
							title={card.title}
							meta={card.meta}
							media={{src: card.src, alt: card.alt}}
						/>
					</WorkTrigger>
				))}
			</div>

			{/* split — italic headline and copy; the whole card opens the set */}
			<WorkTrigger
				name='Beyond the Wall'
				label='View Beyond the Wall'
				onOpen={openSet}
			>
				<Card
					variant='split'
					ratio='landscape'
					title='Beyond The Wall'
					description='I combined mutiple 3d printed, casted models, and a hand sculpted base to create this piece for the 2025 spooky spectacular contest at Red Claw Gaming.'
					media={{
						src: '/beyond-the-wall-case-study.jpg',
						alt: 'Beyond the Wall — competition model',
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
