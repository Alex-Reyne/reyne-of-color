'use client';

import Image from 'next/image';
import styled, {css} from 'styled-components';

/* ─── Types ─────────────────────────────────────────────────────────────── */

/** Layout archetypes — the hover tile or the always-on editorial card. */
export type GalleryCardVariant = 'tile' | 'editorial';

/** Transient props ($-prefixed) are consumed here and never hit the DOM. */
export interface StyledGalleryCardProps {
	$variant: GalleryCardVariant;
}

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
export const StyledGalleryCard = styled.button<StyledGalleryCardProps>`
	position: relative;
	/* Fill the slot the gallery (or a story cell) gives it — the tile is a
	   grid item, and without a definite width the square collapses to nothing. */
	display: block;
	width: 100%;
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
	text-align: left;
	transition:
		border-color 0.3s ease,
		transform 0.3s ease,
		box-shadow 0.3s ease;

	/* The tile is a square; the editorial card is a column with a square photo. */
	${({$variant}) =>
		$variant === 'tile' &&
		css`
			aspect-ratio: 1 / 1;
		`}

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

/* ─── Editorial card ────────────────────────────────────────────────────── */

/** The square photo well — the artwork frame and its corner stamp. */
export const StyledGalleryCardMedia = styled.div`
	position: relative;
	overflow: hidden;
	aspect-ratio: 1 / 1;
	border-bottom: 1px solid
		color-mix(in srgb, ${({theme}) => theme.colors.accent} 14%, transparent);
	background-color: ${({theme}) => theme.colors.background};
`;

/** Corner stamp carrying the piece's state (available / sold / medalists). */
export const StyledGalleryCardStatus = styled.span`
	position: absolute;
	top: 0.75rem;
	left: 0.75rem;
	z-index: 2;
	pointer-events: none;
`;

/** Caption band under the photo. */
export const StyledGalleryCardBody = styled.div`
	display: flex;
	flex-direction: column;
	gap: 0.35rem;
	padding: 1.25rem 1.35rem 1.35rem;
`;

/** Title on the left, price or collection tag on the right. */
export const StyledGalleryCardHead = styled.div`
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	gap: 0.75rem;
`;

/** Editorial card title — serif, cream, opposite the price. */
export const StyledGalleryCardName = styled.h3`
	margin: 0;
	color: ${({theme}) => theme.colors.text};
	font-family: ${({theme}) => theme.fonts.headline};
	font-size: 1.05rem;
	font-weight: 400;
	line-height: 1.35;
	letter-spacing: 0.01em;
`;

/** The piece's price, sitting opposite the title. */
export const StyledGalleryCardPrice = styled.span`
	flex-shrink: 0;
	color: ${({theme}) => theme.colors.text};
	font-family: ${({theme}) => theme.fonts.headline};
	font-size: 1rem;
	line-height: 1.4;
	font-variant-numeric: tabular-nums;
`;

/** Collection tag — shown instead of a price on sold / archived pieces. */
export const StyledGalleryCardTag = styled.span`
	flex-shrink: 0;
	padding-top: 0.2rem;
	color: ${({theme}) => theme.colors.textFaint};
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.64rem;
	font-weight: 600;
	letter-spacing: 0.18em;
	text-transform: uppercase;
`;

/** Category / scale line under the title. */
export const StyledGalleryCardLabel = styled.span`
	color: ${({theme}) => theme.colors.textMuted};
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.66rem;
	font-weight: 500;
	letter-spacing: 0.16em;
	text-transform: uppercase;
`;

/** Footer row — the oxblood rule and the "Inspect" affordance. */
export const StyledGalleryCardFooter = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 0.75rem;
	margin-top: 0.9rem;
	padding-top: 0.9rem;
	border-top: 1px solid
		color-mix(in srgb, ${({theme}) => theme.colors.accent} 12%, transparent);
`;

/** Short oxblood rule that leads the footer. */
export const StyledGalleryCardRule = styled.span`
	display: block;
	width: 2rem;
	height: 2px;
	background-color: ${({theme}) => theme.colors.primary};
`;

/** "Inspect →" affordance — picks up the brighter accent on hover of the card. */
export const StyledGalleryCardInspect = styled.span`
	display: inline-flex;
	align-items: center;
	gap: 0.4rem;
	color: ${({theme}) => theme.colors.accent};
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.66rem;
	font-weight: 600;
	letter-spacing: 0.18em;
	text-transform: uppercase;
	transition: color 0.2s ease;
`;

/** The arrow glyph inside the Inspect affordance. */
export const StyledGalleryCardArrow = styled.span`
	font-size: 0.95rem;
	line-height: 1;
`;
