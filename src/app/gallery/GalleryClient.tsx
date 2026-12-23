'use client';

import {useState, useEffect, useCallback, useMemo} from 'react';
import {
	BackToTop,
	ButtonLink,
	ContentBox,
	Footer,
	GalleryLightbox,
	Hero,
	NavBar,
	PhotoGallery,
} from '@/components/ui';
import type {CtaContent, GalleryCategoryContent, GalleryItemContent} from '@/lib/sanity/types';
import {NAV_ITEMS} from '@/lib/site';
import styles from './page.module.css';

/** One gallery piece, resolved from Sanity. */
type ImageSet = GalleryItemContent;

/** Copy and artwork used wherever the `gallery` singleton leaves a field empty. */
const HERO_FALLBACK = {
	background: '/gamecon-images/dark-souls/Malenia/AMCP3425.jpg',
	eyebrow: 'Gallery',
	title: 'Finished',
	titleAccent: 'Models',
	copy: 'Competition entries, display pieces, and collector objects off the desk. Select any piece to inspect full angles, status, and pricing.',
};

const CTA_FALLBACK = {
	eyebrow: 'Custom Work',
	title: 'Want a similar piece painted?',
	copy: 'Most gallery works are one-of-one display pieces, but commissions are open for single heroes, display figures, and custom objects.',
	primary: {label: 'Explore Commissions', href: '/commissions'},
	secondary: {label: 'Read Build Notes', href: '/archive'},
};

export interface GalleryClientProps {
	/** Every piece to show, unfiltered. */
	items: GalleryItemContent[];
	/** Filter chips plus their default prices. */
	categories: GalleryCategoryContent[];
	/** Search field placeholder from the `gallery` singleton. */
	searchPlaceholder?: string;
	/** Hero artwork URL, or `null` when none is uploaded. */
	heroBackgroundUrl?: string | null;
	heroEyebrow?: string | null;
	heroTitle?: string | null;
	heroTitleAccent?: string | null;
	heroCopy?: string | null;
	/** Total pieces in the collection — the count readout tail. */
	collectionCount?: number | null;
	ctaEyebrow?: string | null;
	ctaTitle?: string | null;
	ctaCopy?: string | null;
	ctaPrimary?: CtaContent | null;
	ctaSecondary?: CtaContent | null;
}

/**
 * The interactive gallery — hero, grid, filter toolbar, lightbox and prefetching.
 *
 * Split out of the page so the page can stay a Server Component that fetches the
 * gallery documents from Sanity and passes the resolved pieces and page copy
 * down. The grid, toolbar and paging live in `PhotoGallery`; this file owns the
 * lightbox, the image prefetching and the page chrome (the shared `NavBar`,
 * `Hero`, closing `ContentBox` and `Footer`).
 */
export function GalleryClient({
	items,
	categories,
	searchPlaceholder,
	heroBackgroundUrl,
	heroEyebrow,
	heroTitle,
	heroTitleAccent,
	heroCopy,
	collectionCount,
	ctaEyebrow,
	ctaTitle,
	ctaCopy,
	ctaPrimary,
	ctaSecondary,
}: GalleryClientProps) {
	// ── Modal state ───────────────────────────────────────────────────────────
	const [modalSet, setModalSet] = useState<ImageSet | null>(null);
	const [imageIndex, setImageIndex] = useState<number>(0);
	// The pieces currently shown in the grid — reported by PhotoGallery so the
	// lightbox's set-navigation steps through the paged view, not all pieces.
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

	// Position of the open set inside the current visible (paged) list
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

	// Navigate between sets (loops) within the visible view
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
	const primary = ctaPrimary ?? CTA_FALLBACK.primary;
	const secondary = ctaSecondary ?? CTA_FALLBACK.secondary;

	return (
		<div className={styles.page}>
			{/* Shared slim navbar — same component as the Home / Commissions pages. */}
			<NavBar items={NAV_ITEMS} />

			<main className={styles.main}>
				{/* Left editorial hero — the shared <Hero>, matching the other pages. */}
				<Hero
					background={heroBackgroundUrl ?? HERO_FALLBACK.background}
					align='left'
					titleId='gallery-title'
					eyebrow={heroEyebrow ?? HERO_FALLBACK.eyebrow}
					title={
						<>
							{heroTitle ?? HERO_FALLBACK.title}{' '}
							<span className={styles.accent}>
								{heroTitleAccent ?? HERO_FALLBACK.titleAccent}
							</span>
						</>
					}
					copy={heroCopy ?? HERO_FALLBACK.copy}
				/>

				{/* ── Gallery ── */}
				<section className={styles.gallerySection} aria-label='Gallery pieces'>
					<PhotoGallery
						items={items}
						categories={categories}
						getPrice={getPrice}
						onItemClick={openSet}
						onItemHover={item => prefetchImages(item.images.slice(1))}
						onVisibleChange={setVisibleSets}
						searchPlaceholder={searchPlaceholder ?? 'Search models…'}
						collectionTotal={collectionCount ?? items.length}
						countLabel='Featured'
						inspectLabel='Select any piece to inspect'
						loadMoreLabel='Load More Pieces'
					/>
				</section>

				{/* Closing CTA — invitation on the left, actions on the right. */}
				<section className={styles.ctaSection} aria-label='Custom work'>
					<ContentBox>
						<div className={styles.ctaGrid}>
							<div className={styles.ctaLead}>
								<span className={styles.ctaEyebrow}>
									{ctaEyebrow ?? CTA_FALLBACK.eyebrow}
								</span>
								<h2 className={styles.ctaTitle}>
									{ctaTitle ?? CTA_FALLBACK.title}
								</h2>
								<p className={styles.ctaCopy}>{ctaCopy ?? CTA_FALLBACK.copy}</p>
							</div>
							<div className={styles.ctaActions}>
								<ButtonLink href={primary.href} variant='primary' size='lg'>
									{primary.label}
								</ButtonLink>
								<ButtonLink href={secondary.href} variant='secondary' size='lg'>
									{secondary.label}
								</ButtonLink>
							</div>
						</div>
					</ContentBox>
				</section>
			</main>

			{/* Shared site footer — same component as the other pages. */}
			<Footer />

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
