'use client';

import {useState, useEffect, useCallback, useMemo} from 'react';
import {BackToTop, GalleryLightbox, PhotoGallery} from '@/components/ui';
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
	// The pieces currently shown in the grid — reported by PhotoGallery so the
	// lightbox's set-navigation steps through the filtered view, not all pieces.
	const [visibleSets, setVisibleSets] = useState<ImageSet[]>(items);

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
	const closeModal = useCallback(() => setModalSet(null), []);

	const openSet = useCallback(
		(set: ImageSet) => {
			setModalSet(set);
			setImageIndex(0);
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
	}, [modalSet]);

	const goToNextImage = useCallback(() => {
		if (!modalSet) return;
		setImageIndex(i => (i + 1) % modalSet.images.length);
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
	// lightbox's concern, so the page only keeps the shortcuts it owns.
	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (!modalSet) return;
			if (e.key === 'ArrowLeft') goToPrevImage();
			if (e.key === 'ArrowRight') goToNextImage();
		};
		document.addEventListener('keydown', onKey);
		return () => document.removeEventListener('keydown', onKey);
	}, [modalSet, goToPrevImage, goToNextImage]);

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

			{/* ── Lightbox — click the photo to zoom it in place ── */}
			{modalSet && (
				<GalleryLightbox
					isOpen
					onClose={closeModal}
					images={modalSet.images.map((src, i) => ({
						src,
						alt: `${modalSet.name} — photo ${i + 1}`,
					}))}
					imageIndex={imageIndex}
					onPrevImage={goToPrevImage}
					onNextImage={goToNextImage}
					index={String(Math.max(modalSetPos, 0) + 1).padStart(2, '0')}
					tag={categories.find(c => c.key === modalSet.categories[0])?.label ?? ''}
					title={modalSet.name}
					price={
						getPrice(modalSet) !== undefined ? `$${getPrice(modalSet)}` : undefined
					}
					sold={modalSet.sold}
					setPosition={Math.max(modalSetPos, 0) + 1}
					setCount={visibleSets.length}
					onPrevSet={goToPrevSet}
					onNextSet={goToNextSet}
				/>
			)}
		</div>
	);
}

