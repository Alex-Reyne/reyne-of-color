import type {CSSProperties} from 'react';
import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import {Badge} from './Badge';

const row: CSSProperties = {
	display: 'flex',
	alignItems: 'center',
	gap: '1rem',
	flexWrap: 'wrap',
};

const caption: CSSProperties = {
	marginTop: '0.5rem',
	fontFamily: 'var(--font-body)',
	fontSize: '0.62rem',
	letterSpacing: '0.08em',
	textTransform: 'uppercase',
	color: 'var(--color-text-muted)',
};

/**
 * The small rounded tag for metadata that stands apart from body copy, from
 * `@/components/ui` — the "Sold" stamp on a gallery card, the price in the
 * lightbox caption.
 */
const meta = {
	title: 'Components/Badge',
	component: Badge,
	tags: ['autodocs'],
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: [
					'The small rounded tag for metadata that stands apart from body copy,',
					'from `@/components/ui` — the "Sold" stamp on a gallery card, the price',
					'in the lightbox caption.',
					'',
					'| Prop | Values | Notes |',
					'| --- | --- | --- |',
					'| `variant` | `default` · `status` · `price` · `sold` · `available` · `medalists` · `muted` | quiet hairline · raised status pill · salmon tag · oxblood stamp · accented state · accented state · neutral state |',
					'| `struck` | boolean | line-through + dim (a price on a sold piece) |',
					'',
					'**Sold prices.** Pass `struck` alongside `variant="price"` once a piece',
					'has sold so the price reads as spent — the gallery does this on both the',
					'card and the caption.',
				].join('\n'),
			},
		},
	},
	argTypes: {
		variant: {
			control: 'inline-radio',
			options: ['default', 'status', 'price', 'sold', 'available', 'medalists', 'muted'],
			description: 'Pill treatment.',
			table: {category: 'Appearance', defaultValue: {summary: 'default'}},
		},
		struck: {
			control: 'boolean',
			description: 'Strike through and dim the label — a price on a sold piece.',
			table: {category: 'Appearance', defaultValue: {summary: 'false'}},
		},
		children: {
			control: 'text',
			description: 'The label.',
			table: {category: 'Content'},
		},
	},
	args: {
		variant: 'default',
		struck: false,
		children: 'Badge',
	},
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The default hairline tag. */
export const Default: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'The quiet outline — a neutral status or tag that should not compete with the copy around it.',
			},
		},
	},
};

/** All three treatments, so the `variant` control can be compared. */
export const Variants: Story = {
	render: args => (
		<div style={row}>
			<Badge {...args} variant='default'>
				Draft
			</Badge>
			<Badge {...args} variant='status'>
				Competition Entry
			</Badge>
			<Badge {...args} variant='price'>
				$150
			</Badge>
			<Badge {...args} variant='sold'>
				Sold
			</Badge>
			<Badge {...args} variant='available'>
				Available
			</Badge>
			<Badge {...args} variant='medalists'>
				Medalists
			</Badge>
			<Badge {...args} variant='muted'>
				Sold (muted)
			</Badge>
		</div>
	),
	parameters: {
		docs: {
			description: {
				story:
					'`default` is the quiet hairline, `status` the raised category pill, `price` the salmon tag, `sold` the uppercase oxblood stamp. `available` and `medalists` are the accented gallery-card states; `muted` is the neutral "sold" stamp.',
			},
		},
	},
};

/** The raised status pill — a category label sitting over artwork. */
export const Status: Story = {
	args: {variant: 'status', children: 'Spooky Spectacular · 2025'},
	parameters: {
		docs: {
			description: {
				story:
					'The `status` variant carries its own raised surface and strong hairline so it stays legible over an image — the archive grid uses it for a piece’s category badge.',
			},
		},
	},
};

/** A price that has sold — struck through and dimmed. */
export const StruckPrice: Story = {
	render: args => (
		<div>
			<div style={row}>
				<Badge {...args} variant='price' struck>
					$100
				</Badge>
				<Badge {...args} variant='sold'>
					Sold
				</Badge>
			</div>
			<p style={caption}>A sold piece keeps its price, struck through</p>
		</div>
	),
	parameters: {
		docs: {
			description: {
				story:
					'Once a piece sells, its price is struck through and dimmed while the `sold` stamp stays legible — the pairing the gallery uses on a card and in the caption.',
			},
		},
	},
};

/**
 * The three gallery-card states side by side — the corner stamp an editorial
 * `GalleryCard` renders over its photo.
 */
export const GalleryStates: Story = {
	render: args => (
		<div style={row}>
			<Badge {...args} variant='available'>
				Available
			</Badge>
			<Badge {...args} variant='muted'>
				Sold
			</Badge>
			<Badge {...args} variant='medalists'>
				Medalists
			</Badge>
		</div>
	),
	parameters: {
		docs: {
			description: {
				story:
					'The gallery card’s corner stamp: an available piece and a medalist wear the accented state, while a sold piece wears the neutral `muted` stamp — set apart without shouting.',
			},
		},
	},
};
