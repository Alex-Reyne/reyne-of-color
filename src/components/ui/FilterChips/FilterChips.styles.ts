'use client';

import styled, {css} from 'styled-components';

/* ─── Types ─────────────────────────────────────────────────────────────── */

/** Transient props ($-prefixed) are consumed here and never hit the DOM. */
export interface StyledFilterChipProps {
	$active: boolean;
}

/* ─── Styled elements ───────────────────────────────────────────────────── */

/** Left-aligned row of chips that wraps once the labels run out of width. */
export const StyledFilterChips = styled.div`
	display: flex;
	flex-wrap: wrap;
	gap: 0.35rem;
	justify-content: flex-start;
`;

/** One chip. The active one wears the oxblood fill; the rest sit on the raised surface. */
export const StyledFilterChip = styled.button<StyledFilterChipProps>`
	padding: 0.4rem 0.75rem;
	border: 1px solid ${({theme}) => theme.colors.border};
	border-radius: ${({theme}) => theme.radii.sm};
	background-color: ${({theme}) => theme.colors.surfaceRaised};
	color: ${({theme}) => theme.colors.textMuted};
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.68rem;
	font-weight: 600;
	letter-spacing: 0.14em;
	text-transform: uppercase;
	white-space: nowrap;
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

	${({theme, $active}) =>
		$active &&
		css`
			border-color: ${theme.colors.primary};
			background-color: ${theme.colors.primary};
			color: ${theme.colors.accent};
		`}
`;
