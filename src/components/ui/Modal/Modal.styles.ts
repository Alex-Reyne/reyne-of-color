'use client';

import styled, {keyframes} from 'styled-components';

/* ─── Animations ────────────────────────────────────────────────────────── */

/** Backdrop fade — the dialog shell's opening beat. */
const fadeIn = keyframes`
	from {
		opacity: 0;
	}
	to {
		opacity: 1;
	}
`;

/**
 * Panel pop. The `translate(-50%, -50%)` is repeated in every frame so the
 * panel stays dead-centre as it scales up.
 */
const scaleIn = keyframes`
	0% {
		opacity: 0;
		transform: translate(-50%, -50%) scale(0.82);
	}
	100% {
		opacity: 1;
		transform: translate(-50%, -50%) scale(1);
	}
`;

/* ─── Styled elements ───────────────────────────────────────────────────── */

/**
 * Full-viewport scrim — dims the page and blurs whatever sits behind the
 * dialog. A sibling of the panel rather than its parent, so a click anywhere
 * outside the panel lands here and closes the modal.
 */
export const StyledModalOverlay = styled.div`
	position: fixed;
	inset: 0;
	z-index: 999;
	background-color: color-mix(
		in srgb,
		${({theme}) => theme.colors.background} 90%,
		transparent
	);
	animation: ${fadeIn} 0.3s ease-out;
	backdrop-filter: blur(6px);
	-webkit-backdrop-filter: blur(6px);

	@media (prefers-reduced-motion: reduce) {
		animation: none;
	}
`;

/**
 * Centred column that positions the whole dialog. It holds the bordered panel
 * and, beneath it, the optional `footer` (captions, set navigation). The fade +
 * scale entrance lives here so panel and footer arrive as one.
 */
export const StyledModalRoot = styled.div`
	position: fixed;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	z-index: 1000;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 0.85rem;
	max-width: calc(100vw - 2rem);
	animation: ${scaleIn} 0.38s cubic-bezier(0.34, 1.56, 0.64, 1);

	@media (prefers-reduced-motion: reduce) {
		animation: none;
	}

	@media (max-width: 700px) {
		max-width: calc(100vw - 1rem);
		gap: 0.75rem;
	}
`;

/**
 * The bordered panel — the only surface the shell paints. It owns the gold
 * hairline, the salmon sheen and the bright top rule; `children` sit on it and
 * `className` is forwarded here so a page can size it.
 */
export const StyledModalPanel = styled.div`
	position: relative;
	padding: 1rem;
	background: linear-gradient(
		160deg,
		${({theme}) => theme.colors.surface} 0%,
		${({theme}) => theme.colors.surface} 30%,
		${({theme}) => theme.colors.surfaceRaised} 55%,
		${({theme}) => theme.colors.surfaceHigh} 75%,
		${({theme}) => theme.colors.surfaceHigh} 100%
	);
	border: 1px solid
		color-mix(in srgb, ${({theme}) => theme.colors.accent} 50%, transparent);
	border-radius: ${({theme}) => theme.radii.sm};
	box-shadow:
		${({theme}) => theme.shadows.lg},
		inset 0 1px 0
			color-mix(in srgb, ${({theme}) => theme.colors.accent} 15%, transparent),
		inset 0 -1px 0
			color-mix(in srgb, ${({theme}) => theme.colors.primary} 40%, transparent);
	overflow: hidden;

	/* Salmon sheen — a faint diagonal wash across the panel. */
	&::before {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(
			135deg,
			transparent 0%,
			color-mix(in srgb, ${({theme}) => theme.colors.accent} 4%, transparent)
				50%,
			transparent 100%
		);
		pointer-events: none;
	}

	/* Bright top rule — the panel's accent line. */
	&::after {
		content: '';
		position: absolute;
		top: 0;
		left: 10%;
		right: 10%;
		height: 2px;
		background: linear-gradient(
			90deg,
			transparent 0%,
			color-mix(in srgb, ${({theme}) => theme.colors.accent} 55%, transparent)
				30%,
			color-mix(in srgb, ${({theme}) => theme.colors.accent} 92%, transparent)
				50%,
			color-mix(in srgb, ${({theme}) => theme.colors.accent} 55%, transparent)
				70%,
			transparent 100%
		);
	}
`;

/**
 * Close button — pinned to the panel's top-right. Sized and rounded like the
 * gallery's zoom close so the two affordances read as one family.
 */
export const StyledModalClose = styled.button`
	position: absolute;
	top: 0.6rem;
	right: 0.6rem;
	z-index: 10;
	display: flex;
	align-items: center;
	justify-content: center;
	width: 2rem;
	height: 2rem;
	border: 1px solid
		color-mix(in srgb, ${({theme}) => theme.colors.accent} 40%, transparent);
	border-radius: ${({theme}) => theme.radii.round};
	background: color-mix(
		in srgb,
		${({theme}) => theme.colors.surface} 85%,
		transparent
	);
	color: ${({theme}) => theme.colors.accent};
	font-size: 0.85rem;
	line-height: 1;
	cursor: pointer;
	transition: all ${({theme}) => theme.transitions.base};

	&:hover {
		background: color-mix(
			in srgb,
			${({theme}) => theme.colors.accent} 18%,
			transparent
		);
		border-color: color-mix(
			in srgb,
			${({theme}) => theme.colors.accent} 80%,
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
