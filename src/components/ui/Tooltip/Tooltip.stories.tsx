import {useState} from 'react';
import type {CSSProperties} from 'react';
import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import {Tooltip} from './Tooltip';

/* ─── Sample content ─────────────────────────────────────────────────────────
   The message the site actually ships, plus a rail link to hang it on, so the
   samples read like the real nav rather than lorem ipsum. */
const UNDER_CONSTRUCTION =
	'This part of the website is still under construction';

/** A stand-in for a rail label whose destination is not built yet. */
const disabledTrigger: CSSProperties = {
	color: 'var(--color-text-muted)',
	fontFamily: 'var(--font-headline)',
	fontSize: '0.82rem',
	letterSpacing: '0.2em',
	textTransform: 'uppercase',
	cursor: 'not-allowed',
};

/** An ordinary, working rail link — the trigger the hint wraps here. */
const liveTrigger: CSSProperties = {
	fontFamily: 'var(--font-headline)',
	fontSize: '0.82rem',
	letterSpacing: '0.2em',
	textTransform: 'uppercase',
};

/** Side-by-side frame for the placement comparison. */
const row: CSSProperties = {
	display: 'flex',
	alignItems: 'center',
	gap: '4rem',
	padding: '3rem 1rem',
};

/** Toggle wrapper for the controlled story — state drives `open`, a click flips it. */
function ControlledTrigger() {
	const [open, setOpen] = useState(false);

	return (
		<Tooltip label='Email copied to clipboard' placement='top' open={open}>
			<button type='button' style={liveTrigger} onClick={() => setOpen(o => !o)}>
				Toggle hint
			</button>
		</Tooltip>
	);
}

/**
 * Minimal hover / focus hint. Wrap any trigger — a link, a button, or a disabled
 * label that must not navigate — and pass the copy via `label`.
 */
const meta = {
	title: 'Components/Tooltip',
	component: Tooltip,
	tags: ['autodocs'],
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: [
					'Pure-CSS hover / focus hint from `@/components/ui`.',
					'',
					'| Prop | Values | Notes |',
					'| --- | --- | --- |',
					'| `label` | any node | the hint revealed on hover / focus |',
					'| `placement` | `top` · `bottom` | which side the bubble floats on |',
					'| `open` | boolean | controlled visibility (omit for hover / focus) |',
					'',
					'**No JavaScript state.** The bubble is revealed with `:hover` and',
					'`:focus-within`, so it works even around a control that cannot be',
					'interacted with — the site uses it to explain nav links whose page',
					'is not built yet.',
					'',
					'**Layout-safe.** The wrapper is `inline-flex`, so wrapping a rail link',
					'never disturbs the surrounding flex or grid.',
					'',
					'**Motion.** The fade is dropped under `prefers-reduced-motion`; the',
					'bubble simply appears.',
				].join('\n'),
			},
		},
	},
	argTypes: {
		label: {
			control: 'text',
			description: 'Hint copy revealed on hover / focus.',
			table: {category: 'Content'},
		},
		placement: {
			control: 'inline-radio',
			options: ['top', 'bottom'],
			description: 'Which side of the trigger the bubble floats on.',
			table: {category: 'Appearance', defaultValue: {summary: 'bottom'}},
		},
		open: {
			control: false,
			description: 'Force the bubble open; unset keeps the hover / focus reveal.',
			table: {category: 'Behaviour', defaultValue: {summary: 'undefined'}},
		},
		children: {
			control: 'text',
			description: 'The trigger the hint wraps.',
			table: {category: 'Content'},
		},
	},
	args: {
		label: UNDER_CONSTRUCTION,
		placement: 'bottom',
		children: 'Vault',
	},
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The live case — a disabled rail link with the under-construction hint. */
export const Default: Story = {
	render: ({children, ...args}) => (
		<Tooltip {...args}>
			<span style={disabledTrigger} aria-disabled='true'>
				{children}
			</span>
		</Tooltip>
	),
	parameters: {
		docs: {
			description: {
				story:
					'The rail link is muted and does not navigate; the hint explains why. Hover the label to reveal it. The same treatment wraps `/ledger` and `/vault` in the header and the two page rails.',
			},
		},
	},
};

/** Wrapping a working link — the hint can qualify any trigger. */
export const OnLink: Story = {
	args: {children: 'Commissions'},
	render: ({children, ...args}) => (
		<Tooltip {...args}>
			<span style={liveTrigger}>{children}</span>
		</Tooltip>
	),
	parameters: {
		docs: {
			description: {
				story:
					'A tooltip is not only for disabled controls — wrap any element to add a short qualifier when the label alone is ambiguous.',
			},
		},
	},
};

/** Both placements side by side, so the control can be compared. */
export const Placements: Story = {
	render: ({label, children}) => (
		<div style={row}>
			<Tooltip label={label} placement='top'>
				<span style={disabledTrigger} aria-disabled='true'>
					{children}
				</span>
			</Tooltip>
			<Tooltip label={label} placement='bottom'>
				<span style={disabledTrigger} aria-disabled='true'>
					{children}
				</span>
			</Tooltip>
		</div>
	),
	parameters: {
		docs: {
			description: {
				story:
					'`top` floats the bubble above the trigger, `bottom` (the default) below it. Pick whichever side has room — the site uses `bottom` because both rails sit high on the page.',
			},
		},
	},
};

/** Long copy, wrapping inside the bubble's max width. */
export const LongLabel: Story = {
	args: {
		label:
			'This section is still being painted — check back soon, or send a note and we will let you know the moment it is live.',
	},
	render: ({children, ...args}) => (
		<Tooltip {...args}>
			<span style={disabledTrigger} aria-disabled='true'>
				{children}
			</span>
		</Tooltip>
	),
	parameters: {
		docs: {
			description: {
				story:
					'Bubbles are capped at `16rem` and wrap multi-line, so keep the copy to a sentence. Anything longer belongs in the page, not a hover.',
			},
		},
	},
};

/** Visibility driven from state — the pattern the copy confirmation uses. */
export const Controlled: Story = {
	render: () => <ControlledTrigger />,
	parameters: {
		docs: {
			description: {
				story:
					'Pass `open` to take the bubble off hover and drive it from state. Click the trigger to toggle it; `CopyEmail` uses this to confirm a copy for two seconds.',
			},
		},
	},
};
