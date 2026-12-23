'use client';

import {useCallback, useEffect, useMemo, useState} from 'react';
import {Button} from '../Button';
import {FilterChips} from '../FilterChips';
import {GalleryCard} from '../GalleryCard';
import type {GalleryItem} from '../GalleryCard';
import {SearchInput} from '../SearchInput';
import {
	StyledCountBar,
	StyledCountText,
	StyledEmpty,
	StyledEmptyCopy,
	StyledEmptyReset,
	StyledEmptyTitle,
	StyledGrid,
	StyledInspectHint,
	StyledLoadMore,
	StyledPhotoGallery,
	StyledProgressFill,
	StyledProgressLabel,
	StyledProgressTrack,
	StyledSearchWrapper,
	StyledSortSelect,
	StyledSortWrapper,
	StyledToolbar,
	StyledToolbarControls,
	StyledToolbarFilters,
} from './PhotoGallery.styles';

/**
 * A filter option — a stable key, the chip label, and an optional default price
 * for the pieces it groups.
 */
export interface GalleryCategory {
	key: string;
	label: string;
	/** Default price for pieces in this category (in CAD). */
	price?: number;
}

/** How the grid is ordered. */
export type PhotoGallerySort = 'featured' | 'available-first' | 'name-asc';

export interface PhotoGalleryProps {
	/** Every piece to show, unfiltered. */
	items: readonly GalleryItem[];
	/** Filter options; include an `all` entry to reset. */
	categories: readonly GalleryCategory[];
	/** Resolves the price shown on each card (in CAD). */
	getPrice?: (item: GalleryItem) => number | undefined;
	/** Fired when a tile is pressed — the page opens its lightbox. */
	onItemClick: (item: GalleryItem) => void;
	/** Fired when a tile is hovered — the page can prefetch the set. */
	onItemHover?: (item: GalleryItem) => void;
	/**
	 * Reports the currently *shown* (filtered, sorted, paged) items whenever they
	 * change, so a page can drive lightbox set-navigation from the current view.
	 * Pass a stable reference (a state setter) to avoid redundant calls.
	 */
	onVisibleChange?: (items: GalleryItem[]) => void;
	/** Placeholder for the search field. */
	searchPlaceholder?: string;
	/** Pieces shown before the first "Load more" press. Defaults to 9. */
	pageSize?: number;
	/** Pieces revealed per "Load more" press. Defaults to 6. */
	loadMoreStep?: number;
	/** Total pieces in the collection — appends the "· N in collection" tail. */
	collectionTotal?: number;
	/** Word after the matched count in the readout — e.g. "featured". */
	countLabel?: string;
	/** Right-hand hint in the count bar. */
	inspectLabel?: string;
	/** Trigger label on the load-more button. */
	loadMoreLabel?: string;
	/** Empty-state copy. */
	emptyTitle?: string;
	emptyCopy?: string;
	emptyResetLabel?: string;
	/** Forwarded to the root for placement only — never a skin. */
	className?: string;
}

/**
 * Iron & Ichor photo gallery.
 *
 * A self-contained, filterable grid: a single-row editorial toolbar (filter tabs
 * on the left, search and sort on the right), a live count readout, and a
 * responsive grid of editorial `GalleryCard`s that reveals more pieces as the
 * visitor pages through. It owns the filtering, sorting and paging state, so a
 * page only supplies the data and handles what happens when a tile is pressed.
 *
 * `onVisibleChange` reports the *shown* (paged) items, so a page's lightbox can
 * step its set-navigation through exactly what the grid is showing.
 */
export function PhotoGallery({
	items,
	categories,
	getPrice,
	onItemClick,
	onItemHover,
	onVisibleChange,
	searchPlaceholder = 'Search…',
	pageSize = 9,
	loadMoreStep = 6,
	collectionTotal,
	countLabel = 'Featured',
	inspectLabel = 'Select any piece to inspect',
	loadMoreLabel = 'Load More Pieces',
	emptyTitle = 'No matching pieces',
	emptyCopy = 'Try clearing your search or switching back to all categories.',
	emptyResetLabel = 'Show All Pieces',
	className,
}: PhotoGalleryProps) {
	const defaultCategory = categories[0]?.key ?? 'all';
	const [searchQuery, setSearchQuery] = useState('');
	const [activeCategory, setActiveCategory] = useState(defaultCategory);
	const [sortOption, setSortOption] = useState<PhotoGallerySort>('featured');
	const [visibleLimit, setVisibleLimit] = useState(pageSize);

	const priceOf = useCallback(
		(item: GalleryItem) => getPrice?.(item),
		[getPrice],
	);

	// Filter → sort. Featured keeps the data layer's own order (featured first).
	const matched = useMemo(() => {
		const query = searchQuery.trim().toLowerCase();
		const filtered = items.filter(item => {
			const matchesCategory =
				activeCategory === 'all' || item.categories.includes(activeCategory);
			const matchesSearch =
				query === '' || item.name.toLowerCase().includes(query);
			return matchesCategory && matchesSearch;
		});

		if (sortOption === 'available-first') {
			return [...filtered].sort(
				(a, b) => Number(Boolean(a.sold)) - Number(Boolean(b.sold)),
			);
		}
		if (sortOption === 'name-asc') {
			return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
		}
		return filtered;
	}, [items, searchQuery, activeCategory, sortOption]);

	// Only the first page is shown until the visitor asks for more.
	const paged = useMemo(
		() => matched.slice(0, visibleLimit),
		[matched, visibleLimit],
	);
	const hasMore = paged.length < matched.length;

	// Report the shown set so the page can drive lightbox set-navigation.
	useEffect(() => {
		onVisibleChange?.(paged);
	}, [paged, onVisibleChange]);

	// Any filter change starts the grid over at the first page.
	const handleSearch = useCallback(
		(value: string) => {
			setSearchQuery(value);
			setVisibleLimit(pageSize);
		},
		[pageSize],
	);

	const handleCategory = useCallback(
		(key: string) => {
			setActiveCategory(key);
			setVisibleLimit(pageSize);
		},
		[pageSize],
	);

	const handleSort = useCallback(
		(value: PhotoGallerySort) => {
			setSortOption(value);
			setVisibleLimit(pageSize);
		},
		[pageSize],
	);

	const resetFilters = useCallback(() => {
		setSearchQuery('');
		setSortOption('featured');
		setActiveCategory(defaultCategory);
		setVisibleLimit(pageSize);
	}, [defaultCategory, pageSize]);

	const isFiltered =
		activeCategory !== defaultCategory || searchQuery.trim() !== '';
	const countText = `Showing ${paged.length} of ${matched.length} ${countLabel}${
		!isFiltered && collectionTotal !== undefined
			? ` · ${collectionTotal} in collection`
			: ''
	}`;

	return (
		<StyledPhotoGallery className={className}>
			{/* Single-row editorial toolbar — tabs left, search + sort right. */}
			<StyledToolbar>
				<StyledToolbarFilters>
					<FilterChips
						items={categories}
						activeKey={activeCategory}
						onChange={handleCategory}
						aria-label='Filter gallery by category'
					/>
				</StyledToolbarFilters>

				<StyledToolbarControls>
					<StyledSearchWrapper>
						<SearchInput
							value={searchQuery}
							onChange={handleSearch}
							placeholder={searchPlaceholder}
							aria-label='Search models'
						/>
					</StyledSearchWrapper>

					<StyledSortWrapper>
						<StyledSortSelect
							value={sortOption}
							onChange={e => handleSort(e.target.value as PhotoGallerySort)}
							aria-label='Sort gallery'
						>
							<option value='featured'>Sort: Featured</option>
							<option value='available-first'>Sort: Available First</option>
							<option value='name-asc'>Sort: Name A–Z</option>
						</StyledSortSelect>
					</StyledSortWrapper>
				</StyledToolbarControls>
			</StyledToolbar>

			{/* Live count readout. */}
			<StyledCountBar>
				<StyledCountText>{countText}</StyledCountText>
				<StyledInspectHint>{inspectLabel}</StyledInspectHint>
			</StyledCountBar>

			{matched.length === 0 ? (
				<StyledEmpty>
					<StyledEmptyTitle>{emptyTitle}</StyledEmptyTitle>
					<StyledEmptyCopy>{emptyCopy}</StyledEmptyCopy>
					<StyledEmptyReset type='button' onClick={resetFilters}>
						{emptyResetLabel}
					</StyledEmptyReset>
				</StyledEmpty>
			) : (
				<StyledGrid>
					{paged.map(item => (
						<GalleryCard
							key={item.id}
							item={item}
							price={priceOf(item)}
							variant='editorial'
							onClick={onItemClick}
							onMouseEnter={onItemHover}
						/>
					))}
				</StyledGrid>
			)}

			{hasMore ? (
				<StyledLoadMore>
					<StyledProgressLabel>
						{`Showing ${paged.length} of ${matched.length} pieces`}
					</StyledProgressLabel>
					<StyledProgressTrack>
						<StyledProgressFill
							$percent={Math.round((paged.length / matched.length) * 100)}
						/>
					</StyledProgressTrack>
					<Button
						type='button'
						variant='secondary'
						size='lg'
						onClick={() => setVisibleLimit(limit => limit + loadMoreStep)}
					>
						{loadMoreLabel}
						<span aria-hidden='true'>▾</span>
					</Button>
				</StyledLoadMore>
			) : null}
		</StyledPhotoGallery>
	);
}
