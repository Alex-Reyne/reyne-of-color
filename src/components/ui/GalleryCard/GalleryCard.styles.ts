'use client';

import Image from 'next/image';
import styled from 'styled-components';

/* ─── Styled elements ───────────────────────────────────────────────────── */

/**
 * Gradient overlay carrying the caption. Declared before the card so the card's
 * `:hover` rule can target it (styled-components resolves the reference when
 * the card's template is built).
 */
export const StyledGalleryCardOverlay = styled.div`
	position: absolute;
	inset: 0;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	justify-content: flex-end;
	gap: 0.25rem;
	padding: 1rem;
	background: linear-gradient(
		to top,
		color-mix(in srgb, ${({theme}) => theme.colors.background} 88%, transparent)
			0%,
		color-mix(in srgb, ${({theme}) => theme.colors.background} 35%, transparent)
			45%,
		transparent 100%
	);
	opacity: 0;
	transition: opacity 0.3s ease;
`;

/** Card title, sitting on the overlay. */
export const StyledGalleryCardTitle = styled.span`
	color: ${({theme}) => theme.colors.accent};
	font-family: ${({theme}) => theme.fonts.headline};
	font-size: 0.9rem;
	letter-spacing: 0.06em;
	text-shadow: 0 2px 6px rgba(0, 0, 0, 0.9);
`;

/** The artwork; zooms gently on hover of the card. */
export const StyledGalleryCardImage = styled(Image)`
	object-fit: cover;
	transition: transform 0.45s ease;
`;

/** Sold stamp, pinned to the top-left corner and always visible. */
export const StyledGalleryCardBadge = styled.span`
	position: absolute;
	top: 0.55rem;
	left: 0.55rem;
	z-index: 2;
	pointer-events: none;
`;

/**
 * The card button — a square tile the artwork fills. Border and lift on hover
 * echo the site's other interactive surfaces.
 */
export const StyledGalleryCard = styled.button`
	position: relative;
	/* Fill the slot the gallery (or a story cell) gives it — the tile is a
	   grid item, and without a definite width the square collapses to nothing. */
	display: block;
	width: 100%;
	aspect-ratio: 1 / 1;
	padding: 0;
	overflow: hidden;
	border: 1px solid
		color-mix(in srgb, ${({theme}) => theme.colors.accent} 20%, transparent);
	border-radius: ${({theme}) => theme.radii.sm};
	background-color: color-mix(
		in srgb,
		${({theme}) => theme.colors.surface} 70%,
		transparent
	);
	cursor: pointer;
	transition:
		border-color 0.3s ease,
		transform 0.3s ease,
		box-shadow 0.3s ease;

	&:hover {
		border-color: color-mix(
			in srgb,
			${({theme}) => theme.colors.accent} 65%,
			transparent
		);
		transform: scale(1.025);
		box-shadow:
			0 0 28px
				color-mix(in srgb, ${({theme}) => theme.colors.accent} 12%, transparent),
			${({theme}) => theme.shadows.lg};
	}

	&:hover ${StyledGalleryCardOverlay} {
		opacity: 1;
	}

	&:hover ${StyledGalleryCardImage} {
		transform: scale(1.06);
	}

	&:focus-visible {
		outline: 2px solid ${({theme}) => theme.colors.accent};
		outline-offset: 2px;
	}
`;
