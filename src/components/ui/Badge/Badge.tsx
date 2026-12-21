'use client';

import type {HTMLAttributes, ReactNode} from 'react';
import {StyledBadge} from './Badge.styles';
import type {BadgeVariant} from './Badge.styles';

export type {BadgeVariant} from './Badge.styles';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
	/** Treatment — a quiet outline (default), a price tag, or the sold stamp. */
	variant?: BadgeVariant;
	/** Draw a line through the label and dim it — a price on a sold piece. */
	struck?: boolean;
	/** The label. */
	children: ReactNode;
}

/**
 * Iron & Ichor pill label.
 *
 * The small rounded tag used wherever a piece of metadata needs to stand apart
 * from body copy — the "Sold" stamp on a gallery card, the price in the
 * lightbox caption. Three variants cover the mockups: `sold` (oxblood stamp),
 * `price` (salmon tag) and `default` (quiet hairline).
 *
 * Pass `struck` to draw a line through a price once its piece has sold; the
 * gallery uses it on both the card and the lightbox caption so a sold price
 * reads the same in each.
 */
export function Badge({
	variant = 'default',
	struck = false,
	children,
	...rest
}: BadgeProps) {
	return (
		<StyledBadge $variant={variant} $struck={struck} {...rest}>
			{children}
		</StyledBadge>
	);
}
