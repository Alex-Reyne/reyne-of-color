'use client';

import {StyledFilterChip, StyledFilterChips} from './FilterChips.styles';

/** One filter option — a stable key and the label shown on the chip. */
export interface FilterChipItem {
	key: string;
	label: string;
}

export interface FilterChipsProps {
	/** The chips, in order. */
	items: readonly FilterChipItem[];
	/** Key of the active chip. */
	activeKey: string;
	/** Fired with the clicked chip's key. */
	onChange: (key: string) => void;
	/** Accessible name for the group. */
	'aria-label'?: string;
	/** Forwarded to the group for spacing only — never a skin. */
	className?: string;
}

/**
 * Iron & Ichor filter chips.
 *
 * A wrapping row of pill toggles exposed as a tablist, so a filter bar reads
 * correctly to assistive tech. Fully controlled: the page holds the active key
 * and receives every selection. The gallery uses one row to narrow the grid by
 * category.
 */
export function FilterChips({
	items,
	activeKey,
	onChange,
	'aria-label': ariaLabel,
	className,
}: FilterChipsProps) {
	return (
		<StyledFilterChips
			className={className}
			role='tablist'
			aria-label={ariaLabel}
		>
			{items.map(item => (
				<StyledFilterChip
					key={item.key}
					type='button'
					role='tab'
					$active={item.key === activeKey}
					aria-selected={item.key === activeKey}
					onClick={() => onChange(item.key)}
				>
					{item.label}
				</StyledFilterChip>
			))}
		</StyledFilterChips>
	);
}
