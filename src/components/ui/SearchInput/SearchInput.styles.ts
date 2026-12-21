'use client';

import styled from 'styled-components';

/* ─── Styled elements ───────────────────────────────────────────────────── */

/** Relative wrapper so the icon and clear button can sit over the field. */
export const StyledSearchInput = styled.div`
	position: relative;
	display: flex;
	align-items: center;
	width: 100%;
`;

/** Decorative magnifier glyph, pinned inside the leading edge. */
export const StyledSearchIcon = styled.span`
	position: absolute;
	left: 0.85rem;
	display: flex;
	align-items: center;
	color: color-mix(in srgb, ${({theme}) => theme.colors.accent} 50%, transparent);
	font-size: 1.2rem;
	line-height: 1;
	pointer-events: none;
`;

/** The field itself — dark glass, pill shape, salmon focus glow. */
export const StyledSearchField = styled.input`
	width: 100%;
	padding: 0.55rem 2.5rem 0.55rem 2.4rem;
	border: 1px solid
		color-mix(in srgb, ${({theme}) => theme.colors.accent} 25%, transparent);
	border-radius: ${({theme}) => theme.radii.pill};
	background-color: color-mix(
		in srgb,
		${({theme}) => theme.colors.surface} 60%,
		transparent
	);
	color: ${({theme}) => theme.colors.text};
	font-family: ${({theme}) => theme.fonts.headline};
	font-size: 0.82rem;
	letter-spacing: 0.08em;
	outline: none;
	transition:
		border-color 0.2s ease,
		box-shadow 0.2s ease,
		background-color 0.2s ease;
	/* remove native search chrome */
	-webkit-appearance: none;
	appearance: none;

	&::placeholder {
		color: color-mix(
			in srgb,
			${({theme}) => theme.colors.textMuted} 70%,
			transparent
		);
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
	}

	&::-webkit-search-cancel-button {
		-webkit-appearance: none;
	}
`;

/** Clear affordance — mounted only while the field holds a query. */
export const StyledSearchClear = styled.button`
	position: absolute;
	right: 0.6rem;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 0.25rem 0.4rem;
	border: none;
	background: transparent;
	color: color-mix(in srgb, ${({theme}) => theme.colors.accent} 50%, transparent);
	font-size: 0.7rem;
	line-height: 1;
	cursor: pointer;
	transition: color 0.2s ease;

	&:hover {
		color: ${({theme}) => theme.colors.accent};
	}

	&:focus-visible {
		outline: 2px solid ${({theme}) => theme.colors.accent};
		outline-offset: 2px;
	}
`;
