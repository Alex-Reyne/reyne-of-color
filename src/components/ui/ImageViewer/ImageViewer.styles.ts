'use client';

import styled, {keyframes} from 'styled-components';

/* ─── Animations ────────────────────────────────────────────────────────── */

const fadeIn = keyframes`
	from {
		opacity: 0;
	}
	to {
		opacity: 1;
	}
`;

/* ─── Styled elements ───────────────────────────────────────────────────── */

/** Visual-only scrim; the stage above it handles every pointer event. */
export const StyledImageViewerOverlay = styled.div`
	position: fixed;
	inset: 0;
	z-index: 1100;
	background-color: color-mix(
		in srgb,
		${({theme}) => theme.colors.background} 92%,
		transparent
	);
	animation: ${fadeIn} 0.2s ease-out;
	backdrop-filter: blur(8px);
	-webkit-backdrop-filter: blur(8px);
	pointer-events: none;

	@media (prefers-reduced-motion: reduce) {
		animation: none;
	}
`;

/** Drag surface. The cursor is set inline (grab / grabbing). */
export const StyledImageViewerStage = styled.div`
	position: fixed;
	inset: 0;
	z-index: 1101;
	display: flex;
	align-items: center;
	justify-content: center;
	overflow: hidden;
	animation: ${fadeIn} 0.2s ease-out;
	user-select: none;
	-webkit-user-select: none;

	@media (prefers-reduced-motion: reduce) {
		animation: none;
	}
`;

/** The zoomed artwork; the stage captures drag events, so it stays inert. */
export const StyledImageViewerImage = styled.img`
	max-width: 90vw;
	max-height: 90vh;
	border: 1px solid
		color-mix(in srgb, ${({theme}) => theme.colors.accent} 25%, transparent);
	border-radius: ${({theme}) => theme.radii.sm};
	object-fit: contain;
	box-shadow:
		0 0 80px
			color-mix(in srgb, ${({theme}) => theme.colors.primary} 60%, transparent),
		${({theme}) => theme.shadows.lg};
	pointer-events: none;
	user-select: none;
	-webkit-user-drag: none;
`;

/** Close affordance, pinned to the top-right of the viewport. */
export const StyledImageViewerClose = styled.button`
	position: fixed;
	top: 1.25rem;
	right: 1.25rem;
	z-index: 1102;
	display: flex;
	align-items: center;
	justify-content: center;
	width: 2.5rem;
	height: 2.5rem;
	border: 1px solid
		color-mix(in srgb, ${({theme}) => theme.colors.accent} 50%, transparent);
	border-radius: ${({theme}) => theme.radii.round};
	background: color-mix(
		in srgb,
		${({theme}) => theme.colors.surface} 90%,
		transparent
	);
	color: ${({theme}) => theme.colors.accent};
	font-size: 1rem;
	line-height: 1;
	cursor: pointer;
	transition: all 0.2s ease;

	&:hover {
		background: color-mix(
			in srgb,
			${({theme}) => theme.colors.accent} 20%,
			transparent
		);
		border-color: color-mix(
			in srgb,
			${({theme}) => theme.colors.accent} 90%,
			transparent
		);
		color: ${({theme}) => theme.colors.accentBright};
		transform: scale(1.1);
	}

	&:focus-visible {
		outline: 2px solid ${({theme}) => theme.colors.accent};
		outline-offset: 2px;
	}
`;
