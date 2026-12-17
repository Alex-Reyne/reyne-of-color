import type {CSSProperties} from 'react';
import type {Decorator, Meta, StoryObj} from '@storybook/nextjs-vite';
import {Notification} from './Notification';

/* ─── Sample copy ────────────────────────────────────────────────────────────
   The live note from the landing page's commissions section, so samples read
   like real content rather than lorem ipsum. */
const SCOPE_NOTE =
	'We paint one-off pieces and small sets of two to six figures. Whole armies are not something we take on.';

/**
 * The component owns its look; the page owns its placement. Storybook's canvas
 * is full-bleed, so an unconstrained note stretches across the viewport and the
 * copy never wraps the way it does on the site. Samples render inside the width
 * the landing page gives it (760px); opt out with `parameters.noteWidth: null`.
 */
const previewWidth: Decorator = (Story, context) => {
	const width = context.parameters.noteWidth;

	return (
		<div
			style={{
				width: width === null ? '100%' : `min(100%, ${width ?? 760}px)`,
				margin: '0 auto',
			}}
		>
			<Story />
		</div>
	);
};

const stack: CSSProperties = {
	display: 'flex',
	flexDirection: 'column',
	gap: '1.75rem',
};

const caption: CSSProperties = {
	marginTop: '0.6rem',
	fontFamily: 'var(--font-body)',
	fontSize: '0.62rem',
	letterSpacing: '0.08em',
	textTransform: 'uppercase',
	color: 'var(--color-text-muted)',
};

/**
 * A short aside for content that belongs beside a section but is not a card:
 * scope limits, caveats, waiting-list notices. The landing page runs one under
 * the commissions row.
 */
const meta = {
	title: 'Components/Notification',
	component: Notification,
	tags: ['autodocs'],
	decorators: [previewWidth],
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: [
					'Quiet note primitive from `@/components/ui`. One rail, one surface,',
					'one size of copy — deliberately not a banner or a toast.',
					'',
					'| Prop | Values | Notes |',
					'| --- | --- | --- |',
					'| `accent` | `primary` · `accent` | oxblood rail (default) · salmon rail |',
					'| `label` | any node | uppercase, letter-spaced lead-in (`Please note`) |',
					'',
					'**Placement** — the component owns its look; the page owns the box it',
					'sits in. The landing page sets `max-width: 760px` for a readable line',
					'length plus the `margin-top` that seats it under the card row, so no',
					'page re-skins the note itself.',
					'',
					'**Copy** — `children` are inline, so a link or `<strong>` is fine. When',
					'`label` is set the component keeps a real space between it and the copy,',
					'which keeps screen readers and copy-paste from running the two together.',
					'',
					"**Accessibility** — the root is a `<p>`. Opt into `role='note'` for a",
					"parenthetic aside, or `role='status'` for a note that appears in",
					'response to something the visitor just did.',
				].join('\n'),
			},
		},
	},
	argTypes: {
		label: {
			control: 'text',
			description: 'Lead-in micro-label; empty renders copy only.',
			table: {category: 'Content'},
		},
		children: {
			control: 'text',
			description: 'The note — inline copy.',
			table: {category: 'Content'},
		},
		accent: {
			control: 'inline-radio',
			options: ['primary', 'accent'],
			description: 'Oxblood or salmon rail.',
			table: {category: 'Appearance', defaultValue: {summary: 'primary'}},
		},
		role: {
			control: false,
			description: "`note` for an aside, `status` for a live region.",
			table: {category: 'Behaviour'},
		},
		'aria-label': {
			control: 'text',
			description: 'Only needed when the note has no readable lead-in.',
			table: {category: 'Behaviour'},
		},
	},
	args: {
		label: 'Please note',
		accent: 'primary',
		children: SCOPE_NOTE,
	},
} satisfies Meta<typeof Notification>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The live note — a scope limit under the commissions row. */
export const Default: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'Reach for the note when a section needs a rider: what is *not* on offer, how the waitlist runs, what a quote excludes. Keep it to a sentence or two — anything longer wants its own section.',
			},
		},
	},
};

/** No label — the copy carries the message on its own. */
export const CopyOnly: Story = {
	args: {label: undefined},
	parameters: {
		docs: {
			description: {
				story:
					'Drop `label` when the sentence stands on its own; the rail and the surface still set it apart from the body copy around it.',
			},
		},
	},
};

/** Both rails, so the `accent` control can be compared side by side. */
export const Accents: Story = {
	render: args => {
		const other = args.accent === 'accent' ? 'primary' : 'accent';

		return (
			<div style={stack}>
				<figure style={{margin: 0}}>
					<Notification {...args} />
					<figcaption style={caption}>{args.accent}</figcaption>
				</figure>
				<figure style={{margin: 0}}>
					<Notification {...args} accent={other} />
					<figcaption style={caption}>{other}</figcaption>
				</figure>
			</div>
		);
	},
	parameters: {
		docs: {
			description: {
				story:
					'The first note is the `accent` arg and the second is its counterpart, so flipping the control swaps which rail is oxblood. `primary` is what the site uses; `accent` is for the one note in a group that carries the real caveat.',
			},
		},
	},
};

/** Longer copy, wrapped inside the width a page gives the note. */
export const LongCopy: Story = {
	args: {
		children:
			'Every commission starts with a brief and a few reference photos. Tell us what you have in mind — the pieces, the scale and the finish you are after — and the quote comes back with the price per piece, the base treatment and the time it will take on the bench.',
	},
	parameters: {
		docs: {
			description: {
				story:
					'Sample copy, longer than the note the site actually runs. It wraps inside whatever width the placing page sets — the landing page caps it at `760px` — so the line length stays readable instead of running the full width of a wide section.',
			},
		},
	},
};
