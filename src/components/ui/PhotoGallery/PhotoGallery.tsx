'use client';

import {useCallback, useEffect, useId, useMemo, useState} from 'react';
import {FilterChips} from '../FilterChips';
import {GalleryCard} from '../GalleryCard';
import type {GalleryItem} from '../GalleryCard';
import {SearchInput} from '../SearchInput';
import {
	StyledCategoryFilters,
	StyledControlsBar,
	StyledFiltersChevron,
	StyledFiltersCollapse,
	StyledFiltersCollapseInner,
	StyledFiltersToggle,
	StyledGrid,
	StyledNoResults,
	StyledPhotoGallery,
	StyledSearchWrapper,
	StyledSortSelect,
	StyledSortWrapper,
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
export type PhotoGallerySort =
	| 'default'
	| 'price-asc'
	| 'price-desc'
	| 'category';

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
	 * Reports the visible (filtered + sorted) items whenever they change, so a
	 * page can drive lightbox set-navigation from the current view. Pass a
	 * stable reference (a state setter) to avoid redundant calls.
	 */
	onVisibleChange?: (items: GalleryItem[]) => void;
	/** Placeholder for the search field. */
	searchPlaceholder?: string;
	/** Forwarded to the root for placement only — never a skin. */
	className?: string;
}

/**
 * Iron & Ichor photo gallery.
 *
 * A self-contained, filterable grid: a search field, a category filter that
 * collapses behind a toggle, a sort control, and a responsive grid of
 * `GalleryCard` tiles. It owns the filtering, sorting and chip state, so a page
 * only supplies the data and handles what happens when a tile is pressed.
 *
 * The card count is whatever `items` holds — the grid reflows from four columns
 * to one as the viewport narrows, so the same component serves a handful of
 * pieces or a few hundred.
 */
export function PhotoGallery({
	items,
	categories,
	getPrice,
	onItemClick,
	onItemHover,
	onVisibleChange,
	searchPlaceholder = 'Search…',
	className,
}: PhotoGalleryProps) {
	const [searchQuery, setSearchQuery] = useState('');
	const [activeCategory, setActiveCategory] = useState(
		categories[0]?.key ?? 'all',
	);
	const [sortOption, setSortOption] = useState<PhotoGallerySort>('default');
	// The category panel stays collapsed so the grid leads the page.
	const [filtersOpen, setFiltersOpen] = useState(false);
	const filtersId = useId();

	const priceOf = useCallback(
		(item: GalleryItem) => getPrice?.(item),
		[getPrice],
	);

	const visibleItems = useMemo(() => {
		const query = searchQuery.trim().toLowerCase();
		const filtered = items.filter(item => {
			const matchesCategory =
				activeCategory === 'all' || item.categories.includes(activeCategory);
			const matchesSearch =
				query === '' || item.name.toLowerCase().includes(query);
			return matchesCategory && matchesSearch;
		});

		if (sortOption === 'price-asc') {
			return [...filtered].sort(
				(a, b) => (priceOf(a) ?? Infinity) - (priceOf(b) ?? Infinity),
			);
		}
		if (sortOption === 'price-desc') {
			return [...filtered].sort(
				(a, b) => (priceOf(b) ?? -Infinity) - (priceOf(a) ?? -Infinity),
			);
		}
		if (sortOption === 'category') {
			return [...filtered].sort((a, b) =>
				(a.categories[0] ?? '').localeCompare(b.categories[0] ?? ''),
			);
		}
		return filtered;
	}, [items, searchQuery, activeCategory, sortOption, priceOf]);

	// Report the visible set so the page can drive lightbox set-navigation.
	useEffect(() => {
		onVisibleChange?.(visibleItems);
	}, [visibleItems, onVisibleChange]);

	return (
		<StyledPhotoGallery className={className}>
			{/* Search grows; the filter toggle and sort ride beside it. */}
			<StyledControlsBar>
				<StyledSearchWrapper>
					<SearchInput
						value={searchQuery}
						onChange={setSearchQuery}
						placeholder={searchPlaceholder}
						aria-label='Search models'
					/>
				</StyledSearchWrapper>

				<StyledFiltersToggle
					type='button'
					onClick={() => setFiltersOpen(open => !open)}
					aria-expanded={filtersOpen}
					aria-controls={filtersId}
				>
					<span>Filters</span>
					<StyledFiltersChevron $open={filtersOpen} aria-hidden='true'>
						▾
					</StyledFiltersChevron>
				</StyledFiltersToggle>

				<StyledSortWrapper>
					{/* Its first option doubles as the label, so no separate one. */}
					<StyledSortSelect
						value={sortOption}
						onChange={e => setSortOption(e.target.value as PhotoGallerySort)}
						aria-label='Sort models'
					>
						<option value='default'>SORT</option>
						<option value='price-asc'>Price ↑ Low to High</option>
						<option value='price-desc'>Price ↓ High to Low</option>
						<option value='category'>Category</option>
					</StyledSortSelect>
				</StyledSortWrapper>
			</StyledControlsBar>

			{/* Category chips — collapse beneath the bar until toggled open. */}
			<StyledFiltersCollapse id={filtersId} $open={filtersOpen}>
				<StyledFiltersCollapseInner>
					<StyledCategoryFilters>
						<FilterChips
							items={categories}
							activeKey={activeCategory}
							onChange={setActiveCategory}
							aria-label='Filter by category'
						/>
					</StyledCategoryFilters>
				</StyledFiltersCollapseInner>
			</StyledFiltersCollapse>

			{visibleItems.length === 0 ? (
				<StyledNoResults>
					No models found for &ldquo;{searchQuery}&rdquo;
				</StyledNoResults>
			) : null}

			<StyledGrid>
				{visibleItems.map(item => (
					<GalleryCard
						key={item.id}
						item={item}
						price={priceOf(item)}
						onClick={onItemClick}
						onMouseEnter={onItemHover}
					/>
				))}
			</StyledGrid>
		</StyledPhotoGallery>
	);
}
