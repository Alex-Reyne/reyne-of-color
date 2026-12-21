import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import {Button, ButtonLink} from '../Button';
import {Hero} from './Hero';

/**
 * Full-bleed opening band from `@/components/ui`. It owns the artwork, the
 * legibility scrim and the copy column; pages only pass copy and CTAs.
 *
 * `align` switches the two layouts the site uses: a centred display band
 * (Home) and a left editorial banner (inner pages). `scrim` defaults to match
 * `align`, so most callers never set it.
 */
const meta = {
	title: 'Components/Hero',
	component: Hero,
	tags: ['autodocs'],
	parameters: {
		// The band bleeds edge to edge, so it needs the full viewport.
		layout: 'fullscreen',
		docs: {
			description: {
				component: [
					'Full-bleed opening band from `@/components/ui`.',
					'',
					'| Prop | Values | Notes |',
					'| --- | --- | --- |',
					'| `align` | `center` · `left` | display band · editorial banner |',
					'| `scrim` | `center` · `left` · `none` | defaults to match `align` |',
					'| `accentTitle` | `boolean` | italic salmon final line (pair with `<br>`) |',
					'| `titleAs` | `h1` · `h2` | heading level, defaults to `h1` |',
					'',
					'The artwork rides on the section as a custom property (`background` +',
					'`backgroundPosition`), so the crop can still shift per breakpoint. The',
					'scrim is a pseudo-element, so it layers over any image without washing',
					'the centrepiece out. Callers pass their own CTAs as `actions`.',
				].join('\n'),
			},
			// The band is full-bleed and tall, so it needs more than the default.
			story: {height: '700px'},
		},
	},
	argTypes: {
		background: {
			control: 'text',
			description: 'Full-bleed artwork path served from `/public`.',
			table: {category: 'Content'},
		},
		backgroundPosition: {
			control: 'text',
			description: 'CSS `background-position` focal point for the artwork.',
			table: {category: 'Layout'},
		},
		align: {
			control: 'inline-radio',
			options: ['center', 'left'],
			description: 'Centred display band or left editorial banner.',
			table: {category: 'Appearance', defaultValue: {summary: 'center'}},
		},
		accentTitle: {
			control: 'boolean',
			description: 'Emphasise the headline’s final line (italic salmon).',
			table: {category: 'Appearance', defaultValue: {summary: 'false'}},
		},
		scrim: {
			control: 'inline-radio',
			options: ['center', 'left', 'none'],
			description: 'Legibility scrim overlay. Omit to match `align`.',
			table: {category: 'Appearance', defaultValue: {summary: 'matches align'}},
		},
		eyebrow: {
			control: 'text',
			description: 'Uppercase kicker above the headline.',
			table: {category: 'Content'},
		},
		title: {
			control: 'text',
			description: 'Headline (a node — pass a `<br>` for the accent split).',
			table: {category: 'Content'},
		},
		titleAs: {
			control: 'inline-radio',
			options: ['h1', 'h2'],
			description: 'Heading level for the headline.',
			table: {category: 'Layout', defaultValue: {summary: 'h1'}},
		},
		titleId: {
			control: false,
			description: '`id` on the headline; the section points `aria-labelledby` at it.',
			table: {category: 'Behaviour'},
		},
		copy: {
			control: 'text',
			description: 'Supporting line under the headline.',
			table: {category: 'Content'},
		},
		actions: {
			control: false,
			description: 'CTA row — buttons, copy-email triggers, or a mix.',
			table: {category: 'Content'},
		},
	},
	args: {
		background: '/high-priestess.jpg',
		align: 'center',
		accentTitle: true,
		title: (
			<>
				Magic and Might,
				<br /> Painted to Life.
			</>
		),
		copy: 'Commission a custom piece, or browse the gallery of finished models by Alexander Reyne.',
	},
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The Home band — centred, accent headline and the two primary CTAs. */
export const Home: Story = {
	args: {
		actions: (
			<>
				<ButtonLink href='/gallery' variant='secondary' size='lg'>
					View the Gallery
				</ButtonLink>
				<ButtonLink href='/commissions' variant='primary' size='lg'>
					Explore Commissions
				</ButtonLink>
			</>
		),
	},
	parameters: {
		docs: {
			description: {
				story:
					'`align="center"` with `accentTitle` and a pair of `ButtonLink`s — exactly what the landing page renders.',
			},
		},
	},
};

/** The inner-page band — left-aligned, eyebrow, and an in-page CTA pair. */
export const Editorial: Story = {
	args: {
		background: '/display-feature-image.jpg',
		backgroundPosition: 'center 35%',
		align: 'left',
		accentTitle: false,
		eyebrow: 'Commissions',
		titleId: 'commissions-title',
		title: 'Custom Painting Services',
		copy: 'Miniatures, display pieces, and collector objects painted to order. Check rates and scope before sending your brief.',
		actions: (
			<>
				<Button
					type='button'
					variant='primary'
					size='lg'
					onClick={() => {
						/* pages scroll to their own intake CTA */
					}}
				>
					Start Your Request
				</Button>
				<ButtonLink href='#starting-prices' variant='secondary' size='lg'>
					Jump to Rates
				</ButtonLink>
			</>
		),
	},
	parameters: {
		docs: {
			description: {
				story:
					'`align="left"` swaps to the editorial banner: crimson rule, eyebrow, and a left-fading scrim that keeps the artwork crisp on the right.',
			},
		},
	},
};

/** No CTA row and no scrim — a bare headline band for drop-in use. */
export const Minimal: Story = {
	args: {
		scrim: 'none',
		accentTitle: false,
		title: 'Painted to Order',
		copy: 'A quiet band with no scrim and no actions.',
		actions: undefined,
	},
	parameters: {
		docs: {
			description: {
				story:
					'`scrim="none"` and no `actions`, so only the artwork and copy column render.',
			},
		},
	},
};

/** Long title and copy — checks the copy column wraps without overflowing. */
export const LongContent: Story = {
	args: {
		accentTitle: false,
		title: (
			<>
				Display-Grade Miniatures,
				<br /> Collectibles and Bespoke Objects.
			</>
		),
		copy: 'A longer supporting line that keeps going so the measured column and its letter-spacing can be checked at their widest, wrapping to several lines without crowding the CTAs below.',
		actions: (
			<ButtonLink href='/commissions' variant='primary' size='lg'>
				Start a Project
			</ButtonLink>
		),
	},
	parameters: {
		docs: {
			description: {
				story:
					'The headline and copy at their longest — verify the `max-width` columns wrap cleanly.',
			},
		},
	},
};
