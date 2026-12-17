'use client';

import type {ReactNode} from 'react';
import {StyledTooltip, StyledTooltipBubble} from './Tooltip.styles';
import type {TooltipPlacement} from './Tooltip.styles';

export type {TooltipPlacement} from './Tooltip.styles';

export interface TooltipProps {
	/** The hint revealed on hover / focus. Keep it to a short phrase. */
	label: ReactNode;
	/** Which side of the trigger the bubble floats on. */
	placement?: TooltipPlacement;
	/**
	 * Force the bubble open. Leave it undefined for the default hover / focus
	 * reveal; pass a boolean to drive it from state — the copy-to-clipboard
	 * confirmation does exactly this.
	 */
	open?: boolean;
	/**
	 * The trigger the hint belongs to — a link, a button, or a disabled label
	 * that must not navigate. The bubble is revealed on hover and when this
	 * element (or a child of it) takes keyboard focus.
	 */
	children: ReactNode;
}

/**
 * Hover / focus hint, used across the site for rails whose destination is not
 * built yet.
 *
 * Hover / focus by default and pure CSS — no JavaScript state — so it can
 * safely wrap a control that cannot be interacted with. It is `inline-flex`, so
 * wrapping a rail link never disturbs the surrounding flex or grid, and the
 * reveal drops its fade under `prefers-reduced-motion`.
 *
 * Pass `open` to take over visibility and drive the bubble from state; the
 * copy-to-clipboard confirmation does exactly this.
 */
export function Tooltip({
	label,
	placement = 'bottom',
	open,
	children,
}: TooltipProps) {
	return (
		<StyledTooltip>
			{children}
			<StyledTooltipBubble role='tooltip' $placement={placement} $open={open}>
				{label}
			</StyledTooltipBubble>
		</StyledTooltip>
	);
}
