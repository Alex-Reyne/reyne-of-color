import type {CSSProperties} from 'react';
import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import {Sword} from '../icons';
import {Button, ButtonLink} from './Button';

const row: CSSProperties = {
	display: 'flex',
	flexWrap: 'wrap',
	alignItems: 'center',
	gap: '1rem',
};

const SIZES = ['sm', 'md', 'lg'] as const;

/** Marks the value a ladder story's arg is currently set to. */
const activeMark: CSSProperties = {
	outline: '1px dashed var(--color-accent)',
	outlineOffset: '0.6rem',
};

const caption: CSSProperties = {
	marginTop: '0.75rem',
	fontFamily: 'var(--font-body)',
	fontSize: '0.62rem',
	letterSpacing: '0.08em',
	textTransform: 'uppercase',
	color: 'var(--color-text-muted)',
};

/**
 * `Button` renders a `<button>`; `ButtonLink` renders the *same* design as a
 * Next.js `<Link>` (shared `buttonStyles`), so navigation stays client-side.
 *
 * The component owns its whole look: `variant` picks the treatment, `size` the
 * box. Pages only place it — the landing page adds a single `justify-self` rule
 * for the header CTA, and nothing re-skins a button from page CSS.
 */
const meta = {
	title: 'Components/Button',
	component: Button,
	tags: ['autodocs'],
	parameters: {
		docs: {
			description: {
				component: [
					'Call-to-action primitive from `@/components/ui`. The component owns',
					'its entire look — pages only place it.',
					'',
					'| Prop | Values | Where it is used |',
					'| --- | --- | --- |',
					'| `variant` | `primary` · `secondary` | filled oxblood CTA · outlined hairline |',
					'| `size` | `sm` · `md` · `lg` | header CTA · default · hero CTAs |',
					'',
					'`primary` is oxblood with the salmon label and brightens on hover.',
					'`secondary` is a hairline box that turns salmon on hover. Both keep the',
					'serif, letter-spaced caps of the mockups, and share one `css` block with',
					'`ButtonLink`, so a `<button>` and its `<Link>` twin never drift apart.',
					'',
					'`ButtonLink` takes the same `variant` / `size` props plus every',
					'`next/link` prop (`href`, `prefetch`, …).',
				].join('\n'),
			},
		},
	},
	argTypes: {
		variant: {
			control: 'inline-radio',
			options: ['primary', 'secondary'],
			description: 'Visual treatment.',
			table: {category: 'Appearance', defaultValue: {summary: 'primary'}},
		},
		size: {
			control: 'inline-radio',
			options: ['sm', 'md', 'lg'],
			description: 'Control height / padding.',
			table: {category: 'Appearance', defaultValue: {summary: 'md'}},
		},
		children: {
			control: 'text',
			description: 'Button label.',
			table: {category: 'Content'},
		},
		disabled: {
			control: 'boolean',
			description: 'Native disabled state.',
			table: {category: 'State'},
		},
		onClick: {
			action: 'clicked',
			description: 'Click handler (logged in the Actions panel).',
			table: {category: 'Events'},
		},
	},
	args: {
		children: 'Request a Commission',
		variant: 'primary',
		size: 'md',
		disabled: false,
	},
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default state — oxblood fill with the salmon label. */
export const Primary: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'Filled oxblood with the salmon label; hover brightens to `primaryBright` / `accentBright`.',
			},
		},
	},
};

/** `variant` plus its counterpart, so both treatments stay visible while every
    other prop stays live in the Controls panel. */
export const Variants: Story = {
	render: args => (
		<div style={row}>
			<Button {...args} />
			<Button
				{...args}
				variant={args.variant === 'primary' ? 'secondary' : 'primary'}
			/>
		</div>
	),
	parameters: {
		docs: {
			description: {
				story:
					'The first button is the `variant` arg and the second is its counterpart, so flipping the control swaps which one is filled. Label, size and disabled apply to both.',
			},
		},
	},
};

/** The size ladder; the dashed marker follows the `size` arg. */
export const Sizes: Story = {
	render: ({size, ...args}) => (
		<div style={row}>
			{SIZES.map(ladderSize => (
				<figure key={ladderSize} style={{margin: 0, textAlign: 'center'}}>
					<div style={ladderSize === size ? activeMark : undefined}>
						<Button {...args} size={ladderSize} />
					</div>
					<figcaption style={caption}>{ladderSize}</figcaption>
				</figure>
			))}
		</div>
	),
	parameters: {
		docs: {
			description: {
				story:
					'The ladder is fixed; the marker tracks the `size` arg. `variant`, `children` and `disabled` apply to all three.',
			},
		},
	},
};

/** `ButtonLink` — identical design, Next.js client-side navigation. */
export const Link: Story = {
	args: {children: 'View the Gallery'},
	// `Button`'s DOM handler types are button-typed, so the shared design props are
	// passed explicitly rather than spread.
	render: ({variant, size, children}) => (
		<ButtonLink href='/gallery' variant={variant} size={size}>
			{children}
		</ButtonLink>
	),
	parameters: {
		controls: {exclude: ['disabled', 'onClick']},
		docs: {
			description: {
				story:
					'Renders a `<Link>` with the same design. The destination is fixed at `/gallery` for the sample; `disabled` and `onClick` are excluded because a link has no disabled state and its handler is anchor-typed.',
			},
		},
	},
};

/** Dimmed and inert — hover styles are suppressed while disabled. */
export const Disabled: Story = {
	args: {disabled: true},
};

/** Slotted label: an icon followed by the editable `children`. */
export const WithIcon: Story = {
	args: {children: 'Request a Commission'},
	render: args => (
		<Button {...args}>
			<Sword size='1em' />
			{args.children}
		</Button>
	),
};
