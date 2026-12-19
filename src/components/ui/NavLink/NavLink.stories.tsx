import type {CSSProperties} from 'react';
import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import {NavLink} from './NavLink';

const row: CSSProperties = {
	display: 'flex',
	flexWrap: 'wrap',
	alignItems: 'center',
	gap: '1.25rem',
};

/**
 * The rail link used by the navbar and footer. It owns its type skin
 * (serif, letter-spaced, uppercase, salmon on hover) and the `·` separator, so
 * neither rail has to duplicate them; layout stays with the placing section.
 */
const meta = {
	title: 'Components/NavLink',
	component: NavLink,
	tags: ['autodocs'],
	parameters: {
		docs: {
			description: {
				component: [
					'Small uppercase rail link from `@/components/ui`.',
					'',
					'| State | How | Result |',
					'| --- | --- | --- |',
					'| default | `href` | real `<a>` |',
					'| external | `external` | `target="_blank"` + `rel` |',
					'| disabled | `disabled` | muted, non-navigating, tooltip hint |',
					'| copy | `copy={email}` | copies the address via `Clipboard` |',
					'',
					'`separator` appends the `·` dot used between links in the footer rail.',
				].join('\n'),
			},
		},
	},
	argTypes: {
		href: {
			control: 'text',
			description: 'Destination — in-app route or external URL.',
			table: {category: 'Content'},
		},
		external: {
			control: 'boolean',
			description: 'Open in a new tab (adds `target` + `rel`).',
			table: {category: 'Behaviour', defaultValue: {summary: 'false'}},
		},
		separator: {
			control: 'boolean',
			description: 'Append the trailing `·` separator.',
			table: {category: 'Appearance', defaultValue: {summary: 'false'}},
		},
		disabled: {
			control: 'boolean',
			description: 'Muted, non-navigating rail with the under-construction hint.',
			table: {category: 'State', defaultValue: {summary: 'false'}},
		},
		copy: {
			control: 'text',
			description: 'Copy this address on click instead of navigating.',
			table: {category: 'Behaviour'},
		},
		onClick: {
			action: 'clicked',
			description: 'Click handler (logged in the Actions panel).',
			table: {category: 'Events'},
		},
		children: {
			control: 'text',
			description: 'Link label.',
			table: {category: 'Content'},
		},
	},
	args: {
		href: '/gallery',
		children: 'Gallery',
		external: false,
		separator: false,
		disabled: false,
	},
} satisfies Meta<typeof NavLink>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A real in-app rail — salmon on hover. */
export const Default: Story = {};

/** External destination — opens in a new tab. */
export const External: Story = {
	args: {href: 'https://reynedrops.ca', external: true, children: 'ReyneDrops'},
	parameters: {
		docs: {
			description: {
				story: '`external` adds `target="_blank"` and the `rel` guard.',
			},
		},
	},
};

/** Destination not built yet — muted, inert, with the under-construction hint. */
export const Disabled: Story = {
	args: {disabled: true, href: undefined, children: 'Ledger'},
	parameters: {
		docs: {
			description: {
				story:
					'`disabled` drops the anchor, mutes the label and wraps it in the `Tooltip` hint.',
			},
		},
	},
};

/** Copy-to-clipboard rail — the footer Email link. */
export const Copy: Story = {
	args: {copy: 'hello@reyneofcolor.com', href: undefined, children: 'Email'},
	parameters: {
		docs: {
			description: {
				story:
					'`copy` renders the label as a rail `<button>` wrapped in `Clipboard`, so the click copies the address instead of navigating.',
			},
		},
	},
};

/** The footer row — three rails with the `·` separator between them. */
export const FooterRail: Story = {
	args: {children: 'Instagram', href: 'https://instagram.com/reyne.of.color'},
	render: args => (
		<div style={row}>
			<NavLink {...args} external separator />
			<NavLink copy='hello@reyneofcolor.com' separator>
				Email
			</NavLink>
			<NavLink href='https://reynedrops.ca' external>
				ReyneDrops
			</NavLink>
		</div>
	),
	parameters: {
		docs: {
			description: {
				story: 'How the footer composes three rails and the separator dots.',
			},
		},
	},
};
