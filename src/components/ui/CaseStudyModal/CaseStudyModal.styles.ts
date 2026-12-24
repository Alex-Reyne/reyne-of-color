'use client';

import Image from 'next/image';
import styled, {keyframes} from 'styled-components';

/* ─── Types ─────────────────────────────────────────────────────────────── */

/** Scroll-cue props — the fade and the hint chip share one visibility flag. */
export interface StyledCaseModalCueProps {
	$show: boolean;
}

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

/* ─── Styled elements ───────────────────────────────────────────────────── */

/**
 * Full-viewport scrim that also centres the panel. A click anywhere on it (the
 * panel stops propagation) closes the dialog, matching the scrim-as-dismiss
 * contract of the shared `Modal`.
 */
export const StyledCaseModalBackdrop = styled.div`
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
 * The dialog surface — a fixed-height column (a share of the viewport, capped)
 * so the header pins and only the body scrolls. It owns the strong hairline and
 * the deep shadow; everything inside is placed by this module.
 */
export const StyledCaseModalPanel = styled.div`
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
export const StyledCaseModalHeader = styled.div`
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

/** Left cluster — the numeral and the case-study tag. */
export const StyledCaseModalMeta = styled.div`
	display: flex;
	align-items: baseline;
	gap: 1rem;
	min-width: 0;
`;

export const StyledCaseModalIndex = styled.span`
	font-family: ${({theme}) => theme.fonts.headline};
	font-size: 1.6rem;
	font-weight: 400;
	font-variant-numeric: tabular-nums;
	color: ${({theme}) => theme.colors.accent};
`;

export const StyledCaseModalTag = styled.span`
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
export const StyledCaseModalClose = styled.button`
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

/**
 * Scroll region. On narrow screens it scrolls the whole body; on wide screens it
 * clips and hands scrolling to the two panes inside.
 */
export const StyledCaseModalBody = styled.div`
	flex: 1 1 auto;
	min-height: 0;
	overflow-y: auto;
	padding: 2rem;

	/* Wide: the two panes own their own scroll, so the body stops scrolling. */
	@media (min-width: 1024px) {
		overflow: hidden;
	}

	@media (max-width: 700px) {
		padding: 1.25rem;
	}
`;

/**
 * Two-column body. Below `1024px` it collapses to a single column that scrolls
 * with the body; at `1024px` and up it fills the body so the two panes below can
 * each scroll on their own.
 */
export const StyledCaseModalGrid = styled.div`
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: 1.75rem;
	align-items: start;

	@media (min-width: 1024px) {
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		grid-template-rows: minmax(0, 1fr);
		gap: 2rem;
		align-items: stretch;
		height: 100%;
		min-height: 0;
	}
`;

/**
 * Pane wrapper — the positioning context for a scroll pane's cues. On wide
 * screens it is a flex row that lets the scroller fill it and hosts the
 * absolutely positioned fade and hint; on narrow screens it is a plain block
 * (the cues are hidden and the body scrolls instead).
 */
export const StyledCaseModalPane = styled.div`
	position: relative;
	display: block;

	@media (min-width: 1024px) {
		display: flex;
		min-width: 0;
		min-height: 0;
	}
`;

/**
 * Bottom fade — a soft gradient over the pane's lower edge, fading to the panel
 * surface while there is more to scroll. Non-interactive; hidden on narrow
 * screens and whenever the pane is scrolled to its end.
 */
export const StyledCaseModalFade = styled.div<StyledCaseModalCueProps>`
	position: absolute;
	left: 0;
	right: 0;
	bottom: 0;
	height: 2.5rem;
	pointer-events: none;
	background: linear-gradient(
		to top,
		${({theme}) => theme.colors.surface} 0%,
		transparent 100%
	);
	opacity: ${({$show}) => ($show ? 1 : 0)};
	transition: opacity 0.2s ease;

	@media (prefers-reduced-motion: reduce) {
		transition: none;
	}

	@media (max-width: 1023px) {
		display: none;
	}
`;

/**
 * “More below” chip — a small pill centred on the pane's lower edge, shown under
 * the same condition as the fade. Non-interactive; hidden on narrow screens.
 */
export const StyledCaseModalScrollHint = styled.div<StyledCaseModalCueProps>`
	position: absolute;
	left: 50%;
	bottom: 0.75rem;
	transform: translateX(-50%);
	display: inline-flex;
	align-items: center;
	gap: 0.4rem;
	padding: 0.35rem 0.7rem;
	border: 1px solid ${({theme}) => theme.colors.border};
	background-color: color-mix(
		in srgb,
		${({theme}) => theme.colors.surfaceRaised} 85%,
		transparent
	);
	color: ${({theme}) => theme.colors.textMuted};
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.62rem;
	font-weight: 500;
	letter-spacing: 0.18em;
	text-transform: uppercase;
	pointer-events: none;
	opacity: ${({$show}) => ($show ? 1 : 0)};
	transition: opacity 0.2s ease;

	@media (prefers-reduced-motion: reduce) {
		transition: none;
	}

	@media (max-width: 1023px) {
		display: none;
	}
`;

/**
 * Left column — the writing. On wide screens it is its own scroll pane, so the
 * copy can be read to its last line without the photo stack pinning it.
 */
export const StyledCaseModalColumn = styled.div`
	display: flex;
	flex-direction: column;
	gap: 1.5rem;

	/* Keep each block at its natural height so the pane scrolls, not squashes. */
	& > * {
		flex-shrink: 0;
	}

	@media (min-width: 1024px) {
		flex: 1 1 auto;
		min-width: 0;
		min-height: 0;
		overflow-y: auto;
		scrollbar-width: none;

		&::-webkit-scrollbar {
			display: none;
		}
	}
`;

export const StyledCaseModalTitle = styled.h2`
	font-family: ${({theme}) => theme.fonts.headline};
	font-size: clamp(1.9rem, 3.2vw, 2.6rem);
	font-weight: 400;
	line-height: 1.12;
	color: ${({theme}) => theme.colors.text};
`;

export const StyledCaseModalText = styled.p`
	font-size: 0.95rem;
	line-height: 1.8;
	color: ${({theme}) => theme.colors.textMuted};
`;

/** Body-copy block — the lead description plus any extra paragraphs. */
export const StyledCaseModalProse = styled.div`
	display: flex;
	flex-direction: column;
	gap: 0.9rem;
`;

export const StyledCaseModalQuote = styled.blockquote`
	padding: 0.25rem 0 0.25rem 1.5rem;
	border-left: 4px solid ${({theme}) => theme.colors.primary};
	font-family: ${({theme}) => theme.fonts.headline};
	font-size: clamp(1.15rem, 1.9vw, 1.45rem);
	font-style: italic;
	line-height: 1.45;
	color: ${({theme}) => theme.colors.accent};
`;

/** Build-notes block — a hairline rule above, the label and the bullet list. */
export const StyledCaseModalNotes = styled.div`
	display: flex;
	flex-direction: column;
	gap: 0.6rem;
	padding-top: 1rem;
	border-top: 1px solid ${({theme}) => theme.colors.border};
`;

export const StyledCaseModalNotesLabel = styled.h3`
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.72rem;
	font-weight: 500;
	letter-spacing: 0.24em;
	text-transform: uppercase;
	color: ${({theme}) => theme.colors.textMuted};
`;

export const StyledCaseModalNoteList = styled.ul`
	display: flex;
	flex-direction: column;
	gap: 0.4rem;
	list-style: none;
`;

export const StyledCaseModalNote = styled.li`
	display: flex;
	align-items: center;
	gap: 0.6rem;
	font-size: 0.95rem;
	line-height: 1.6;
	color: ${({theme}) => theme.colors.text};
`;

/** Small oxblood square bullet. */
export const StyledCaseModalNoteDot = styled.span`
	flex-shrink: 0;
	width: 0.4rem;
	height: 0.4rem;
	background-color: ${({theme}) => theme.colors.primary};
`;

/**
 * Right column — the main photo plus its detail crops, stacked. On wide screens
 * it is its own scroll pane, separate from the writing pane beside it.
 */
export const StyledCaseModalGallery = styled.div`
	display: flex;
	flex-direction: column;
	gap: 1rem;

	@media (min-width: 1024px) {
		flex: 1 1 auto;
		min-width: 0;
		min-height: 0;
		overflow-y: auto;
		scrollbar-width: none;

		&::-webkit-scrollbar {
			display: none;
		}
	}
`;

/**
 * Frame that tracks the artwork's own ratio — no fixed crop. Pinned so it keeps
 * its intrinsic height inside the scrolling pane instead of flex-shrinking.
 */
export const StyledCaseModalFrame = styled.div`
	flex-shrink: 0;
	overflow: hidden;
	background-color: ${({theme}) => theme.colors.background};
	border: 1px solid ${({theme}) => theme.colors.border};
`;

export const StyledCaseModalImage = styled(Image)`
	display: block;
	width: 100%;
	height: auto;
`;
