'use client';

import {useCallback, useEffect, useMemo, useState} from 'react';
import type {KeyboardEvent, ReactNode} from 'react';
import {ButtonLink, Card, GalleryLightbox, SectionHead} from '@/components/ui';
import type {
	FeaturedPieceContent,
	GalleryCategoryContent,
	GalleryItemContent,
	SelectedWorkContent,
	ShowcaseCardContent,
} from '@/lib/sanity/types';
import styles from './SelectedWork.module.css';

/** One gallery piece opened in the band's lightbox, resolved from Sanity. */
type ImageSet = GalleryItemContent;

/**
 * Shipped showcase cards — the fallback used when Sanity supplies none, or a
 * card's slot has no uploaded image.
 */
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

/**
 * Shipped featured piece — the fallback used when Sanity supplies none, or the
 * piece has no uploaded image.
 */
const DEFAULT_FEATURED: FeaturedPieceContent = {
	title: 'Beyond The Wall',
	meta: 'Featured Build · Archive',
	description:
		'I combined multiple 3D-printed and cast models with a hand-sculpted base to build this piece for the 2025 Spooky Spectacular contest at Red Claw Gaming.',
	imageUrl: '/beyond-the-wall-case-study.jpg',
	alt: 'Beyond the Wall — competition model',
	gallerySetName: 'Beyond the Wall',
	actionLabel: 'Read Build Notes',
	actionHref: '/archive',
};

/** The link beside the band heading — through to the full gallery. */
const DEFAULT_HEAD_CTA = {label: 'Open Gallery', href: '/gallery'};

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
	/** Gallery categories, so the lightbox can label a set's tag and price. */
	galleryCategories?: GalleryCategoryContent[];
}

/**
 * Landing band 2 — three recent pieces plus a full-width feature.
 *
 * Each card opens the matching gallery set in the shared `GalleryLightbox`
 * rather than navigating away, so the band stays a self-contained sampler. The
 * lightbox's set navigation steps through the pieces this band shows. Copy and
 * cards come from Sanity; each field falls back to the shipped default.
 */
export function SelectedWork({
	content,
	galleryItems = [],
	galleryCategories = [],
}: SelectedWorkProps) {
	// Uploaded artwork wins; a slot with no upload (or no card at all) falls back
	// to the shipped default image, so the band never renders an empty frame.
	const cards = useMemo(() => {
		const source = content?.cards?.length ? content.cards : DEFAULT_CARDS;
		return source.map((card, i) => ({
			...card,
			imageUrl: card.imageUrl || DEFAULT_CARDS[i % DEFAULT_CARDS.length].imageUrl,
		}));
	}, [content?.cards]);

	const featured = useMemo(() => {
		const source = content?.featuredPiece ?? DEFAULT_FEATURED;
		return {...source, imageUrl: source.imageUrl || DEFAULT_FEATURED.imageUrl};
	}, [content?.featuredPiece]);

	const ctaLabel = content?.ctaLabel ?? DEFAULT_HEAD_CTA.label;
	const ctaHref = content?.ctaHref || DEFAULT_HEAD_CTA.href;

	const [modalSet, setModalSet] = useState<ImageSet | null>(null);
	const [imageIndex, setImageIndex] = useState(0);

	// The band's own sets, in card order then the feature — deduped and resolved
	// against the gallery, so set navigation steps through what this band shows.
	const bandSets = useMemo(() => {
		const names = [...cards.map(c => c.gallerySetName), featured.gallerySetName];
		const seen = new Set<string>();
		return names
			.map(name => {
				if (seen.has(name)) return undefined;
				seen.add(name);
				return galleryItems.find(s => s.name === name);
			})
			.filter((set): set is ImageSet => Boolean(set));
	}, [cards, featured, galleryItems]);

	// Position of the open set inside the band's list
	const modalSetPos = useMemo(
		() => (modalSet ? bandSets.indexOf(modalSet) : -1),
		[modalSet, bandSets],
	);

	// Resolve a piece's price: explicit override, else the highest category default.
	const getPrice = useCallback(
		(set: ImageSet) => {
			if (set.price !== undefined) return set.price;
			const defaults = set.categories
				.map(key => galleryCategories.find(c => c.key === key)?.price)
				.filter((price): price is number => price !== undefined);
			return defaults.length ? Math.max(...defaults) : undefined;
		},
		[galleryCategories],
	);

	const openSet = useCallback(
		(name: string) => {
			const set = bandSets.find(s => s.name === name);
			if (!set) return;
			setModalSet(set);
			setImageIndex(0);
		},
		[bandSets],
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

	const goToPrevSet = useCallback(() => {
		if (bandSets.length === 0) return;
		const prevPos = (modalSetPos - 1 + bandSets.length) % bandSets.length;
		openSet(bandSets[prevPos].name);
	}, [modalSetPos, bandSets, openSet]);

	const goToNextSet = useCallback(() => {
		if (bandSets.length === 0) return;
		const nextPos = (modalSetPos + 1) % bandSets.length;
		openSet(bandSets[nextPos].name);
	}, [modalSetPos, bandSets, openSet]);

	// ← / → walk the open set's photos. Closing is the lightbox's concern.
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
			<div className={styles.headRow}>
				<SectionHead
					id='selected-work'
					eyebrow={content?.eyebrow ?? 'Selected Work'}
					title={content?.headline ?? 'Recently off the desk'}
					copy={
						content?.intro ??
						'A few pieces straight from the gallery — competition entries and display models, each photographed from every angle.'
					}
				/>
				<ButtonLink href={ctaHref} variant='secondary' size='sm'>
					{ctaLabel}
					<span aria-hidden='true'>→</span>
				</ButtonLink>
			</div>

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
							rule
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
					eyebrow={featured.meta}
					description={featured.description}
					action={
						featured.actionLabel
							? {
									label: featured.actionLabel,
									href: featured.actionHref ?? '/archive',
									arrow: true,
								}
							: undefined
					}
					media={{
						src: featured.imageUrl,
						alt: featured.alt,
					}}
				/>
			</WorkTrigger>

			{/* Gallery viewer — the lightbox portals itself to <body>, so it
			    escapes the section's stacking context and paints above the
			    fixed header. Click a photo to zoom it in place. */}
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
					tag={galleryCategories.find(c => c.key === modalSet.categories[0])?.label ?? ''}
					title={modalSet.name}
					price={getPrice(modalSet) !== undefined ? `$${getPrice(modalSet)}` : undefined}
					sold={modalSet.sold}
					setPosition={Math.max(modalSetPos, 0) + 1}
					setCount={bandSets.length}
					onPrevSet={goToPrevSet}
					onNextSet={goToNextSet}
				/>
			)}
		</section>
	);
}
