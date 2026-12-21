'use client';

import styled, {css} from 'styled-components';

/* ─── Types ─────────────────────────────────────────────────────────────── */

/** Transient props ($-prefixed) are consumed here and never hit the DOM. */
export interface StyledFilterChipProps {
	$active: boolean;
}

/* ─── Styled elements ───────────────────────────────────────────────────── */

/** Centred row of chips that wraps once the labels run out of width. */
export const StyledFilterChips = styled.div`
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem;
	justify-content: center;
`;

/** One chip. The active one wears the salmon fill, edge and glow. */
export const StyledFilterChip = styled.button<StyledFilterChipProps>`
	padding: 0.45rem 1.2rem;
	border: 1px solid
		color-mix(in srgb, ${({theme}) => theme.colors.accent} 20%, transparent);
	border-radius: ${({theme}) => theme.radii.pill};
	background: transparent;
	color: ${({theme}) => theme.colors.textMuted};
	font-family: ${({theme}) => theme.fonts.headline};
	font-size: 0.78rem;
	letter-spacing: 0.12em;
	text-transform: uppercase;
	cursor: pointer;
	transition: ${({theme}) => theme.transitions.base};

	&:hover {
		border-color: color-mix(
			in srgb,
			${({theme}) => theme.colors.accent} 45%,
			transparent
		);
		color: ${({theme}) => theme.colors.text};
	}

	&:focus-visible {
		outline: 2px solid ${({theme}) => theme.colors.accent};
		outline-offset: 2px;
	}

	${({theme, $active}) =>
		$active &&
		css`
			background-color: color-mix(
				in srgb,
				${theme.colors.accent} 10%,
				transparent
			);
			border-color: color-mix(
				in srgb,
				${theme.colors.accent} 65%,
				transparent
			);
			color: ${theme.colors.accent};
			box-shadow: 0 0 14px
				color-mix(in srgb, ${theme.colors.accent} 10%, transparent);
		`}
`;
