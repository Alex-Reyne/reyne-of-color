import type {CSSProperties} from 'react';
import type {Decorator, Meta, StoryObj} from '@storybook/nextjs-vite';
import {Brush, DiceD20, MagicPotion} from '../icons';
import {Card} from './Card';

/* ─── Sample artwork ──────────────────────────────────────────────────────────
   The same files the /gallery page serves, so samples match real work. */
const ART = {
	namelessHero:
		'/gamecon-images/competition-models/Nameless-Hero/AMCP7753.jpg',
	display2B: '/gamecon-images/display-models/2B/AMCP1845.jpg',
	regiment: '/gamecon-images/competition-models/Beyond-The-Wall/AMCP9198.jpg',
	keycap: '/gamecon-images/Keycaps/Hollow Knight/AMCP3395.jpg',
} as const;

/* ─── Sample icons ────────────────────────────────────────────────────────────
   The icon slot takes any node. These come from the curated set, which paints
   with currentColor — so they pick up the slot's sand / salmon colour. */

const grid3: CSSProperties = {
	display: 'grid',
	gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
	gap: '1.5rem',
	maxWidth: '1100px',
};

const priceRow: CSSProperties = {
	display: 'flex',
	alignItems: 'center',
	gap: '0.6rem',
	marginTop: '0.75rem',
	fontFamily: 'var(--font-body)',
	fontSize: '0.7rem',
	letterSpacing: '0.18em',
	textTransform: 'uppercase',
};

const priceChip: CSSProperties = {
	border: '1px solid var(--color-border-strong)',
	borderRadius: '999px',
	padding: '0.15rem 0.6rem',
	color: 'var(--color-accent)',
};

/**
 * Storybook's canvas is full-bleed, so an unconstrained media card stretches to
 * the whole viewport and the caption ends up below the fold. Single cards
 * preview inside a realistic card width instead (320 by default), while rows and
 * split case studies opt out with `parameters.cardWidth: null` and take the
 * whole canvas.
 */
const previewWidth: Decorator = (Story, context) => {
	const width = context.parameters.cardWidth;

	return (
		<div
			style={{
				width: width === null ? '100%' : `min(100%, ${width ?? 320}px)`,
				margin: '0 auto',
			}}
		>
			<Story />
		</div>
	);
};

/**
 * Image-forward card — one component for every card in the Iron & Ichor
 * mockups: artwork-and-caption, split case study, and icon feature.
 */
const meta = {
	title: 'Components/Card',
	component: Card,
	tags: ['autodocs'],
	decorators: [previewWidth],
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: [
					'One component covers every card in the Iron & Ichor mockups:',
					'',
					'| `variant` | Layout | Mockup |',
					'| --- | --- | --- |',
					'| `media` | artwork on top, caption band underneath | The Fallen Paladin · Void Scribe |',
					'| `split` | artwork beside the copy, oxblood rail + underlined CTA | The Crimson Host |',
					'| `feature` | icon, headline, copy, closing rule | Oddities · Masterclass · Tabletop |',
					'',
					'**Fillers** — `media` cards get their look from `insetMedia` (mat the',
					'artwork inside the card surface) and `raisedCaption` (lift the caption',
					'band onto the lighter surface). `emphasis` + `accent="accent"` is the',
					'raised, salmon-highlighted card in a feature row.',
					'',
					'**Linking** — pass `href` and the whole card becomes a `next/link` with',
					'hover lift and a focus ring; the `action` slot then renders as',
					'decorative text, since a link inside a link is invalid.',
					'',
					'**Artwork** — `ratio` crops with `object-fit: cover`. The gallery photos',
					'are mostly 3:2 landscape, so `square` (keeps the whole figure) and',
					'`landscape` are the safe picks; use `portrait` for the 2:3 shots.',
					'',
					'**Tokens** — colours, fonts, radii and shadows all come from `theme.ts`.',
					'The mono house look is opt-in via `grayscale`; a linked card restores',
					'colour on hover.',
				].join('\n'),
			},
		},
	},
	argTypes: {
		variant: {
			control: 'inline-radio',
			options: ['media', 'split', 'feature', 'tier'],
			description: 'Layout archetype.',
			table: {category: 'Layout', defaultValue: {summary: 'media'}},
		},
		ratio: {
			control: 'inline-radio',
			options: ['square', 'portrait', 'landscape', 'wide'],
			description: 'Artwork aspect ratio (`media` / `split`).',
			table: {category: 'Layout', defaultValue: {summary: 'landscape'}},
		},
		titleAs: {
			control: 'inline-radio',
			options: ['h2', 'h3', 'h4'],
			description: 'Heading level for the title.',
			table: {category: 'Layout', defaultValue: {summary: 'h3'}},
		},
		title: {
			control: 'text',
			description: 'Headline.',
			table: {category: 'Content'},
		},
		meta: {
			control: 'text',
			description: 'Uppercase, letter-spaced line under the title.',
			table: {category: 'Content'},
		},
		eyebrow: {
			control: 'text',
			description: 'Uppercase kicker above the title (the split card’s eyebrow).',
			table: {category: 'Content'},
		},
		description: {
			control: 'text',
			description: 'Body copy (`split` / `feature`).',
			table: {category: 'Content'},
		},
		icon: {
			control: false,
			description: 'Icon slot — any node, usually an SVG using `currentColor`.',
			table: {category: 'Content'},
		},
		media: {
			control: 'object',
			description: '`{src, alt, priority?, sizes?}` passed to `next/image`.',
			table: {category: 'Content'},
		},
		action: {
			control: 'object',
			description: '`{label, href, external?}` — the underlined CTA.',
			table: {category: 'Content'},
		},
		children: {
			control: 'text',
			description: 'Extra content appended to the body (prices, tags, badges).',
			table: {category: 'Content'},
		},
		rule: {
			control: 'boolean',
			description: 'Draw a short oxblood rule at the foot of the body (`media`).',
			table: {category: 'Appearance', defaultValue: {summary: 'false'}},
		},
		insetMedia: {
			control: 'boolean',
			description: 'Mat the artwork inside the card surface (`media`).',
			table: {category: 'Appearance', defaultValue: {summary: 'false'}},
		},
		raisedCaption: {
			control: 'boolean',
			description: 'Caption band on the lighter surface (`media`).',
			table: {category: 'Appearance', defaultValue: {summary: 'false'}},
		},
		grayscale: {
			control: 'boolean',
			description: 'Mono artwork; colour returns on hover of a linked card.',
			table: {category: 'Appearance', defaultValue: {summary: 'false'}},
		},
		emphasis: {
			control: 'boolean',
			description: 'Lighter surface + stronger hairline.',
			table: {category: 'Appearance', defaultValue: {summary: 'false'}},
		},
		accent: {
			control: 'inline-radio',
			options: ['primary', 'accent'],
			description: 'Oxblood or salmon rail / rule / icon.',
			table: {category: 'Appearance', defaultValue: {summary: 'primary'}},
		},
		href: {
			control: 'text',
			description: 'Makes the whole card a link.',
			table: {category: 'Behaviour'},
		},
		external: {
			control: 'boolean',
			description: 'Opens `href` in a new tab.',
			table: {category: 'Behaviour', defaultValue: {summary: 'false'}},
		},
	},
	args: {
		variant: 'media',
		ratio: 'square',
		title: 'Nameless Hero',
		meta: 'Competition Model',
		grayscale: true,
		media: {src: ART.namelessHero, alt: 'Nameless Hero — competition model'},
	},
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ─── media ───────────────────────────────────────────────────────────────────
   Artwork on top, caption band underneath. `insetMedia` mats the artwork inside
   the card surface — the "Fallen Paladin" treatment. */
export const MediaInsetMat: Story = {
	args: {insetMedia: true, href: '/gallery'},
	parameters: {
		docs: {
			description: {
				story:
					'Matted artwork + caption on the card surface. Linked, so hovering lifts the card and returns the colour.',
			},
		},
	},
};

/* Full-bleed artwork with the caption raised onto the lighter band —
   the "Void Scribe" treatment. */
export const MediaRaisedCaption: Story = {
	args: {
		raisedCaption: true,
		href: '/gallery',
		title: '2B',
		meta: 'Display Model',
		media: {src: ART.display2B, alt: '2B — painted display model'},
	},
};

/* Three cards share a row and stretch to the same height thanks to the flexible
   caption band, so titles and meta lines line up across the grid. Each card
   shows a different caption treatment: matted artwork, a raised band, and the
   plain base look. */
export const MediaRow: Story = {
	parameters: {
		cardWidth: null,
		layout: 'padded',
		docs: {
			description: {
				story:
					'Every design prop is driven by the story args, so the Controls panel is a live playground — `grayscale`, `insetMedia`, `raisedCaption`, `emphasis`, `accent`, `ratio`, `variant` and the rest re-render all three cards instantly. Only the content (title, meta, artwork) is fixed per card, which keeps them distinguishable.',
			},
		},
	},
	args: {
        grayscale: false,
        titleAs: "h2",
        accent: "primary",
        raisedCaption: false,
        insetMedia: true,
        emphasis: true
    },
	render: args => (
		<div style={grid3}>
			{/* Every design prop comes from the story args, so the Controls panel
			    re-renders all three cards live. Only the content differs per card,
			    which keeps them distinguishable. */}
			<Card
				{...args}
				title='Nameless Hero'
				meta='Competition Model'
				media={{
					src: ART.namelessHero,
					alt: 'Nameless Hero — competition model',
				}}
			/>
			<Card
				{...args}
				title='Hollow Knight'
				meta='Artisan Keycap · Hand-Painted'
				media={{src: ART.keycap, alt: 'Hollow Knight keycap'}}
			/>
			<Card
				{...args}
				title='2B'
				meta='Display Model'
				media={{src: ART.display2B, alt: '2B — painted display model'}}
			/>
		</div>
	),
};

/* ─── split ───────────────────────────────────────────────────────────────────
   Artwork beside the copy, oxblood rail down the left edge, italic serif
   headline and an underlined CTA — the "Crimson Host" treatment. Stacks to one
   column under 700px. */
export const SplitCaseStudy: Story = {
	parameters: {cardWidth: null, layout: 'padded'},
	args: {
		variant: 'split',
		ratio: 'landscape',
		grayscale: true,
		title: 'The Full Gallery',
		meta: undefined,
		description:
			'Every finished piece — competition entries, Dark Souls builds, display models, D&D minis and artisan keycaps — shot from multiple angles, with prices listed.',
		action: {label: 'Examine the details', href: '/gallery'},
		media: {src: ART.regiment, alt: 'Beyond the Wall — competition model'},
	},
};



/* ─── feature ─────────────────────────────────────────────────────────────────
   Icon, serif headline, copy, then a short accent rule that closes the text.
   No media and no link — this is the three-up services card. */
export const Feature: Story = {
	args: {
		variant: 'feature',
		title: 'Oddities',
		description:
			'Unique, hand-painted artifacts and curios. From custom artisan keycaps to one-of-a-kind desk relics, built for those who seek the unusual.',
		icon: <MagicPotion />,
		meta: undefined,
		media: undefined,
		grayscale: false,
	},
};

/* `emphasis` lifts the surface and hairline; `accent="accent"` swaps the icon
   and rule to salmon — the raised middle card in the mockup's feature row. */
export const FeatureEmphasised: Story = {
	args: {
		variant: 'feature',
		title: 'The Masterclass',
		description:
			'Competition-grade artistry. Free-hand details, advanced OSL, and museum-quality presentation bases.',
		icon: <Brush />,
		emphasis: true,
		accent: 'accent',
		meta: undefined,
		media: undefined,
		grayscale: false,
	},
};

/* The full service row. Like the media row, every design prop comes from the
   story args — toggle `emphasis` and set `accent` to `accent` for the raised,
   salmon card from the mockup. */
export const FeatureRow: Story = {
	parameters: {
		cardWidth: null,
		layout: 'padded',
		docs: {
			description: {
				story:
					'Args-driven, so the Controls panel re-renders all three cards live. Only the copy and icon differ per card.',
			},
		},
	},
	args: {
		variant: 'feature',
		emphasis: false,
		accent: 'primary',
		meta: undefined,
		media: undefined,
		grayscale: false,
	},
	render: args => (
		<div style={grid3}>
			<Card
				{...args}
				icon={<MagicPotion />}
				title='Oddities'
				description='Unique, hand-painted artifacts and curios. From custom artisan keycaps to one-of-a-kind desk relics, built for those who seek the unusual.'
			/>
			<Card
				{...args}
				icon={<Brush />}
				title='The Masterclass'
				description='Competition-grade artistry. Free-hand details, advanced OSL, and museum-quality presentation bases.'
			/>
			<Card
				{...args}
				icon={<DiceD20 />}
				title='Tabletop Gaming'
				description='Bespoke painting for your favorite board games and TTRPG campaigns. From heroic adventurers to dungeon-dwelling monsters, we bring your tabletop stories to life.'
			/>
		</div>
	),
};

/* ─── linking ─────────────────────────────────────────────────────────────────
   With `href` the whole card is the link, so a matching `action` renders as
   decorative text instead of a nested `<a>`. */
export const LinkAndAction: Story = {
	args: {
		insetMedia: true,
		href: '/gallery',
		action: {label: 'Examine the details', href: '/gallery'},
	},
};

/* Without `href` the `action` is a real link — use it when the card body
   shouldn't be clickable. */
export const StandaloneAction: Story = {
	args: {
		href: undefined,
		insetMedia: true,
		action: {
			label: 'Commission a piece',
			href: 'mailto:creativereyne@gmail.com',
		},
	},
};

/* `children` is appended to the body for extras — price chips, badges, tags. */
export const ExtraContent: Story = {
	args: {
		insetMedia: true,
		href: '/gallery',
		children: 'Hand-painted · one of one',
	},
	render: args => (
		<Card {...args}>
			<div style={priceRow}>
				<span style={priceChip}>$250</span>
				<span style={{opacity: 0.6}}>{args.children}</span>
			</div>
		</Card>
	),
	parameters: {
		docs: {
			description: {
				story:
					'`children` is the text arg (editable in the Controls panel); the chip styling around it is sample markup.',
			},
		},
	},
};

/* ─── Tier card ──────────────────────────────────────────────────────────────
   The three-up service row: head row (label + emblem), price, copy, rule. */

const tierGrid: CSSProperties = {
	display: 'grid',
	gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
	gap: '1.5rem',
	width: 'min(100%, 900px)',
	margin: '0 auto',
	padding: '2rem',
};

const tierPrice: CSSProperties = {
	fontFamily: 'var(--font-headline)',
	fontSize: '1.6rem',
	lineHeight: 1,
	color: 'var(--color-text)',
};

/** A tier card — the head row, price, copy and closing rule. */
export const Tier: Story = {
	render: () => (
		<div style={tierGrid}>
			<Card
				variant='tier'
				icon={<DiceD20 />}
				title='Tabletop Gaming'
				description='Single heroes, characters, and RPG figures painted to a crisp, table-ready standard.'
			>
				<span style={tierPrice}>$50</span>
			</Card>
			<Card
				variant='tier'
				icon={<MagicPotion />}
				title='Artisanal Objects'
				description='Dice jails, terrain, custom keycaps, and painted desk buddies or chibi models.'
			>
				<span style={tierPrice}>$75</span>
			</Card>
			<Card
				variant='tier'
				emphasis
				accent='accent'
				icon={<Brush />}
				title='Display Grade'
				description='Showcase and competition pieces featuring NMM, OSL, and custom basing.'
			>
				<span style={tierPrice}>$200</span>
			</Card>
		</div>
	),
	parameters: {
		docs: {
			description: {
				story:
					'`variant="tier"` reads top-down: a head row (label left, emblem right), the price passed as `children`, the copy, and a closing oxblood rule. The emphasised card carries the raised surface.',
			},
		},
	},
};
