'use client';

import styled, {css} from 'styled-components';

/* ─── Types ─────────────────────────────────────────────────────────────── */

/** Which side of the trigger the bubble floats on. */
export type TooltipPlacement = 'top' | 'bottom';

/** Transient props ($-prefixed) are consumed here and never hit the DOM. */
export interface StyledTooltipBubbleProps {
	$placement: TooltipPlacement;
	/**
	 * Controlled visibility. Omit it for the default hover / focus reveal; pass
	 * a boolean to force the bubble open (a "copied" confirmation does this).
	 */
	$open?: boolean;
}

/* ─── Designs ───────────────────────────────────────────────────────────── */

/**
 * Where the bubble sits, plus the off-axis nudge its reveal animates from.
 * The reveal rule resets the transform to `translateX(-50%)`, so the tip slides
 * straight in rather than fading on the spot.
 */
const placementStyles = {
	top: css`
		bottom: 100%;
		margin-bottom: 0.6rem;
		transform: translateX(-50%) translateY(0.4rem);
	`,
	bottom: css`
		top: 100%;
		margin-top: 0.6rem;
		transform: translateX(-50%) translateY(-0.4rem);
	`,
};

/* ─── Styled elements ───────────────────────────────────────────────────── */

/**
 * Positioning shell. `inline-flex` so it slots into a nav rail without
 * disturbing that rail's layout, and `relative` so the bubble measures against
 * the trigger it wraps.
 */
export const StyledTooltip = styled.span`
	position: relative;
	display: inline-flex;
	align-items: center;
`;

/**
 * The bubble itself — centred over the trigger and hidden until hover or focus.
 * `visibility` (not just `opacity`) keeps a closed tip out of the accessibility
 * tree, and `pointer-events: none` stops it stealing the hover that reveals it.
 */
export const StyledTooltipBubble = styled.span<StyledTooltipBubbleProps>`
	position: absolute;
	left: 50%;
	z-index: 30;
	width: max-content;
	max-width: 16rem;
	padding: 0.55rem 0.8rem;
	border: 1px solid ${({theme}) => theme.colors.borderStrong};
	border-radius: ${({theme}) => theme.radii.sm};
	background-color: ${({theme}) => theme.colors.surfaceHigh};
	box-shadow: ${({theme}) => theme.shadows.md};
	color: ${({theme}) => theme.colors.text};
	font-family: ${({theme}) => theme.fonts.body};
	font-size: 0.68rem;
	font-weight: 400;
	letter-spacing: 0.06em;
	line-height: 1.5;
	text-align: center;
	/* Reset the trigger's caps/letter-spacing — the hint reads as a sentence. */
	text-transform: none;
	white-space: normal;
	opacity: 0;
	visibility: hidden;
	pointer-events: none;
	transition:
		opacity 0.16s ease,
		transform 0.16s ease,
		visibility 0.16s ease;

	${({$placement}) => placementStyles[$placement]}

	/* Hover / focus reveal — only while visibility is uncontrolled. */
	${({$open}) =>
		$open === undefined
			? css`
					${StyledTooltip}:hover &,
					${StyledTooltip}:focus-within & {
						opacity: 1;
						visibility: visible;
						transform: translateX(-50%);
					}
				`
			: null}

	/* Controlled open — the trigger's state drives this. */
	${({$open}) =>
		$open
			? css`
					opacity: 1;
					visibility: visible;
					transform: translateX(-50%);
				`
			: null}

	@media (prefers-reduced-motion: reduce) {
		transition: none;
	}
`;
