import {useState} from 'react';
import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import {FilterChips} from './FilterChips';

const ITEMS = [
	{key: 'all', label: 'All'},
	{key: 'competition-models', label: 'Competition'},
	{key: 'dark-souls', label: 'Dark Souls'},
	{key: 'display-models', label: 'Display Models'},
	{key: 'dnd-minis', label: 'D&D Minis'},
	{key: 'keycaps', label: 'Keycaps'},
];

/** Wrapper that owns the active key, so the chips can be toggled. */
function Controlled({initial = 'all'}: {initial?: string}) {
	const [active, setActive] = useState(initial);
	return (
		<FilterChips
			items={ITEMS}
			activeKey={active}
			onChange={setActive}
			aria-label='Filter by category'
		/>
	);
}

/**
 * A wrapping row of pill toggles exposed as a tablist, from `@/components/ui`.
 * Fully controlled — the page owns the active key.
 */
const meta = {
	title: 'Components/FilterChips',
	component: FilterChips,
	tags: ['autodocs'],
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: [
					'A wrapping row of pill toggles exposed as a tablist, from',
					'`@/components/ui`. Fully controlled: the page holds the active key and',
					'receives every selection. The gallery uses one row to narrow the grid.',
					'',
					'| Prop | Values | Notes |',
					'| --- | --- | --- |',
					'| `items` | `{key, label}[]` | the chips, in order |',
					'| `activeKey` | string | key of the active chip |',
					'| `onChange` | `(key) => void` | fired with the clicked chip key |',
					'| `aria-label` | string | accessible name for the group |',
					'',
					'**Accessibility.** The group is a `tablist` and each chip a `tab` with',
					'`aria-selected`, so a filter bar reads correctly to assistive tech.',
				].join('\n'),
			},
		},
	},
	argTypes: {
		items: {
			control: false,
			description: 'The chips, in order.',
			table: {category: 'Content'},
		},
		activeKey: {
			control: false,
			description: 'Key of the active chip.',
			table: {category: 'State'},
		},
		onChange: {
			control: false,
			description: 'Fired with the clicked chip key.',
			table: {category: 'Events'},
		},
		'aria-label': {
			control: 'text',
			description: 'Accessible name for the group.',
			table: {category: 'Behaviour'},
		},
	},
	args: {
		items: ITEMS,
		activeKey: 'all',
		onChange: () => {},
		'aria-label': 'Filter by category',
	},
} satisfies Meta<typeof FilterChips>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The live case — a category row with "All" active. */
export const Default: Story = {
	render: () => <Controlled />,
	parameters: {
		docs: {
			description: {
				story:
					'Clicking a chip moves the salmon fill and glow to it. The row wraps once the labels run out of width.',
			},
		},
	},
};

/** A non-default chip selected. */
export const ActiveSelection: Story = {
	render: () => <Controlled initial='dnd-minis' />,
	parameters: {
		docs: {
			description: {
				story:
					'The active chip wears the salmon fill, edge and a soft glow, so the current filter is legible at a glance.',
			},
		},
	},
};
