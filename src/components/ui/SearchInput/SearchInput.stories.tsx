import {useState} from 'react';
import type {CSSProperties} from 'react';
import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import {SearchInput} from './SearchInput';

const fieldWidth: CSSProperties = {width: 'min(100%, 360px)'};

/** Wrapper that owns the query, so the field can be typed into. */
function Controlled({initial = ''}: {initial?: string}) {
	const [value, setValue] = useState(initial);
	return (
		<div style={fieldWidth}>
			<SearchInput
				value={value}
				onChange={setValue}
				placeholder='Search models…'
			/>
		</div>
	);
}

/**
 * A pill-shaped search field with a leading magnifier and a clear affordance,
 * from `@/components/ui`. Fully controlled — the page owns the query.
 */
const meta = {
	title: 'Components/SearchInput',
	component: SearchInput,
	tags: ['autodocs'],
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: [
					'A pill-shaped search field with a leading magnifier and a clear',
					'affordance, from `@/components/ui`. Fully controlled: the page owns the',
					'query and receives every change.',
					'',
					'| Prop | Values | Notes |',
					'| --- | --- | --- |',
					'| `value` | string | the current query (controlled) |',
					'| `onChange` | `(value) => void` | fired on every keystroke and on clear |',
					'| `placeholder` | string | placeholder copy |',
					'| `aria-label` | string | accessible name (default `Search`) |',
					'',
					'**Clear button.** The ✕ mounts only once the field holds a value, so an',
					'empty field stays uncluttered.',
				].join('\n'),
			},
		},
	},
	argTypes: {
		value: {
			control: false,
			description: 'Current query (controlled).',
			table: {category: 'State'},
		},
		onChange: {
			control: false,
			description: 'Fired with the next query.',
			table: {category: 'Events'},
		},
		placeholder: {
			control: 'text',
			description: 'Placeholder copy.',
			table: {category: 'Content'},
		},
		'aria-label': {
			control: 'text',
			description: 'Accessible name for the field.',
			table: {category: 'Behaviour', defaultValue: {summary: 'Search'}},
		},
	},
	args: {
		value: '',
		onChange: () => {},
		placeholder: 'Search models…',
	},
} satisfies Meta<typeof SearchInput>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The empty field. */
export const Default: Story = {
	render: () => <Controlled />,
	parameters: {
		docs: {
			description: {
				story:
					'An empty field shows only the magnifier — the clear button appears once you type.',
			},
		},
	},
};

/** A field holding a query, with the clear affordance visible. */
export const WithValue: Story = {
	render: () => <Controlled initial='Artorias' />,
	parameters: {
		docs: {
			description: {
				story:
					'With a value present the ✕ appears; pressing it fires `onChange` with an empty string.',
			},
		},
	},
};
