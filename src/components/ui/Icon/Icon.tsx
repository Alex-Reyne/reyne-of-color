'use client';

import {addCollection} from '@iconify/react';
import type {CSSProperties} from 'react';
import {ICON_SETS} from '../icons/data';
import type {CuratedIconName} from '../icons/data';
import {StyledIcon} from './Icon.styles';

/**
 * Register the curated subsets once, when any Icon is imported. Only the icons
 * listed in `scripts/build-icons.mjs` are bundled — there is no runtime call to
 * the Iconify API, so nothing depends on a third party being up.
 */
ICON_SETS.forEach(data => addCollection(data));

export interface IconProps {
	/**
	 * Iconify name. Autocompletes to the curated set (`'lucide:sword'`,
	 * `'game-icons:crossed-swords'`, …) but any registered name works.
	 */
	icon: CuratedIconName | (string & {});
	/** Square size. Numbers are px; any CSS length works. */
	size?: number | string;
	/**
	 * Stroke weight for line-art sets. Defaults to 1.5 to match the mockups'
	 * thin line art; pass `null` to keep the artwork's own weight.
	 */
	strokeWidth?: number | null;
	/**
	 * Overrides `currentColor` for this icon only. Prefer letting the icon
	 * inherit the surrounding colour; this is for badges that sit outside the
	 * normal text flow.
	 */
	color?: string;
	/**
	 * Accessible name. Omit for decorative icons — the default, which marks the
	 * icon `aria-hidden` instead of announcing it.
	 */
	label?: string;
	className?: string;
	style?: CSSProperties;
}

/**
 * The single entry point for iconography.
 *
 * Prefer the named components from `@/components/ui` (`<Sword />`, `<Scroll />`,
 * `<Dice />`) — they are typo-proof and carry the licence provenance. Drop this
 * wrapper in directly when you need a name that has no component yet.
 */
export function Icon({
	icon,
	size = '1.25rem',
	strokeWidth = 1.5,
	color,
	label,
	className,
	style,
}: IconProps) {
	const decorative = label === undefined;

	return (
		<StyledIcon
			icon={icon}
			width={size}
			height={size}
			$strokeWidth={strokeWidth}
			className={className}
			/* `color` first, so an explicit `style` colour still wins. */
			style={color ? {color, ...style} : style}
			aria-hidden={decorative || undefined}
			aria-label={label}
			role={decorative ? undefined : 'img'}
		/>
	);
}
