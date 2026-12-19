import type {CSSProperties} from 'react';
import type {Decorator, Meta, StoryObj} from '@storybook/nextjs-vite';
import {Button} from '../Button';
import {Clipboard} from './Clipboard';

/* ─── Sample content ─────────────────────────────────────────────────────────
   The live contact address, so samples copy the real thing rather than a
   placeholder. */
const EMAIL = 'creativereyne@gmail.com';

/**
 * Stand-in for a rail `.link` skin, so the copy can be shown on a nav trigger.
 * The trigger carries the shared `.button-reset` class (from globals.css), so
 * this demo only has to describe the look.
 */
const railLinkCss = `
.demo-rail-link {
	font-family: var(--font-headline);
	font-size: 0.82rem;
	letter-spacing: 0.2em;
	text-transform: uppercase;
	transition: color 0.2s ease;
	color: #f5b3ae;
}
.demo-rail-link:hover {
	color: #ffd9d5;
}
`;

const withRailLink: Decorator = Story => (
	<>
		{/* eslint-disable-next-line react/no-danger */}
		<style>{railLinkCss}</style>
		<Story />
	</>
);

const row: CSSProperties = {
	display: 'flex',
	alignItems: 'center',
	gap: '2.5rem',
	padding: '3rem 1rem',
};

/**
 * Copy-to-clipboard wrapper. It adds behaviour only — a click writes `text` to
 * the clipboard and a tooltip confirms it — so you dress whatever element
 * already looks right and `Clipboard` just makes it copy. `text` is any string,
 * not only an address.
 */
const meta = {
	title: 'Components/Clipboard',
	component: Clipboard,
	tags: ['autodocs'],
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: [
					'Copy-to-clipboard wrapper from `@/components/ui`. It brings no',
					'styling of its own: wrap a `<Button>`, a rail `<button>`, or any',
					'other element and `Clipboard` only makes it copy on click. `text` is',
					'any string — an address, a discount code, a share link — so it stands',
					'in for every `mailto:` link and button on the site.',
					'',
					'| Prop | Values | Notes |',
					'| --- | --- | --- |',
					'| `text` | string | the string written to the clipboard |',
					'| `copiedLabel` | string | confirmation copy (default `Copied to clipboard`) |',
					'',
					'The wrapped element is the trigger: keep it keyboard-operable (a real',
					'`<button>`) and its own look, since `Clipboard` adds nothing visual.',
					'',
					'**Why copy, not `mailto:`.** A `mailto:` link bounces the visitor into a',
					'mail client they may not have configured — and loses their place on the',
					'page. Copying keeps them where they are and works on any device.',
					'',
					'**Fallback.** Uses the async Clipboard API where available and a hidden',
					'textarea + `execCommand` otherwise; the confirmation only appears when',
					'the copy actually succeeded.',
				].join('\n'),
			},
		},
	},
	argTypes: {
		text: {
			control: 'text',
			description: 'The string written to the clipboard.',
			table: {category: 'Content'},
		},
		copiedLabel: {
			control: 'text',
			description: 'Confirmation copy shown after a copy.',
			table: {category: 'Content'},
		},
		children: {
			control: false,
			description: 'The trigger element the copy hangs off.',
			table: {category: 'Content'},
		},
		className: {
			control: false,
			description: 'Class for the click target — layout only, never a skin.',
			table: {category: 'Appearance'},
		},
	},
	args: {
		text: EMAIL,
		copiedLabel: 'Email copied to clipboard',
		// Required prop, so every story must inherit it from the meta; each story
		// still supplies its own trigger inside `render`.
		children: 'Request a Commission',
	},
} satisfies Meta<typeof Clipboard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The lead CTA — a `<Button>` that copies the address on click. */
export const Default: Story = {
	render: args => (
		<Clipboard {...args}>
			<Button type='button' variant='primary' size='lg'>
				Request a Commission
			</Button>
		</Clipboard>
	),
	parameters: {
		docs: {
			description: {
				story:
					'Click the button to copy the address; the tooltip confirms it for two seconds. This is the `Request a Commission` CTA on the landing and commissions pages.',
			},
		},
	},
};

/** The same behaviour on a rail `<button>` — the footer / header Email link. */
export const RailTrigger: Story = {
	render: args => (
		<Clipboard {...args}>
			<button type='button' className='button-reset demo-rail-link'>
				Email
			</button>
		</Clipboard>
	),
	decorators: [withRailLink],
	parameters: {
		docs: {
			description: {
				story:
					'The wrapper does not care what it surrounds. Here it dresses a bare rail `<button>`: the placing page owns the `.link` look, `Clipboard` only adds the copy.',
			},
		},
	},
};

/** Not just an address — any string can be copied, e.g. a share link. */
export const CopyAnyText: Story = {
	args: {
		text: 'https://reyneofcolor.com/gallery?ref=share',
		copiedLabel: 'Link copied',
	},
	render: args => (
		<Clipboard {...args}>
			<Button type='button' variant='secondary' size='md'>
				Copy share link
			</Button>
		</Clipboard>
	),
	parameters: {
		docs: {
			description: {
				story:
					'`text` is a plain string, so the same component copies a share URL, a promo code, or anything else — set `copiedLabel` to match.',
			},
		},
	},
};

/** One behaviour, many looks — the button ladder plus the rail trigger. */
export const AllLooks: Story = {
	render: args => (
		<div style={row}>
			<Clipboard {...args}>
				<Button type='button' variant='primary' size='md'>
					Request a Commission
				</Button>
			</Clipboard>
			<Clipboard {...args}>
				<Button type='button' variant='secondary' size='md'>
					Request a Commission
				</Button>
			</Clipboard>
			<Clipboard {...args}>
				<button type='button' className='button-reset demo-rail-link'>
					Email
				</button>
			</Clipboard>
		</div>
	),
	decorators: [withRailLink],
	parameters: {
		docs: {
			description: {
				story:
					'`text`, `copiedLabel` and the click behaviour are identical across every look — the trigger element is the only thing that changes.',
			},
		},
	},
};
