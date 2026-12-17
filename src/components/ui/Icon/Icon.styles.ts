'use client';

import {Icon as IconifyIcon} from '@iconify/react';
import styled, {css} from 'styled-components';

/** Transient props ($-prefixed) are consumed here and never hit the DOM. */
export interface StyledIconProps {
	/**
	 * Stroke weight forced onto line-art artwork. `null` leaves the set's own
	 * weight alone (solid sets have no strokes, so it is a no-op for them).
	 */
	$strokeWidth: number | null;
}

export const StyledIcon = styled(IconifyIcon)<StyledIconProps>`
	/* Never squeezed by a flex row, and seated on the text baseline so an icon
	   inside a label or button lines up with the words next to it. */
	flex: none;
	vertical-align: -0.125em;

	/* Lucide ships \`stroke-width="2"\` baked into the artwork as a presentation
	   attribute. CSS beats presentation attributes, so one token thins every
	   stroke — no per-icon rewriting and no second copy of the artwork. */
	${({$strokeWidth}) =>
		$strokeWidth !== null &&
		css`
			& [stroke-width] {
				stroke-width: ${$strokeWidth};
			}
		`}
`;
