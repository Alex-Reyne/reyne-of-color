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
	left: 0.75rem;
	display: flex;
	align-items: center;
	color: ${({theme}) => theme.colors.textMuted};
	font-size: 1.05rem;
	line-height: 1;
	pointer-events: none;
`;

/** The field itself — a dark fill, squared corners and a salmon focus edge. */
export const StyledSearchField = styled.input`
	width: 100%;
	padding: 0.5rem 2.25rem 0.5rem 2.1rem;
	border: 1px solid ${({theme}) => theme.colors.border};
	border-radius: ${({theme}) => theme.radii.sm};
	background-color: ${({theme}) => theme.colors.background};
	color: ${({theme}) => theme.colors.text};
	font-family: ${({theme}) => theme.fonts.body};
	font-size: 0.8rem;
	outline: none;
	transition:
		border-color 0.2s ease,
		box-shadow 0.2s ease;
	/* remove native search chrome */
	-webkit-appearance: none;
	appearance: none;

	&::placeholder {
		color: ${({theme}) => theme.colors.textMuted};
	}

	&:focus {
		border-color: ${({theme}) => theme.colors.accent};
	}

	&::-webkit-search-cancel-button {
		-webkit-appearance: none;
	}
`;

/** Clear affordance — mounted only while the field holds a query. */
export const StyledSearchClear = styled.button`
	position: absolute;
	right: 0.5rem;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 0.25rem 0.4rem;
	border: none;
	background: transparent;
	color: ${({theme}) => theme.colors.textMuted};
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
