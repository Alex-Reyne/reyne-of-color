'use client';

import Image from 'next/image';
import Link from 'next/link';
import styled, {css, keyframes} from 'styled-components';

/* ─── Animations ────────────────────────────────────────────────────────── */

/** Backdrop fade — the dialog's opening beat. */
const fadeIn = keyframes`
	from {
		opacity: 0;
	}
	to {
		opacity: 1;
	}
`;

/** Panel rise — a short lift, dropped under reduced motion. */
const riseIn = keyframes`
	from {
		opacity: 0;
		transform: translateY(0.75rem) scale(0.985);
	}
	to {
		opacity: 1;
		transform: translateY(0) scale(1);
	}
`;

/* ─── Types ─────────────────────────────────────────────────────────────── */

/** Transient prop for a step dot — `$active` is consumed here, never sent to the DOM. */
export interface StyledDotProps {
	$active: boolean;
}

/** Transient prop for the image frame — `$zoomed` matches the frame's zoom state. */
export interface StyledFrameProps {
	$zoomed: boolean;
}

/** Transient prop for the framed photo — `$dragging` drops the pan easing. */
export interface StyledImageProps {
	$dragging: boolean;
}

/** Transient prop for the inquiry CTA — `$available` picks the primary / secondary skin. */
export interface StyledCtaProps {
	$available: boolean;
}

/* ─── Styled elements ───────────────────────────────────────────────────── */

/**
 * Full-viewport scrim that also centres the panel. A click anywhere on it (the
 * panel stops propagation) closes the dialog, matching the scrim-as-dismiss
 * contract of the shared `Modal` and `CaseStudyModal`.
 */
export const StyledLightboxBackdrop = styled.div`
	position: fixed;
	inset: 0;
	z-index: 1000;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 2rem;
	background-color: color-mix(
		in srgb,
		${({theme}) => theme.colors.background} 90%,
		transparent
	);
	backdrop-filter: blur(6px);
	-webkit-backdrop-filter: blur(6px);
	animation: ${fadeIn} 0.3s ease-out;

	@media (prefers-reduced-motion: reduce) {
		animation: none;
	}

	@media (max-width: 700px) {
		padding: 0.75rem;
	}
`;

/**
 * The dialog surface — a fixed-height column so the header and footer pin while
 * the image stage takes the slack. It owns the strong hairline and the deep
 * shadow; everything inside is placed by this module.
 */
export const StyledLightboxPanel = styled.div`
	position: relative;
	display: flex;
	flex-direction: column;
	width: 100%;
	max-width: 64rem;
	height: min(839px, 82vh);
	max-height: calc(100vh - 4rem);
	overflow: hidden;
	background-color: ${({theme}) => theme.colors.surface};
	border: 1px solid ${({theme}) => theme.colors.borderStrong};
	box-shadow: ${({theme}) => theme.shadows.lg};
	animation: ${riseIn} 0.34s cubic-bezier(0.34, 1.4, 0.64, 1);

	@media (prefers-reduced-motion: reduce) {
		animation: none;
	}

	@media (max-width: 700px) {
		max-height: calc(100vh - 1.5rem);
	}
`;

/** Pinned header — index + tag on the left, the close control on the right. */
export const StyledLightboxHeader = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 1rem;
	flex-shrink: 0;
	padding: 1.25rem 2rem;
	border-bottom: 1px solid ${({theme}) => theme.colors.border};
	background-color: ${({theme}) => theme.colors.surface};

	@media (max-width: 700px) {
		padding: 1rem 1.25rem;
	}
`;

/** Left cluster — the set numeral and the category tag. */
export const StyledLightboxMeta = styled.div`
	display: flex;
	align-items: baseline;
	gap: 1rem;
	min-width: 0;
`;

export const StyledLightboxIndex = styled.span`
	font-family: ${({theme}) => theme.fonts.headline};
	font-size: 1.6rem;
	font-weight: 400;
	font-variant-numeric: tabular-nums;
	color: ${({theme}) => theme.colors.accent};
`;

export const StyledLightboxTag = styled.span`
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.72rem;
	font-weight: 500;
	letter-spacing: 0.24em;
	text-transform: uppercase;
	color: ${({theme}) => theme.colors.textMuted};
`;

/** Close control — an outlined pill matching the site's secondary button. */
export const StyledLightboxClose = styled.button`
	display: inline-flex;
	align-items: center;
	gap: 0.4rem;
	flex-shrink: 0;
	padding: 0.4rem 0.9rem;
	border: 1px solid ${({theme}) => theme.colors.borderStrong};
	border-radius: ${({theme}) => theme.radii.sm};
	background-color: ${({theme}) => theme.colors.surfaceRaised};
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

/** Image stage — the side chevrons flanking the framed photo. */
export const StyledLightboxStage = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 1rem;
	flex: 1 1 auto;
	min-height: 0;
	padding: 1rem;
	background-color: ${({theme}) => theme.colors.background};
	border-bottom: 1px solid ${({theme}) => theme.colors.border};

	@media (max-width: 700px) {
		gap: 0.5rem;
		padding: 0.5rem;
	}
`;

/** Prev / next photo control — a square icon button on the stage edge. */
export const StyledLightboxNavBtn = styled.button`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	flex-shrink: 0;
	width: 2.5rem;
	height: 2.5rem;
	border: 1px solid ${({theme}) => theme.colors.borderStrong};
	border-radius: ${({theme}) => theme.radii.sm};
	background-color: ${({theme}) => theme.colors.surfaceRaised};
	color: ${({theme}) => theme.colors.text};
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

/** Click-to-zoom cue over the frame — floats bottom-right, lifts to accent on hover. */
export const StyledLightboxZoomHint = styled.span`
	position: absolute;
	right: 0.75rem;
	bottom: 0.75rem;
	z-index: 1;
	display: inline-flex;
	align-items: center;
	gap: 0.4rem;
	padding: 0.35rem 0.7rem;
	border: 1px solid ${({theme}) => theme.colors.borderStrong};
	border-radius: ${({theme}) => theme.radii.pill};
	background-color: color-mix(
		in srgb,
		${({theme}) => theme.colors.background} 72%,
		transparent
	);
	color: ${({theme}) => theme.colors.text};
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.66rem;
	font-weight: 600;
	letter-spacing: 0.14em;
	text-transform: uppercase;
	white-space: nowrap;
	pointer-events: none;
	transition: ${({theme}) => theme.transitions.base};

	@media (max-width: 700px) {
		right: 0.5rem;
		bottom: 0.5rem;
		padding: 0.35rem;

		span {
			display: none;
		}
	}
`;

/** Framed photo — fills the stage and letterboxes the artwork. */
export const StyledLightboxFrame = styled.div<StyledFrameProps>`
	position: relative;
	flex: 1 1 auto;
	min-width: 0;
	height: 100%;
	overflow: hidden;
	display: flex;
	align-items: center;
	justify-content: center;
	background-color: ${({theme}) => theme.colors.background};
	border: 1px solid ${({theme}) => theme.colors.border};
	touch-action: ${({$zoomed}) => ($zoomed ? 'none' : 'manipulation')};

	&:hover ${StyledLightboxZoomHint} {
		border-color: ${({theme}) => theme.colors.accent};
		color: ${({theme}) => theme.colors.accent};
	}
`;

export const StyledLightboxImage = styled(Image)<StyledImageProps>`
	object-fit: contain;
	transform-origin: center;
	will-change: transform;
	transition: ${({$dragging}) =>
		$dragging ? 'none' : 'transform 0.35s cubic-bezier(0.22, 0.61, 0.36, 1)'};
	user-select: none;
	-webkit-user-select: none;
	-webkit-user-drag: none;

	@media (prefers-reduced-motion: reduce) {
		transition: none;
	}
`;

/** Overlaid in-set step indicators — a floating pill of dots. */
export const StyledLightboxDots = styled.div`
	position: absolute;
	bottom: 1rem;
	left: 50%;
	transform: translateX(-50%);
	display: flex;
	align-items: center;
	gap: 0.25rem;
	padding: 0.5rem 1rem;
	border-radius: ${({theme}) => theme.radii.pill};
	background-color: color-mix(
		in srgb,
		${({theme}) => theme.colors.background} 80%,
		transparent
	);
	border: 1px solid ${({theme}) => theme.colors.border};
	pointer-events: none;
`;

/** One step dot — a wide salmon bar when active, a short hairline otherwise. */
export const StyledLightboxDot = styled.span<StyledDotProps>`
	width: ${({$active}) => ($active ? '1rem' : '0.375rem')};
	height: 0.25rem;
	border-radius: ${({theme}) => theme.radii.pill};
	background-color: ${({theme, $active}) =>
		$active ? theme.colors.accent : theme.colors.borderStrong};
	transition: ${({theme}) => theme.transitions.base};
`;

/** Pinned footer — title + price on the left, set navigation on the right. */
export const StyledLightboxFooter = styled.div`
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
	gap: 1rem;
	flex-shrink: 0;
	padding: 1.25rem 2rem;
	background-color: ${({theme}) => theme.colors.surface};

	@media (max-width: 700px) {
		padding: 1rem 1.25rem;
	}
`;

/** Title + price cluster — the piece's name and its price badge. */
export const StyledLightboxTitleGroup = styled.div`
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 1rem;
	min-width: 0;
`;

export const StyledLightboxTitle = styled.h2`
	font-family: ${({theme}) => theme.fonts.headline};
	font-size: clamp(1.3rem, 2vw, 1.6rem);
	font-weight: 400;
	line-height: 1.15;
	color: ${({theme}) => theme.colors.text};
`;

/**
 * Shared skin for the footer inquiry CTA. An available piece gets the filled
 * oxblood treatment (`Inquire to Buy`, a copy-to-clipboard trigger); a sold or
 * showcase piece gets the quieter outlined one (`Request Similar`, a link).
 * Sized to match the footer's other controls rather than a full-page button.
 */
const lightboxCtaStyles = css<StyledCtaProps>`
	display: inline-flex;
	align-items: center;
	gap: 0.4rem;
	flex-shrink: 0;
	padding: 0.5rem 1rem;
	border: 1px solid;
	border-radius: ${({theme}) => theme.radii.sm};
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.68rem;
	font-weight: 600;
	letter-spacing: 0.16em;
	text-transform: uppercase;
	white-space: nowrap;
	cursor: pointer;
	transition: ${({theme}) => theme.transitions.base};

	${({theme, $available}) =>
		$available
			? css`
					border-color: ${theme.colors.primary};
					background-color: ${theme.colors.primary};
					color: ${theme.colors.accent};

					&:hover {
						background-color: ${theme.colors.primaryBright};
						border-color: ${theme.colors.primaryBright};
						color: ${theme.colors.accentBright};
					}
				`
			: css`
					border-color: ${theme.colors.borderStrong};
					background-color: ${theme.colors.surface};
					color: ${theme.colors.accent};

					&:hover {
						border-color: ${theme.colors.accent};
						color: ${theme.colors.accentBright};
					}
				`}

	&:focus-visible {
		outline: 2px solid ${({theme}) => theme.colors.accent};
		outline-offset: 2px;
	}
`;

/** Inquiry CTA as a button — the copy-to-clipboard trigger for an available piece. */
export const StyledLightboxCtaButton = styled.button<StyledCtaProps>`
	${lightboxCtaStyles}
`;

/** Inquiry CTA as a link — the destination a sold / showcase piece points at. */
export const StyledLightboxCtaLink = styled(Link)<StyledCtaProps>`
	${lightboxCtaStyles}
`;

/** Set-to-set cluster — the counter and the Prev / Next controls. */
export const StyledLightboxSetNav = styled.div`
	display: flex;
	align-items: center;
	gap: 1rem;

	@media (max-width: 700px) {
		width: 100%;
		justify-content: space-between;
	}
`;

export const StyledLightboxCounter = styled.span`
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.72rem;
	font-weight: 500;
	letter-spacing: 0.16em;
	text-transform: uppercase;
	font-variant-numeric: tabular-nums;
	color: ${({theme}) => theme.colors.textMuted};
	white-space: nowrap;
`;

export const StyledLightboxSetBtnGroup = styled.div`
	display: flex;
	align-items: center;
	gap: 0.5rem;
`;

/** Prev / next set control — an outlined pill with a direction arrow. */
export const StyledLightboxSetBtn = styled.button`
	display: inline-flex;
	align-items: center;
	gap: 0.4rem;
	padding: 0.5rem 1rem;
	border: 1px solid ${({theme}) => theme.colors.borderStrong};
	border-radius: ${({theme}) => theme.radii.sm};
	background-color: ${({theme}) => theme.colors.surfaceRaised};
	color: ${({theme}) => theme.colors.text};
	font-family: ${({theme}) => theme.fonts.headline};
	font-size: 0.8rem;
	line-height: 1;
	letter-spacing: 0.1em;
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
