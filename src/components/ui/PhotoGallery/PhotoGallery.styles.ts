'use client';

import styled from 'styled-components';

/* ─── Styled elements ───────────────────────────────────────────────────── */

/** Root column: the control bar, the collapsing chips, then the grid. */
export const StyledPhotoGallery = styled.div`
	display: block;
`;

/**
 * One bar: the search grows, the filter toggle and sort ride beside it, and all
 * three wrap onto a second line on narrow screens. Centred so a capped search
 * does not leave the bar looking lopsided.
 */
export const StyledControlsBar = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;
	flex-wrap: wrap;
	gap: 0.75rem;
	margin-bottom: 1.25rem;

	@media (max-width: 420px) {
		gap: 0.6rem;
	}
`;

/** The search field — grows to fill the bar but caps at its original length. */
export const StyledSearchWrapper = styled.div`
	flex: 1 1 240px;
	max-width: 420px;
	min-width: 0;

	/* Search takes its own line on phones; the toggle + sort wrap beneath it. */
	@media (max-width: 420px) {
		flex-basis: 100%;
	}
`;

/** Toggle that reveals the category chips; the chevron hints the state. */
export const StyledFiltersToggle = styled.button`
	display: inline-flex;
	align-items: center;
	gap: 0.55rem;
	flex: 0 0 auto;
	padding: 0.5rem 1.3rem;
	border: 1px solid
		color-mix(in srgb, ${({theme}) => theme.colors.accent} 25%, transparent);
	border-radius: ${({theme}) => theme.radii.pill};
	background: color-mix(
		in srgb,
		${({theme}) => theme.colors.surface} 60%,
		transparent
	);
	color: ${({theme}) => theme.colors.accent};
	font-family: ${({theme}) => theme.fonts.headline};
	font-size: 0.78rem;
	letter-spacing: 0.14em;
	text-transform: uppercase;
	cursor: pointer;
	transition:
		border-color 0.2s ease,
		background 0.2s ease,
		color 0.2s ease;

	&:hover {
		border-color: color-mix(
			in srgb,
			${({theme}) => theme.colors.accent} 50%,
			transparent
		);
		background: color-mix(
			in srgb,
			${({theme}) => theme.colors.surface} 80%,
			transparent
		);
		color: ${({theme}) => theme.colors.accentBright};
	}

	&:focus-visible {
		outline: 2px solid ${({theme}) => theme.colors.accent};
		outline-offset: 2px;
	}
`;

/** The toggle's chevron — points down when closed, flips up when open. */
export const StyledFiltersChevron = styled.span<{$open: boolean}>`
	font-size: 0.8rem;
	line-height: 1;
	transition: transform 0.25s ease;
	transform: rotate(${({$open}) => ($open ? 180 : 0)}deg);
`;

/**
 * Height animation without a hard-coded max-height — the row eases 0fr → 1fr
 * and the inner clips the overflow while collapsed.
 */
export const StyledFiltersCollapse = styled.div<{$open: boolean}>`
	display: grid;
	grid-template-rows: ${({$open}) => ($open ? '1fr' : '0fr')};
	transition: grid-template-rows 0.3s ease;

	@media (prefers-reduced-motion: reduce) {
		transition: none;
	}
`;

export const StyledFiltersCollapseInner = styled.div`
	overflow: hidden;
	min-height: 0;
`;

/** The chip row, with the rhythm below the open panel. */
export const StyledCategoryFilters = styled.div`
	margin-bottom: 2rem;
`;

/** Sort control wrapper. */
export const StyledSortWrapper = styled.div`
	display: flex;
	align-items: center;
	gap: 0.5rem;
	flex-shrink: 0;
`;

/** Native select, reskinned. Its first option doubles as the label. */
export const StyledSortSelect = styled.select`
	padding: 0.45rem 2rem 0.45rem 1rem;
	border: 1px solid
		color-mix(in srgb, ${({theme}) => theme.colors.accent} 25%, transparent);
	border-radius: ${({theme}) => theme.radii.pill};
	background-color: color-mix(
		in srgb,
		${({theme}) => theme.colors.surface} 60%,
		transparent
	);
	color: ${({theme}) => theme.colors.textMuted};
	font-family: ${({theme}) => theme.fonts.headline};
	font-size: 0.78rem;
	letter-spacing: 0.08em;
	outline: none;
	cursor: pointer;
	appearance: none;
	-webkit-appearance: none;
	background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%23f5b3ae' fill-opacity='0.45'/%3E%3C/svg%3E");
	background-repeat: no-repeat;
	background-position: right 0.75rem center;
	transition:
		border-color 0.2s ease,
		color 0.2s ease,
		background-color 0.2s ease,
		box-shadow 0.2s ease;

	&:hover {
		border-color: color-mix(
			in srgb,
			${({theme}) => theme.colors.accent} 45%,
			transparent
		);
		color: ${({theme}) => theme.colors.text};
	}

	&:focus {
		border-color: color-mix(
			in srgb,
			${({theme}) => theme.colors.accent} 60%,
			transparent
		);
		background-color: color-mix(
			in srgb,
			${({theme}) => theme.colors.surface} 80%,
			transparent
		);
		box-shadow: 0 0 16px
			color-mix(in srgb, ${({theme}) => theme.colors.accent} 8%, transparent);
		color: ${({theme}) => theme.colors.accent};
	}

	option {
		background: ${({theme}) => theme.colors.surface};
		color: ${({theme}) => theme.colors.text};
	}
`;

/** Empty-state copy when a search or filter matches nothing. */
export const StyledNoResults = styled.p`
	padding: 3rem 0;
	color: color-mix(
		in srgb,
		${({theme}) => theme.colors.textMuted} 50%,
		transparent
	);
	font-size: 0.85rem;
	letter-spacing: 0.1em;
	text-align: center;
`;

/** The tile grid — four up, stepping down as the viewport narrows. */
export const StyledGrid = styled.div`
	display: grid;
	grid-template-columns: repeat(4, 1fr);
	gap: 16px;

	@media (max-width: 1100px) {
		grid-template-columns: repeat(3, 1fr);
	}

	@media (max-width: 700px) {
		grid-template-columns: repeat(2, 1fr);
		gap: 12px;
	}

	@media (max-width: 420px) {
		grid-template-columns: minmax(0, 1fr);
		gap: 12px;
	}
`;
