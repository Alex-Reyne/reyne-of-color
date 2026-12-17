'use client';

import {useState, useEffect, useCallback, useRef, useMemo} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
	ArrowLeft,
	ArrowRight,
	ChevronLeft,
	ChevronRight,
	CopyEmail,
	Modal,
	Tooltip,
} from '@/components/ui';
import {UNDER_CONSTRUCTION_NOTE} from '@/app/sections/NavLink';
import {CONTACT_EMAIL} from '@/lib/site';
import styles from './page.module.css';
import {
	ALL_SETS,
	CATEGORIES,
	getEffectivePrice,
	type ImageSet,
} from './galleryData';

export default function GalleryPage() {
	// ── Filter / sort state ───────────────────────────────────────────────────
	const [activeCategory, setActiveCategory] = useState<string>('all');
	const [searchQuery, setSearchQuery] = useState<string>('');
	type SortOption = 'default' | 'price-asc' | 'price-desc' | 'category';
	const [sortOption, setSortOption] = useState<SortOption>('default');
	// The category + sort panel stays collapsed so the grid leads the page; the
	// toggle reveals it on demand.
	const [filtersOpen, setFiltersOpen] = useState<boolean>(false);

	// ── Modal state ───────────────────────────────────────────────────────────
	const [modalSet, setModalSet] = useState<ImageSet | null>(null);
	const [imageIndex, setImageIndex] = useState<number>(0);
	const [isZoomed, setIsZoomed] = useState<boolean>(false);
	const [zoomPos, setZoomPos] = useState<{x: number; y: number}>({x: 0, y: 0});
	const [zoomIsDragging, setZoomIsDragging] = useState<boolean>(false);
	const zoomDragRef = useRef<{
		startMouseX: number;
		startMouseY: number;
		startPosX: number;
		startPosY: number;
	} | null>(null);
	const zoomTouchRef = useRef<{
		startX: number;
		startY: number;
		startPosX: number;
		startPosY: number;
	} | null>(null);
	// Set to true as soon as a drag gesture is detected; checked in onClick to
	// distinguish a pan from a plain click-to-close.
	const zoomHasDragged = useRef<boolean>(false);

	const touchStartX = useRef<number>(0);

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

	// ── Back-to-top visibility ────────────────────────────────────────────────
	const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

	useEffect(() => {
		const onScroll = () => setShowBackToTop(window.scrollY > 200);
		window.addEventListener('scroll', onScroll, {passive: true});
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	const scrollToTop = useCallback(() => {
		window.scrollTo({top: 0, behavior: 'smooth'});
	}, []);

	// ── Derived ───────────────────────────────────────────────────────────────
	const filteredSets = useMemo(() => {
		const query = searchQuery.trim().toLowerCase();
		const filtered = ALL_SETS.filter(s => {
			const matchesCategory =
				activeCategory === 'all' || s.category === activeCategory;
			const matchesSearch =
				query === '' || s.name.toLowerCase().includes(query);
			return matchesCategory && matchesSearch;
		});

		if (sortOption === 'price-asc') {
			return [...filtered].sort(
				(a, b) =>
					(getEffectivePrice(a) ?? Infinity) -
					(getEffectivePrice(b) ?? Infinity),
			);
		}
		if (sortOption === 'price-desc') {
			return [...filtered].sort(
				(a, b) =>
					(getEffectivePrice(b) ?? -Infinity) -
					(getEffectivePrice(a) ?? -Infinity),
			);
		}
		if (sortOption === 'category') {
			return [...filtered].sort((a, b) => a.category.localeCompare(b.category));
		}
		return filtered;
	}, [activeCategory, searchQuery, sortOption]);

	// Position of the open set inside the current filtered list
	const modalSetPos = useMemo(
		() => (modalSet ? filteredSets.indexOf(modalSet) : -1),
		[modalSet, filteredSets],
	);

	// ── Modal helpers ─────────────────────────────────────────────────────────
	const closeModal = useCallback(() => {
		setModalSet(null);
		setIsZoomed(false);
	}, []);

	const openZoom = useCallback(() => {
		setIsZoomed(true);
		setZoomPos({x: 0, y: 0});
	}, []);
	const closeZoom = useCallback(() => setIsZoomed(false), []);

	const handleZoomMouseDown = useCallback(
		(e: React.MouseEvent) => {
			e.preventDefault();
			zoomHasDragged.current = false;
			zoomDragRef.current = {
				startMouseX: e.clientX,
				startMouseY: e.clientY,
				startPosX: zoomPos.x,
				startPosY: zoomPos.y,
			};
			setZoomIsDragging(true);
		},
		[zoomPos],
	);

	const handleZoomMouseMove = useCallback((e: React.MouseEvent) => {
		if (!zoomDragRef.current) return;
		const dx = e.clientX - zoomDragRef.current.startMouseX;
		const dy = e.clientY - zoomDragRef.current.startMouseY;
		if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
			zoomHasDragged.current = true;
		}
		setZoomPos({
			x: zoomDragRef.current.startPosX + dx,
			y: zoomDragRef.current.startPosY + dy,
		});
	}, []);

	// mouseup only clears drag state; closing is handled by onClick below so the
	// click event is fully consumed by the container and never falls through.
	const handleZoomMouseUp = useCallback(() => {
		zoomDragRef.current = null;
		setZoomIsDragging(false);
	}, []);

	const handleZoomMouseLeave = useCallback(() => {
		if (zoomDragRef.current) {
			zoomDragRef.current = null;
			setZoomIsDragging(false);
		}
	}, []);

	const handleZoomTouchStart = useCallback(
		(e: React.TouchEvent) => {
			const touch = e.touches[0];
			zoomHasDragged.current = false;
			zoomTouchRef.current = {
				startX: touch.clientX,
				startY: touch.clientY,
				startPosX: zoomPos.x,
				startPosY: zoomPos.y,
			};
		},
		[zoomPos],
	);

	const handleZoomTouchMove = useCallback((e: React.TouchEvent) => {
		if (!zoomTouchRef.current) return;
		const touch = e.touches[0];
		const dx = touch.clientX - zoomTouchRef.current.startX;
		const dy = touch.clientY - zoomTouchRef.current.startY;
		if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
			zoomHasDragged.current = true;
		}
		setZoomPos({
			x: zoomTouchRef.current.startPosX + dx,
			y: zoomTouchRef.current.startPosY + dy,
		});
	}, []);

	// touchend only clears touch state; the synthesised click that follows will
	// be caught by handleZoomClick on the container.
	const handleZoomTouchEnd = useCallback(() => {
		zoomTouchRef.current = null;
	}, []);

	// Handles both mouse-click and touch-synthesised click on the zoom container.
	// If the user dragged, we reset the flag and do nothing; otherwise close zoom.
	// Because this runs inside an onClick handler the event is fully consumed by
	// the container — it never reaches the overlay or the image wrapper.
	const handleZoomClick = useCallback(() => {
		if (zoomHasDragged.current) {
			zoomHasDragged.current = false;
			return;
		}
		closeZoom();
	}, [closeZoom]);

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

	// Navigate between sets (loops)
	const goToPrevSet = useCallback(() => {
		if (filteredSets.length === 0) return;
		const prevPos =
			(modalSetPos - 1 + filteredSets.length) % filteredSets.length;
		openSet(filteredSets[prevPos]);
	}, [modalSetPos, filteredSets, openSet]);

	const goToNextSet = useCallback(() => {
		if (filteredSets.length === 0) return;
		const nextPos = (modalSetPos + 1) % filteredSets.length;
		openSet(filteredSets[nextPos]);
	}, [modalSetPos, filteredSets, openSet]);

	// ── Side-effects ──────────────────────────────────────────────────────────

	// Close modal when category changes
	useEffect(() => {
		setModalSet(null);
	}, [activeCategory]);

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
			{/* ── Header ── */}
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
					<CopyEmail
						email={CONTACT_EMAIL}
						variant='link'
						className={styles.link}
					>
						Email
					</CopyEmail>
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

			{/* ── Gallery ── */}
			<main className={styles.main}>
				{/* Search + controls — the search grows, while the filter toggle and
				    sort sit inline beside it, so narrowing the grid is one tap away. */}
				<div className={styles.controlsBar}>
					<div className={styles.searchWrapper}>
						<span className={styles.searchIcon}>⌕</span>
						<input
							type='search'
							className={styles.searchInput}
							placeholder='Search models…'
							value={searchQuery}
							onChange={e => setSearchQuery(e.target.value)}
							aria-label='Search models'
						/>
						{searchQuery && (
							<button
								className={styles.searchClear}
								onClick={() => setSearchQuery('')}
								aria-label='Clear search'
							>
								✕
							</button>
						)}
					</div>

					{/* Filter toggle — the category chips below stay collapsed until
					    asked for; the badge hints at an active category. */}
					<button
						type='button'
						className={styles.filtersToggle}
						onClick={() => setFiltersOpen(open => !open)}
						aria-expanded={filtersOpen}
						aria-controls='gallery-filters'
					>
						<span>Filters</span>
						<span
							className={`${styles.filtersChevron} ${filtersOpen ? styles.filtersChevronOpen : ''}`}
							aria-hidden='true'
						>
							▾
						</span>
					</button>

					{/* Sort — always visible, riding alongside the search. Its
					    first option doubles as the label, so no separate one. */}
					<div className={styles.sortWrapper}>
						<select
							className={styles.sortSelect}
							value={sortOption}
							onChange={e => setSortOption(e.target.value as SortOption)}
							aria-label='Sort models'
						>
							<option value='default'>SORT</option>
							<option value='price-asc'>Price ↑ Low to High</option>
							<option value='price-desc'>Price ↓ High to Low</option>
							<option value='category'>Category</option>
						</select>
					</div>
				</div>

				{/* Category chips — collapse beneath the bar until the toggle opens. */}
				<div
					id='gallery-filters'
					className={`${styles.filtersCollapse} ${filtersOpen ? styles.filtersCollapseOpen : ''}`}
				>
					<div className={styles.filtersCollapseInner}>
						<div className={styles.categoryFilters} role='tablist'>
							{CATEGORIES.map(cat => (
								<button
									key={cat.key}
									role='tab'
									aria-selected={activeCategory === cat.key}
									className={`${styles.filterBtn} ${activeCategory === cat.key ? styles.filterBtnActive : ''}`}
									onClick={() => setActiveCategory(cat.key)}
								>
									{cat.label}
								</button>
							))}
						</div>
					</div>
				</div>

				{/* No results message */}
				{filteredSets.length === 0 && (
					<p className={styles.noResults}>
						No models found for &ldquo;{searchQuery}&rdquo;
					</p>
				)}

				{/* Image grid — one card per set */}
				<div className={styles.gallery}>
					{filteredSets.map(set => (
						<button
							key={`${set.category}-${set.name}`}
							className={styles.galleryItem}
							onClick={() => openSet(set)}
							// Prefetch the rest of the set's images on hover so they
							// are already in the browser cache by the time the modal opens.
							onMouseEnter={() => prefetchImages(set.images.slice(1))}
							aria-label={`View ${set.name}`}
						>
							<Image
								src={set.images[0]}
								alt={set.name}
								fill
								loading='lazy'
								sizes='(max-width: 600px) calc(50vw - 24px), (max-width: 900px) calc(33vw - 24px), calc(25vw - 24px)'
								className={styles.galleryImage}
							/>
							{set.sold && (
								<span className={styles.soldBadge} aria-label='Sold'>
									Sold
								</span>
							)}
							<div className={styles.galleryOverlay}>
								<span className={styles.galleryTitle}>{set.name}</span>
								{getEffectivePrice(set) !== undefined && (
									<span
										className={`${styles.galleryPrice}${set.sold ? ` ${styles.galleryPriceSold}` : ''}`}
									>
										${getEffectivePrice(set)}
									</span>
								)}
							</div>
						</button>
					))}
				</div>
			</main>

			{/* ── Footer ── */}
			<footer className={styles.footer}>
				<p className={styles.copyright}>
					© {new Date().getFullYear()} Reyne of Color
				</p>
			</footer>

			{/* ── Back to top ── */}
			<button
				className={`${styles.backToTop} ${showBackToTop ? styles.backToTopVisible : ''}`}
				onClick={scrollToTop}
				aria-label='Back to top'
			>
				↑
			</button>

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
									{modalSet.sold && (
										<span className={styles.modalSoldBadge}>Sold</span>
									)}
									{getEffectivePrice(modalSet) !== undefined && (
										<span
											className={`${styles.modalPrice}${modalSet.sold ? ` ${styles.modalPriceSold}` : ''}`}
										>
											${getEffectivePrice(modalSet)}
										</span>
									)}
									{modalSet.images.length > 1 && (
										<span className={styles.imageCounter}>
											{imageIndex + 1} / {modalSet.images.length}
										</span>
									)}
								</div>

								{/* Prev set / Next set */}
								{filteredSets.length > 1 && (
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
								)}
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
							onClick={openZoom}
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

					{/* ── Zoomed pan overlay ── */}
					{isZoomed && (
						<>
							<div className={styles.zoomOverlay} />
							<div
								className={styles.zoomContainer}
								style={{cursor: zoomIsDragging ? 'grabbing' : 'grab'}}
								onMouseDown={handleZoomMouseDown}
								onMouseMove={handleZoomMouseMove}
								onMouseUp={handleZoomMouseUp}
								onMouseLeave={handleZoomMouseLeave}
								onTouchStart={handleZoomTouchStart}
								onTouchMove={handleZoomTouchMove}
								onTouchEnd={handleZoomTouchEnd}
								onClick={handleZoomClick}
							>
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img
									src={modalSet.images[imageIndex]}
									alt={`${modalSet.name} — photo ${imageIndex + 1} (zoomed)`}
									className={styles.zoomImage}
									style={{
										transform: `translate(${zoomPos.x}px, ${zoomPos.y}px) scale(2)`,
									}}
									draggable={false}
								/>
								<button
									className={styles.zoomCloseBtn}
									onClick={e => {
										e.stopPropagation();
										closeZoom();
									}}
									onMouseDown={e => e.stopPropagation()}
									onMouseUp={e => e.stopPropagation()}
									aria-label='Close zoom'
								>
									✕
								</button>
							</div>
						</>
					)}
				</>
			)}
		</div>
	);
}
