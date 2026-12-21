'use client';

import {useState, useEffect, useCallback, useMemo, useRef} from 'react';
import Image from 'next/image';
import {
	ArrowLeft,
	ArrowRight,
	BackToTop,
	Badge,
	ChevronLeft,
	ChevronRight,
	ImageViewer,
	Modal,
	PhotoGallery,
} from '@/components/ui';
import type {GalleryCategoryContent, GalleryItemContent} from '@/lib/sanity/types';
import {GalleryFooter} from './GalleryFooter';
import {GalleryHeader} from './GalleryHeader';
import styles from './page.module.css';

/** One gallery piece, resolved from Sanity. */
type ImageSet = GalleryItemContent;

export interface GalleryClientProps {
	/** Every piece to show, unfiltered. */
	items: GalleryItemContent[];
	/** Filter chips plus their default prices. */
	categories: GalleryCategoryContent[];
	/** Search field placeholder from the `gallery` singleton. */
	searchPlaceholder?: string;
}

/**
 * The interactive gallery — grid, filter chips, lightbox and prefetching.
 *
 * Split out of the page so the page can stay a Server Component that fetches
 * the gallery documents from Sanity and passes the resolved pieces down. All the
 * modal, keyboard, swipe and prefetch behaviour is unchanged from the shipped
 * page; the inputs (`items`, `categories`, `searchPlaceholder`) arrive as props.
 */
export function GalleryClient({items, categories, searchPlaceholder}: GalleryClientProps) {
	// ── Modal state ───────────────────────────────────────────────────────────
	const [modalSet, setModalSet] = useState<ImageSet | null>(null);
	const [imageIndex, setImageIndex] = useState<number>(0);
	const [isZoomed, setIsZoomed] = useState<boolean>(false);
	// The pieces currently shown in the grid — reported by PhotoGallery so the
	// lightbox's set-navigation steps through the filtered view, not all pieces.
	const [visibleSets, setVisibleSets] = useState<ImageSet[]>(items);

	const touchStartX = useRef<number>(0);

	// Resolve a piece's price: explicit override, else the highest category default.
	const getPrice = useCallback(
		(set: ImageSet) => {
			if (set.price !== undefined) return set.price;
			const defaults = set.categories
				.map(key => categories.find(c => c.key === key)?.price)
				.filter((price): price is number => price !== undefined);
			return defaults.length ? Math.max(...defaults) : undefined;
		},
		[categories],
	);

	// ── Image prefetching ─────────────────────────────────────────────────────
	/**
	 * Kick off browser-level preloading for the given image paths.
	 * Uses the native Image constructor so the browser fetches + caches each
	 * file before it is needed in the modal or as the next slide.
	 */
	const prefetchImages = useCallback((paths: string[]) => {
		if (typeof window === 'undefined') return;
		paths.forEach(src => {
			const img = new window.Image();
			img.src = src;
		});
	}, []);

	// Position of the open set inside the current filtered list
	const modalSetPos = useMemo(
		() => (modalSet ? visibleSets.indexOf(modalSet) : -1),
		[modalSet, visibleSets],
	);

	// ── Modal helpers ─────────────────────────────────────────────────────────
	const closeModal = useCallback(() => {
		setModalSet(null);
		setIsZoomed(false);
	}, []);

	const openSet = useCallback(
		(set: ImageSet) => {
			setModalSet(set);
			setImageIndex(0);
			setIsZoomed(false);
			// Immediately start loading every image in the set so they are ready
			// by the time the visitor clicks through the slides.
			prefetchImages(set.images);
		},
		[prefetchImages],
	);

	// Navigate images within the current set
	const goToPrevImage = useCallback(() => {
		if (!modalSet) return;
		const len = modalSet.images.length;
		setImageIndex(i => (i - 1 + len) % len);
		setIsZoomed(false);
	}, [modalSet]);

	const goToNextImage = useCallback(() => {
		if (!modalSet) return;
		setImageIndex(i => (i + 1) % modalSet.images.length);
		setIsZoomed(false);
	}, [modalSet]);

	// Navigate between sets (loops) within the filtered view
	const goToPrevSet = useCallback(() => {
		if (visibleSets.length === 0) return;
		const prevPos = (modalSetPos - 1 + visibleSets.length) % visibleSets.length;
		openSet(visibleSets[prevPos]);
	}, [modalSetPos, visibleSets, openSet]);

	const goToNextSet = useCallback(() => {
		if (visibleSets.length === 0) return;
		const nextPos = (modalSetPos + 1) % visibleSets.length;
		openSet(visibleSets[nextPos]);
	}, [modalSetPos, visibleSets, openSet]);

	// ── Side-effects ──────────────────────────────────────────────────────────

	// Keyboard: ← / → move between photos. Closing (Escape, scrim, ✕) is the
	// Modal's concern, so the page only keeps the shortcuts it owns.
	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (!modalSet || isZoomed) return;
			if (e.key === 'ArrowLeft') goToPrevImage();
			if (e.key === 'ArrowRight') goToNextImage();
		};
		document.addEventListener('keydown', onKey);
		return () => document.removeEventListener('keydown', onKey);
	}, [modalSet, isZoomed, goToPrevImage, goToNextImage]);

	// Touch / swipe handlers (left = next image, right = prev image)
	const handleTouchStart = useCallback((e: React.TouchEvent) => {
		touchStartX.current = e.touches[0].clientX;
	}, []);

	const handleTouchEnd = useCallback(
		(e: React.TouchEvent) => {
			const diff = touchStartX.current - e.changedTouches[0].clientX;
			if (Math.abs(diff) > 50) {
				diff > 0 ? goToNextImage() : goToPrevImage();
			}
		},
		[goToNextImage, goToPrevImage],
	);

	// ── Render ────────────────────────────────────────────────────────────────
	return (
		<div className={styles.page}>
			<GalleryHeader />

			{/* ── Gallery ── */}
			<main className={styles.main}>
				<PhotoGallery
					items={items}
					categories={categories}
					getPrice={getPrice}
					onItemClick={openSet}
					onItemHover={item => prefetchImages(item.images.slice(1))}
					onVisibleChange={setVisibleSets}
					searchPlaceholder={searchPlaceholder ?? 'Search models…'}
				/>
			</main>

			<GalleryFooter />

			<BackToTop />

			{/* ── Modal ── */}
			{modalSet && (
				<>
					{/* Iron & Ichor dialog shell — scrim, centred panel, close button */}
					<Modal
						isOpen={!!modalSet}
						onClose={closeModal}
						aria-label={modalSet?.name}
						// Caption + set navigation sit under the panel, not on it.
						footer={
							<>
								{/* Set title + photo counter + price + sold */}
								<div className={styles.modalMeta}>
									<p className={styles.modalTitle}>{modalSet.name}</p>
									{modalSet.sold ? <Badge variant='sold'>Sold</Badge> : null}
									{getPrice(modalSet) !== undefined ? (
										<Badge variant='price' struck={modalSet.sold}>
											${getPrice(modalSet)}
										</Badge>
									) : null}
									{modalSet.images.length > 1 ? (
										<span className={styles.imageCounter}>
											{imageIndex + 1} / {modalSet.images.length}
										</span>
									) : null}
								</div>

								{/* Prev set / Next set */}
								{visibleSets.length > 1 ? (
									<div className={styles.setNavigation}>
										<button
											className={styles.setNavBtn}
											onClick={goToPrevSet}
											aria-label='Previous set'
										>
											<ArrowLeft size='0.9rem' />
											Prev
										</button>
										<button
											className={styles.setNavBtn}
											onClick={goToNextSet}
											aria-label='Next set'
										>
											Next
											<ArrowRight size='0.9rem' />
										</button>
									</div>
								) : null}
							</>
						}
					>
						{/* Image viewer — click to zoom, swipe to change photo. The
						    arrows overlay it, so they live on the panel, not in it. */}
						<button
							className={`${styles.navBtn} ${styles.navBtnPrev}`}
							onClick={goToPrevImage}
							aria-label='Previous photo'
						>
							<ChevronLeft size='1.15rem' />
						</button>
						<div
							className={styles.modalImageWrapper}
							key={`${modalSet.name}-${imageIndex}`}
							onClick={() => setIsZoomed(true)}
							onTouchStart={handleTouchStart}
							onTouchEnd={handleTouchEnd}
						>
							<Image
								src={modalSet.images[imageIndex]}
								alt={`${modalSet.name} — photo ${imageIndex + 1}`}
								fill
								sizes='(max-width: 768px) 90vw, 80vw'
								className={styles.modalImage}
								priority
							/>
						</div>
						<button
							className={`${styles.navBtn} ${styles.navBtnNext}`}
							onClick={goToNextImage}
							aria-label='Next photo'
						>
							<ChevronRight size='1.15rem' />
						</button>
					</Modal>

					{/* Zoomed pan overlay — a sibling of the dialog so its fixed
					    surface sits above the dialog's own scrim. */}
					<ImageViewer
						isOpen={isZoomed}
						src={modalSet.images[imageIndex]}
						alt={`${modalSet.name} — photo ${imageIndex + 1} (zoomed)`}
						onClose={() => setIsZoomed(false)}
					/>
				</>
			)}
		</div>
	);
}

