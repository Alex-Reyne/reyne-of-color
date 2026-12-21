import type {CSSProperties, ReactNode} from 'react';
import type {Decorator, Meta, StoryObj} from '@storybook/nextjs-vite';
import {ContentBox} from './ContentBox';

/* ─── Sample content ──────────────────────────────────────────────────────────
   The box is a bare surface, so the samples fill it with a stand-in heading and
   copy styled the way a page would — serif title, muted body — echoing the
   commissions call-to-action the component was drawn from. */
const title: CSSProperties = {
	margin: 0,
	fontFamily: 'var(--font-headline)',
	fontSize: 'clamp(1.7rem, 3.4vw, 2.5rem)',
	fontWeight: 400,
	lineHeight: 1.15,
	color: 'var(--color-text)',
};

const copy: CSSProperties = {
	maxWidth: '520px',
	marginTop: '1.1rem',
	fontFamily: 'var(--font-body)',
	fontSize: '0.95rem',
	lineHeight: 1.8,
	color: 'rgba(237, 232, 226, 0.68)',
};

/**
 * The component owns its look; the page owns its width. Storybook's canvas is
 * full-bleed, so an unconstrained box stretches across the viewport. Samples
 * render inside a measured column (900px); opt out with `parameters.boxWidth`.
 */
const previewWidth: Decorator = (Story, context) => {
	const width = context.parameters.boxWidth;

	return (
		<div
			style={{
				width: width === null ? '100%' : `min(100%, ${width ?? 900}px)`,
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
	gap: '2rem',
};

const caption: CSSProperties = {
	marginTop: '0.6rem',
	fontFamily: 'var(--font-body)',
	fontSize: '0.62rem',
	letterSpacing: '0.08em',
	textTransform: 'uppercase',
	color: 'var(--color-text-muted)',
};

/** Stand-in contents so the box never reads as an empty panel. */
function SampleCopy(): ReactNode {
	return (
		<>
			<h2 style={title}>Ready to begin your project?</h2>
			<p style={copy}>
				Send a quick note with a few details and the reply comes back with
				availability and a tailored quote.
			</p>
		</>
	);
}

/**
 * The dark, halo-lit surface that closes a page or seats a summary. The
 * commissions page runs one at its foot for the request call-to-action.
 */
const meta = {
	title: 'Components/ContentBox',
	component: ContentBox,
	tags: ['autodocs'],
	decorators: [previewWidth],
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: [
					'The dark, halo-lit surface that closes a page or seats a summary,',
					'from `@/components/ui`. The commissions page runs one at its foot.',
					'',
					'| Prop | Values | Notes |',
					'| --- | --- | --- |',
					'| `accent` | `primary` · `accent` | oxblood halo (default) · salmon halo |',
					'| `as` | `div` · `section` · `aside` | element to render (default `div`) |',
					'',
					'**Bare container.** The box owns the surface — halo, hairline, corners',
					'and padding — and nothing inside it. Any grid or column layout can',
					'fill it; on the commissions page that is a two-column grid holding an',
					'invitation and a checklist.',
					'',
					'**Placement.** The component sets no width and no vertical margin. The',
					'placing page owns both, so a box in a measured column stays in it and',
					'a full-bleed section can stretch it edge to edge.',
				].join('\n'),
			},
		},
	},
	argTypes: {
		as: {
			control: 'inline-radio',
			options: ['div', 'section', 'aside'],
			description: 'Element to render; `section` when it labels a region.',
			table: {category: 'Appearance', defaultValue: {summary: 'div'}},
		},
		accent: {
			control: 'inline-radio',
			options: ['primary', 'accent'],
			description: 'Oxblood or salmon halo.',
			table: {category: 'Appearance', defaultValue: {summary: 'primary'}},
		},
		children: {
			control: false,
			description: 'Box contents — the placing page owns the inner layout.',
			table: {category: 'Content'},
		},
		'aria-labelledby': {
			control: 'text',
			description: 'Points at the heading that labels the box as a region.',
			table: {category: 'Behaviour'},
		},
	},
	args: {
		as: 'div',
		accent: 'primary',
	},
} satisfies Meta<typeof ContentBox>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The live case — a box seating a closing invitation. */
export const Default: Story = {
	render: args => (
		<ContentBox {...args}>
			<SampleCopy />
		</ContentBox>
	),
	parameters: {
		docs: {
			description: {
				story:
					'Reach for the box when a page needs a distinct closing surface — a call-to-action, a summary, a sign-off. The surface sets the content apart from the body copy around it while the contents stay yours to lay out.',
			},
		},
	},
};

/** Both halos, so the `accent` control can be compared side by side. */
export const Accents: Story = {
	render: args => {
		const other = args.accent === 'accent' ? 'primary' : 'accent';

		return (
			<div style={stack}>
				<figure style={{margin: 0}}>
					<ContentBox {...args}>
						<SampleCopy />
					</ContentBox>
					<figcaption style={caption}>{args.accent}</figcaption>
				</figure>
				<figure style={{margin: 0}}>
					<ContentBox {...args} accent={other}>
						<SampleCopy />
					</ContentBox>
					<figcaption style={caption}>{other}</figcaption>
				</figure>
			</div>
		);
	},
	parameters: {
		docs: {
			description: {
				story:
					'The first box is the `accent` arg and the second is its counterpart, so flipping the control swaps which halo is oxblood. `primary` is what the site uses; `accent` is for a box that should read as the highlight.',
			},
		},
	},
};

/** Rendered as a landmark — `as='section'` with a labelled heading. */
export const LabelledRegion: Story = {
	args: {as: 'section', 'aria-labelledby': 'content-box-title'},
	render: args => (
		<ContentBox {...args}>
			<h2 id='content-box-title' style={title}>
				Ready to begin your project?
			</h2>
			<p style={copy}>
				Send a quick note with a few details and the reply comes back with
				availability and a tailored quote.
			</p>
		</ContentBox>
	),
	parameters: {
		docs: {
			description: {
				story:
					"Pass `as='section'` and point `aria-labelledby` at the box's heading when the box is a landmark on the page — the commissions call-to-action does exactly this so assistive tech can jump straight to it.",
			},
		},
	},
};

/** Longer contents, wrapped inside the width a page gives the box. */
export const LongContent: Story = {
	render: args => (
		<ContentBox {...args}>
			<h2 style={title}>A summary that runs a little longer</h2>
			<p style={copy}>
				Every commission starts with a brief and a few reference photos.
				Tell us what you have in mind — the pieces, the scale and the finish
				you are after — and the quote comes back with the price per piece,
				the base treatment and the time it will take on the bench.
			</p>
			<p style={copy}>
				If a model needs printing or sourcing, that cost is rolled into the
				same quote, and a half deposit locks the slot once you approve it.
			</p>
		</ContentBox>
	),
	parameters: {
		docs: {
			description: {
				story:
					'The box grows with its contents. Because it sets no width of its own, the copy wraps inside whatever column the placing page provides — the commissions page caps it at the shared content width.',
			},
		},
	},
};
