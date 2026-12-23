'use client';

import styled from 'styled-components';

/* ─── Styled elements ───────────────────────────────────────────────────── */

/** Root column: the toolbar, the count bar, the grid and the load-more bar. */
export const StyledPhotoGallery = styled.div`
	display: block;
`;

/**
 * The single-row editorial toolbar — filter tabs on the left, search and sort on
 * the right. Wraps onto stacked rows on narrow screens.
 */
export const StyledToolbar = styled.div`
	display: flex;
	flex-wrap: nowrap;
	align-items: center;
	justify-content: space-between;
	gap: 0.85rem;
	padding: 0.85rem 1rem;
	border: 1px solid ${({theme}) => theme.colors.border};
	background-color: ${({theme}) => theme.colors.surface};

	/* Below this the single row can no longer hold tabs + search + sort. */
	@media (max-width: 900px) {
		flex-wrap: wrap;
	}
`;

/** Filter-tab cluster — one line; scrolls rather than wraps if space runs out. */
export const StyledToolbarFilters = styled.div`
	display: flex;
	flex-wrap: nowrap;
	align-items: center;
	gap: 0.35rem;
	min-width: 0;
	overflow-x: auto;
	scrollbar-width: none;

	&::-webkit-scrollbar {
		display: none;
	}

	@media (max-width: 900px) {
		flex-wrap: wrap;
		overflow-x: visible;
	}
`;

/** Search + sort cluster — pinned to the right, never wrapped. */
export const StyledToolbarControls = styled.div`
	display: flex;
	flex-wrap: nowrap;
	align-items: center;
	gap: 0.6rem;
	flex-shrink: 0;

	@media (max-width: 900px) {
		flex-wrap: wrap;
		flex-shrink: 1;
	}
`;

/** The search field — absorbs the toolbar's slack so the row never wraps. */
export const StyledSearchWrapper = styled.div`
	flex: 1 1 auto;
	min-width: 0;
	/* Mirrors the design's sm:w-52. */
	max-width: 13rem;

	@media (max-width: 900px) {
		flex-basis: 100%;
		max-width: none;
	}
`;

/** Sort control wrapper. */
export const StyledSortWrapper = styled.div`
	display: flex;
	align-items: center;
	gap: 0.5rem;
	flex-shrink: 0;
`;

/** Native select, reskinned to the Iron & Ichor toolbar. */
export const StyledSortSelect = styled.select`
	padding: 0.45rem 2rem 0.45rem 1rem;
	border: 1px solid ${({theme}) => theme.colors.border};
	border-radius: ${({theme}) => theme.radii.sm};
	background-color: ${({theme}) => theme.colors.background};
	color: ${({theme}) => theme.colors.textMuted};
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.7rem;
	font-weight: 500;
	letter-spacing: 0.14em;
	text-transform: uppercase;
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
		box-shadow: 0 0 16px
			color-mix(in srgb, ${({theme}) => theme.colors.accent} 8%, transparent);
		color: ${({theme}) => theme.colors.accent};
	}

	option {
		background: ${({theme}) => theme.colors.surface};
		color: ${({theme}) => theme.colors.text};
	}
`;

/** Live count readout + the "select a piece" hint. */
export const StyledCountBar = styled.div`
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
	gap: 0.75rem;
	margin-top: 1.5rem;
	padding-bottom: 0.85rem;
	border-bottom: 1px solid ${({theme}) => theme.colors.border};
`;

/** Count text — "Showing X of Y featured · N in collection". */
export const StyledCountText = styled.span`
	color: ${({theme}) => theme.colors.textMuted};
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.68rem;
	font-weight: 500;
	letter-spacing: 0.16em;
	text-transform: uppercase;
	font-variant-numeric: tabular-nums;
`;

/** Right-hand hint, in the salmon accent. */
export const StyledInspectHint = styled.span`
	color: ${({theme}) => theme.colors.accent};
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.68rem;
	font-weight: 600;
	letter-spacing: 0.16em;
	text-transform: uppercase;
`;

/** Empty-state panel when a search or filter matches nothing. */
export const StyledEmpty = styled.div`
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 1rem;
	margin-top: 2rem;
	padding: 3.5rem 2rem;
	text-align: center;
	border: 1px solid
		color-mix(in srgb, ${({theme}) => theme.colors.accent} 12%, transparent);
	background-color: ${({theme}) => theme.colors.surface};
`;

export const StyledEmptyTitle = styled.p`
	margin: 0;
	color: ${({theme}) => theme.colors.text};
	font-family: ${({theme}) => theme.fonts.headline};
	font-size: 1.15rem;
`;

export const StyledEmptyCopy = styled.p`
	margin: 0;
	max-width: 42ch;
	color: ${({theme}) => theme.colors.textMuted};
	font-family: ${({theme}) => theme.fonts.body};
	font-size: 0.9rem;
	line-height: 1.7;
`;

export const StyledEmptyReset = styled.button`
	padding: 0.6rem 1.4rem;
	border: 1px solid ${({theme}) => theme.colors.borderStrong};
	border-radius: ${({theme}) => theme.radii.sm};
	background: transparent;
	color: ${({theme}) => theme.colors.text};
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.68rem;
	font-weight: 600;
	letter-spacing: 0.16em;
	text-transform: uppercase;
	cursor: pointer;
	transition: ${({theme}) => theme.transitions.base};

	&:hover {
		border-color: ${({theme}) => theme.colors.accent};
		color: ${({theme}) => theme.colors.accent};
	}

	&:focus-visible {
		outline: 2px solid ${({theme}) => theme.colors.accent};
		outline-offset: 2px;
	}
`;

/** The card grid — three up, stepping down as the viewport narrows. */
export const StyledGrid = styled.div`
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 24px;
	margin-top: 2rem;

	@media (max-width: 1100px) {
		grid-template-columns: repeat(2, 1fr);
	}

	@media (max-width: 700px) {
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
	}
`;

/** Load-more column — progress readout, progress bar and the trigger. */
export const StyledLoadMore = styled.div`
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 1rem;
	margin-top: 2.5rem;
	text-align: center;
`;

/** Progress readout above the bar. */
export const StyledProgressLabel = styled.span`
	color: ${({theme}) => theme.colors.textMuted};
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.68rem;
	font-weight: 500;
	letter-spacing: 0.16em;
	text-transform: uppercase;
	font-variant-numeric: tabular-nums;
`;

/** Progress track — a slim rail the fill rides. */
export const StyledProgressTrack = styled.div`
	width: 100%;
	max-width: 20rem;
	height: 3px;
	overflow: hidden;
	background-color: ${({theme}) => theme.colors.surfaceHigh};
`;

/** Oxblood fill, sized to the shown/total ratio. */
export const StyledProgressFill = styled.div<{$percent: number}>`
	width: ${({$percent}) => $percent}%;
	height: 100%;
	background-color: ${({theme}) => theme.colors.primary};
	transition: width 0.3s ease;
`;
