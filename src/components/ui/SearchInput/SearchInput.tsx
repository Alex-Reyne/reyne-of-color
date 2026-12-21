'use client';

import type {ChangeEvent} from 'react';
import {
	StyledSearchClear,
	StyledSearchField,
	StyledSearchIcon,
	StyledSearchInput,
} from './SearchInput.styles';

export interface SearchInputProps {
	/** Current query — controlled by the page. */
	value: string;
	/** Fired with the next query on every keystroke and on clear. */
	onChange: (value: string) => void;
	/** Placeholder copy, e.g. "Search models…". */
	placeholder?: string;
	/** Accessible name for the field. */
	'aria-label'?: string;
	/** Forwarded to the wrapper for spacing only — never a skin. */
	className?: string;
}

/**
 * Iron & Ichor search field.
 *
 * A pill-shaped input with a leading magnifier and a clear affordance that
 * appears only once there is something to clear. It is fully controlled: the
 * page owns the query and receives every change, so the same field can drive a
 * live filter, a fetch or a form.
 */
export function SearchInput({
	value,
	onChange,
	placeholder,
	'aria-label': ariaLabel = 'Search',
	className,
}: SearchInputProps) {
	return (
		<StyledSearchInput className={className}>
			{/* Decorative — the field's own label names it. */}
			<StyledSearchIcon aria-hidden='true'>⌕</StyledSearchIcon>
			<StyledSearchField
				type='search'
				value={value}
				placeholder={placeholder}
				aria-label={ariaLabel}
				onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
			/>
			{value ? (
				<StyledSearchClear
					type='button'
					onClick={() => onChange('')}
					aria-label='Clear search'
				>
					✕
				</StyledSearchClear>
			) : null}
		</StyledSearchInput>
	);
}
