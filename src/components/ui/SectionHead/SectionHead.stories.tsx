import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import {SectionHead} from './SectionHead';

/**
 * The block that opens a landing-page section: salmon eyebrow, serif headline
 * and muted copy. It owns its type skin and the 640px measure; the owning
 * `<section>` keeps the surrounding rhythm and points `aria-labelledby` at the
 * headline `id`.
 */
const meta = {
	title: 'Components/SectionHead',
	component: SectionHead,
	tags: ['autodocs'],
	parameters: {
		docs: {
			description: {
				component: [
					'Eyebrow / headline / copy block from `@/components/ui`.',
					'',
					'| Prop | Notes |',
					'| --- | --- |',
					'| `id` | lands on the `<h2>`, for the section’s `aria-labelledby` |',
					'| `eyebrow` | uppercase salmon kicker |',
					'| `title` | serif headline |',
					'| `copy` | muted supporting line |',
					'',
					'All four props are required. The block is capped at 640px so the copy',
					'line length stays readable.',
				].join('\n'),
			},
		},
	},
	argTypes: {
		id: {
			control: 'text',
			description: 'Heading `id` — the section’s `aria-labelledby` target.',
			table: {category: 'Behaviour'},
		},
		eyebrow: {
			control: 'text',
			description: 'Uppercase kicker above the headline.',
			table: {category: 'Content'},
		},
		title: {
			control: 'text',
			description: 'Section headline.',
			table: {category: 'Content'},
		},
		copy: {
			control: 'text',
			description: 'Supporting summary under the headline.',
			table: {category: 'Content'},
		},
	},
	args: {
		id: 'services',
		eyebrow: 'Commissions',
		title: 'Three ways to bring them to life',
		copy: 'Pick the scale that suits the piece — from a single tabletop hero to a competition-grade display model.',
	},
} satisfies Meta<typeof SectionHead>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The default block, as the Commissions band opens. */
export const Default: Story = {};

/** Longer copy — checks the 640px measure wraps without the headline crowding it. */
export const LongCopy: Story = {
	args: {
		title: 'Display-grade miniatures and collector objects painted to order',
		copy: 'A longer summary that runs on for a couple of lines so the measure and the type rhythm between the kicker, headline and copy can all be checked together at their widest.',
	},
	parameters: {
		docs: {
			description: {
				story: 'Headline and copy at their longest — verify the measure wraps cleanly.',
			},
		},
	},
};
