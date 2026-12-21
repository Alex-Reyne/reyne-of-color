'use client';

import styled, {css} from 'styled-components';

/* ─── Types ─────────────────────────────────────────────────────────────── */

/** Transient props ($-prefixed) are consumed here and never hit the DOM. */
export interface StyledBackToTopProps {
	$visible: boolean;
}

/* ─── Styled elements ───────────────────────────────────────────────────── */

/**
 * Fixed circular button, bottom-right. Hidden until the page has scrolled past
 * the threshold, then fades and slides up into place.
 */
export const StyledBackToTop = styled.button<StyledBackToTopProps>`
	position: fixed;
	bottom: 2rem;
	right: 2rem;
	z-index: 500;
	display: flex;
	align-items: center;
	justify-content: center;
	width: 2.75rem;
	height: 2.75rem;
	border: 1px solid
		color-mix(in srgb, ${({theme}) => theme.colors.accent} 45%, transparent);
	border-radius: ${({theme}) => theme.radii.round};
	background: color-mix(
		in srgb,
		${({theme}) => theme.colors.surface} 85%,
		transparent
	);
	color: ${({theme}) => theme.colors.accent};
	font-size: 1.3rem;
	line-height: 1;
	cursor: pointer;
	opacity: 0;
	pointer-events: none;
	transform: translateY(12px);
	box-shadow: ${({theme}) => theme.shadows.md};
	backdrop-filter: blur(4px);
	-webkit-backdrop-filter: blur(4px);
	transition:
		opacity 0.3s ease,
		transform 0.3s ease,
		background 0.2s ease,
		border-color 0.2s ease,
		box-shadow 0.2s ease;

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
		box-shadow:
			0 0 18px
				color-mix(in srgb, ${({theme}) => theme.colors.accent} 20%, transparent),
			${({theme}) => theme.shadows.lg};
		color: ${({theme}) => theme.colors.accentBright};
	}

	&:focus-visible {
		outline: 2px solid ${({theme}) => theme.colors.accent};
		outline-offset: 2px;
	}

	${({$visible}) =>
		$visible &&
		css`
			opacity: 1;
			pointer-events: auto;
			transform: translateY(0);
		`}

	@media (max-width: 420px) {
		bottom: 1.25rem;
		right: 1.25rem;
	}

	@media (prefers-reduced-motion: reduce) {
		transition: opacity 0.3s ease;
	}
`;
