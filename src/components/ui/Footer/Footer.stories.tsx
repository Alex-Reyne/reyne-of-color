import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import {Footer} from './Footer';

/**
 * Site footer from `@/components/ui`: the contact rail (Instagram / Email copy /
 * ReyneDrops), the copyright line, and the CC BY 3.0 icon credit that ships with
 * the game-icons set.
 *
 * It is a Server Component so the generated `ICON_CREDITS` stays on the server —
 * the credit line is driven by that array, so the wording cannot drift from what
 * is bundled. It takes no props; every value comes from site constants.
 */
const meta = {
	title: 'Components/Footer',
	component: Footer,
	tags: ['autodocs'],
	parameters: {
		layout: 'fullscreen',
		docs: {
			description: {
				component: [
					'Site footer from `@/components/ui`. Takes no props.',
					'',
					'- **Contact rail** — `NavLink` rails: external Instagram, a `Clipboard`',
					'  trigger, and external ReyneDrops.',
					'- **Copyright** — current year + the studio line.',
					'- **Icon credit** — rendered from `ICON_CREDITS` for the CC BY 3.0',
					'  game-icons set, which requires a visible attribution.',
				].join('\n'),
			},
		},
	},
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The full footer as the landing page renders it. */
export const Default: Story = {
	parameters: {
		docs: {
			description: {
				story: 'Every value is sourced from site constants, so there are no controls.',
			},
		},
	},
};
