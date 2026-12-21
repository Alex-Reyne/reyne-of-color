import type {CSSProperties} from 'react';
import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import {BackToTop} from './BackToTop';

const tall: CSSProperties = {
	minHeight: '200vh',
	padding: '2rem',
	fontFamily: 'var(--font-body)',
	color: 'var(--color-text-muted)',
};

/**
 * A fixed back-to-top button that owns its own scroll listener, from
 * `@/components/ui`. Mount one per long page.
 */
const meta = {
	title: 'Components/BackToTop',
	component: BackToTop,
	tags: ['autodocs'],
	parameters: {
		layout: 'fullscreen',
		docs: {
			description: {
				component: [
					'A fixed back-to-top button that owns its own scroll listener, from',
					'`@/components/ui`. It reveals itself once the page has scrolled past',
					'`threshold` and scrolls smoothly back to the top when pressed.',
					'',
					'| Prop | Values | Notes |',
					'| --- | --- | --- |',
					'| `threshold` | number | scroll distance (px) before it appears (default `200`) |',
					'',
					'**One per page.** The gallery runs one so a visitor never has to thumb',
					'back up through a long grid.',
				].join('\n'),
			},
		},
	},
	argTypes: {
		threshold: {
			control: 'number',
			description: 'Scroll distance (px) past which the button appears.',
			table: {category: 'Behaviour', defaultValue: {summary: '200'}},
		},
	},
	args: {
		threshold: 200,
	},
} satisfies Meta<typeof BackToTop>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Scroll the canvas down to reveal the button. */
export const Default: Story = {
	render: args => (
		<div style={tall}>
			<p>Scroll down — the button fades in once you pass the threshold.</p>
			<BackToTop {...args} />
		</div>
	),
	parameters: {
		docs: {
			description: {
				story:
					'The button stays hidden until the page scrolls past `threshold`, then fades and slides up into the bottom-right corner. Pressing it scrolls smoothly to the top.',
			},
		},
	},
};
