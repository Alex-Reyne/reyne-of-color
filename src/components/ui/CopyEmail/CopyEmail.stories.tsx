import type {CSSProperties} from 'react';
import type {Decorator, Meta, StoryObj} from '@storybook/nextjs-vite';
import {CopyEmail} from './CopyEmail';

/* ─── Sample content ─────────────────────────────────────────────────────────
   The live contact address, so samples copy the real thing rather than a
   placeholder. */
const EMAIL = 'creativereyne@gmail.com';

/**
 * Stand-in for the rail `.link` skin a page passes through `className` — the
 * reset in `CopyEmail.styles.ts` is what lets an external class dress the
 * trigger without the button's UA chrome fighting it.
 */
const railLinkCss = `
.demo-rail-link {
	color: #f5b3ae;
	font-family: var(--font-headline);
	font-size: 0.82rem;
	letter-spacing: 0.2em;
	text-transform: uppercase;
	transition: color 0.2s ease;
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
 * Copy-to-clipboard trigger. A click writes the address to the clipboard and
 * confirms it with a tooltip — the site uses it in place of every `mailto:`.
 */
const meta = {
	title: 'Components/CopyEmail',
	component: CopyEmail,
	tags: ['autodocs'],
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: [
					'Copy-to-clipboard trigger from `@/components/ui`. A click writes the',
					'address to the clipboard and confirms it with a tooltip — it stands in',
					'for every `mailto:` link and button on the site.',
					'',
					'| Prop | Values | Notes |',
					'| --- | --- | --- |',
					'| `variant` | `primary` · `secondary` · `link` | Button look, or a bare rail trigger |',
					'| `size` | `sm` · `md` · `lg` | Button height (`link` ignores it) |',
					'| `email` | string | address written to the clipboard |',
					'| `copiedLabel` | string | confirmation copy (default `Email copied to clipboard`) |',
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
		children: {
			control: 'text',
			description: 'Trigger label.',
			table: {category: 'Content'},
		},
		email: {
			control: 'text',
			description: 'Address written to the clipboard.',
			table: {category: 'Content'},
		},
		copiedLabel: {
			control: 'text',
			description: 'Confirmation copy shown after a copy.',
			table: {category: 'Content'},
		},
		variant: {
			control: 'inline-radio',
			options: ['primary', 'secondary', 'link'],
			description: 'Button look, or a bare rail trigger.',
			table: {category: 'Appearance', defaultValue: {summary: 'primary'}},
		},
		size: {
			control: 'inline-radio',
			options: ['sm', 'md', 'lg'],
			description: 'Button height; ignored by `link`.',
			table: {category: 'Appearance', defaultValue: {summary: 'md'}},
		},
		className: {
			control: false,
			description: 'Forwarded to the trigger — the rail skin lives here.',
			table: {category: 'Appearance'},
		},
	},
	args: {
		email: EMAIL,
		variant: 'primary',
		size: 'lg',
		copiedLabel: 'Email copied to clipboard',
		children: 'Request a Commission',
	},
} satisfies Meta<typeof CopyEmail>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The lead CTA — a primary button that copies the address on click. */
export const Default: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'Click the button to copy the address; the tooltip confirms it for two seconds. This is the `Request a Commission` CTA on the landing page and the commissions page.',
			},
		},
	},
};

/** The rail skin — a bare trigger the page dresses with its own `.link` class. */
export const LinkVariant: Story = {
	args: {variant: 'link', className: 'demo-rail-link', children: 'Email'},
	decorators: [withRailLink],
	parameters: {
		docs: {
			description: {
				story:
					'`variant` is `link` for the header and footer Email rails. The label keeps the placing page\'s `.link` styling (passed through `className`); `CopyEmail` only resets the button chrome the skin should not have to clear.',
			},
		},
	},
};

/** All three looks side by side — the button ladder plus the rail trigger. */
export const Variants: Story = {
	render: args => (
		<div style={row}>
			<CopyEmail {...args} variant='primary' />
			<CopyEmail {...args} variant='secondary' size='md' />
			<CopyEmail
				{...args}
				variant='link'
				className='demo-rail-link'
				children='Email'
			/>
		</div>
	),
	decorators: [withRailLink],
	parameters: {
		docs: {
			description: {
				story:
					'`primary` and `secondary` reuse the `<Button>` look for CTAs; `link` is the bare rail trigger. `email`, `copiedLabel` and the click behaviour are identical across all three.',
			},
		},
	},
};
