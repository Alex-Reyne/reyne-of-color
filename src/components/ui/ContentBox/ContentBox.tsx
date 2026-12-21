'use client';

import type {HTMLAttributes, ReactNode} from 'react';
import {StyledContentBox} from './ContentBox.styles';
import type {ContentBoxAccent} from './ContentBox.styles';

export type {ContentBoxAccent} from './ContentBox.styles';

/** Attributes forwarded to the box's root element. */
export type ContentBoxRootAttributes = Pick<
	HTMLAttributes<HTMLElement>,
	'className' | 'id' | 'style' | 'aria-label' | 'aria-labelledby' | 'role'
>;

export interface ContentBoxProps extends ContentBoxRootAttributes {
	/**
	 * Element to render. Defaults to a plain `div` for a grouping; pass
	 * `section` when the box labels a region, or `aside` for a sidebar.
	 */
	as?: 'div' | 'section' | 'aside';
	/** Halo colour — oxblood (default) or the salmon highlight. */
	accent?: ContentBoxAccent;
	/** The box contents — the placing page owns the inner layout. */
	children?: ReactNode;
}

/**
 * Iron & Ichor content box.
 *
 * The dark, halo-lit surface that closes a page or seats a summary: the
 * commissions page runs one at its foot for the request call-to-action. It is a
 * bare container — it owns the surface (halo, hairline, corners, padding) and
 * nothing inside it, so any grid or column layout can fill it.
 *
 * The component owns its whole look; the page owns its width and vertical
 * rhythm. On the commissions page that means the shared `.content` column's
 * `max-width` — the box itself sets neither.
 */
export function ContentBox({
	as = 'div',
	accent = 'primary',
	children,
	...rest
}: ContentBoxProps) {
	return (
		<StyledContentBox as={as} $accent={accent} {...rest}>
			{children}
		</StyledContentBox>
	);
}
