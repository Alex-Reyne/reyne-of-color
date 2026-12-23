import {useState} from 'react';
import type {CSSProperties, ReactNode} from 'react';
import Image from 'next/image';
import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import {GalleryCard} from './GalleryCard';
import type {GalleryItem} from './GalleryCard';
import {Modal} from '../Modal';

/* ─── Sample pieces ──────────────────────────────────────────────────────────
   Real gallery artwork, so the tiles are shown with the paths they will carry. */

const NAMELESS: GalleryItem = {
	id: 'competition-models/nameless-hero',
	name: 'Nameless Hero',
	categories: ['competition-models'],
	images: ['/gamecon-images/competition-models/Nameless-Hero/AMCP7753.jpg'],
};

const BLAIDD: GalleryItem = {
	id: 'dark-souls/blaidd',
	name: 'Blaidd',
	categories: ['dark-souls'],
	images: ['/gamecon-images/dark-souls/Blaidd/AMCP8813.jpg'],
	sold: true,
};

const LINK: GalleryItem = {
	id: 'display-models/link',
	name: 'Link',
	categories: ['display-models'],
	images: ['/gamecon-images/display-models/Link/AMCP2150.jpg'],
};

/* ─── Layout helpers ─────────────────────────────────────────────────────────
   The canvas runs full-bleed, so each demo centres its own container. The tile
   is a square with no intrinsic width, so a cell must set a definite width —
   otherwise the aspect-ratio box collapses to nothing. */

const frame: CSSProperties = {
	display: 'flex',
	justifyContent: 'center',
	padding: '2rem',
};

const cell: CSSProperties = {width: '240px'};

const grid: CSSProperties = {
	display: 'grid',
	gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
	gap: '16px',
	width: 'min(100%, 720px)',
	margin: '0 auto',
	padding: '2rem',
};

/** Lightbox image frame — square, so `fill` has a positioned parent. */
const lightboxImage: CSSProperties = {
	position: 'relative',
	width: 'min(600px, 90vw)',
	aspectRatio: '1 / 1',
};

const caption: CSSProperties = {
	margin: 0,
	fontFamily: 'var(--font-headline)',
	fontSize: '1rem',
	letterSpacing: '0.1em',
	color: 'var(--color-accent)',
};

/**
 * A square gallery tile — one piece's first image, a hover caption and a sold
 * stamp, from `@/components/ui`. Presentation only; the page owns the lightbox.
 */
const meta = {
	title: 'Components/GalleryCard',
	component: GalleryCard,
	tags: ['autodocs'],
	parameters: {
		layout: 'fullscreen',
		docs: {
			// Inline; taller box fits the square lightbox without scrolling
			story: {height: '1000px'},
			description: {
				component: [
					'A square gallery tile — one piece’s first image, a hover caption and a',
					'sold stamp, from `@/components/ui`. Presentation only: the page owns the',
					'lightbox, the pricing rule and any prefetching.',
					'',
					'| Prop | Values | Notes |',
					'| --- | --- | --- |',
					'| `item` | `GalleryItem` | the piece (name, categories, images, price?, sold?, label?, status?, tag?) |',
					'| `price` | number | resolved price to show; omit to hide the tag |',
					'| `variant` | `tile` · `editorial` | hover tile (default) · always-on caption card |',
					'| `onClick` | `(item) => void` | fired when the tile is pressed |',
					'| `onMouseEnter` | `(item) => void` | fired on pointer-enter — for prefetch |',
					'',
					'**Hover.** The caption overlay and the gentle image zoom only appear on',
					'hover; the sold stamp stays put. The price is struck through when the',
					'piece has sold.',
					'',
					'**Clicking.** The tile is a button that reports its whole `item` back —',
					'each story below wires that up to a `Modal` so the press opens the',
					'artwork, the way the gallery page does.',
				].join('\n'),
			},
		},
	},
	argTypes: {
		item: {
			control: false,
			description: 'The piece to show.',
			table: {category: 'Content'},
		},
		price: {
			control: 'number',
			description: 'Resolved price to display; omit to hide the price tag.',
			table: {category: 'Content'},
		},
		onClick: {
			control: false,
			description: 'Fired when the tile is pressed.',
			table: {category: 'Events'},
		},
		onMouseEnter: {
			control: false,
			description: 'Fired on pointer-enter.',
			table: {category: 'Events'},
		},
		variant: {
			control: 'inline-radio',
			options: ['tile', 'editorial'],
			description: 'Layout — the hover tile or the always-on editorial card.',
			table: {category: 'Appearance', defaultValue: {summary: 'tile'}},
		},
	},
	args: {
		item: NAMELESS,
		onClick: () => {},
	},
} satisfies Meta<typeof GalleryCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Render-prop harness that opens the pressed tile in a lightbox — a `Modal`
 * demo of the gallery page's viewer. Every story below runs through it, so
 * pressing any tile opens the model.
 */
function CardLightbox({
	children,
}: {
	children: (open: (item: GalleryItem) => void) => ReactNode;
}) {
	const [active, setActive] = useState<GalleryItem | null>(null);

	const close = () => setActive(null);

	return (
		<>
			{children(setActive)}
			{active ? (
				<Modal
					isOpen
					onClose={close}
					aria-label={active.name}
					footer={<p style={caption}>{active.name}</p>}
				>
					<div style={lightboxImage}>
						<Image
							src={active.images[0]}
							alt={active.name}
							fill
							sizes='(max-width: 768px) 90vw, 80vw'
							style={{objectFit: 'contain'}}
						/>
					</div>
				</Modal>
			) : null}
		</>
	);
}

/** A piece with no price — the caption shows the name alone. */
export const Default: Story = {
	render: args => (
		<CardLightbox>
			{open => (
				<div style={frame}>
					<div style={cell}>
						<GalleryCard {...args} onClick={open} />
					</div>
				</div>
			)}
		</CardLightbox>
	),
	parameters: {
		docs: {
			description: {
				story:
					'Hover the tile to reveal the caption overlay and the image zoom, then press it to open the model in the lightbox.',
			},
		},
	},
};

/** A priced piece — the price tag rides the caption. */
export const WithPrice: Story = {
	args: {item: LINK, price: 150},
	render: args => (
		<CardLightbox>
			{open => (
				<div style={frame}>
					<div style={cell}>
						<GalleryCard {...args} onClick={open} />
					</div>
				</div>
			)}
		</CardLightbox>
	),
	parameters: {
		docs: {
			description: {
				story:
					'Pass `price` to show the salmon price tag in the caption. The page resolves it (here, the piece’s own price).',
			},
		},
	},
};

/** A sold piece — stamp always visible, price struck through. */
export const Sold: Story = {
	args: {item: BLAIDD, price: 80},
	render: args => (
		<CardLightbox>
			{open => (
				<div style={frame}>
					<div style={cell}>
						<GalleryCard {...args} onClick={open} />
					</div>
				</div>
			)}
		</CardLightbox>
	),
	parameters: {
		docs: {
			description: {
				story:
					'A sold piece keeps the oxblood "Sold" stamp on the corner and its price struck through, so it reads as gone at a glance.',
			},
		},
	},
};

/** A grid of tiles, as a gallery lays them out. */
export const Grid: Story = {
	render: args => (
		<CardLightbox>
			{open => (
				<div style={grid}>
					<GalleryCard {...args} item={NAMELESS} price={250} onClick={open} />
					<GalleryCard {...args} item={LINK} price={150} onClick={open} />
					<GalleryCard {...args} item={BLAIDD} price={80} onClick={open} />
				</div>
			)}
		</CardLightbox>
	),
	parameters: {
		docs: {
			description: {
				story:
					'`PhotoGallery` places these in a responsive grid; press any tile to open its model in the lightbox.',
			},
		},
	},
};

/* ─── Editorial card ─────────────────────────────────────────────────────────
   The gallery page's card: a square photo with a corner state stamp, an
   always-on caption band and an Inspect action. */

const EDITORIAL: GalleryItem[] = [
	{...NAMELESS, label: 'Silver Medal · Large Scale', status: 'available', tag: 'Collection'},
	{...LINK, label: 'Display Model · 75mm', status: 'sold', tag: 'Commission'},
	{...BLAIDD, label: 'Contest Entry · 32mm', status: 'medalists', tag: 'Showcase'},
];

/** The editorial card — an always-on caption band and Inspect action. */
export const Editorial: Story = {
	args: {variant: 'editorial', item: EDITORIAL[0], price: 240},
	render: args => (
		<CardLightbox>
			{open => (
				<div style={frame}>
					<div style={cell}>
						<GalleryCard {...args} onClick={open} />
					</div>
				</div>
			)}
		</CardLightbox>
	),
	parameters: {
		docs: {
			description: {
				story:
					'`variant="editorial"` shows the caption band at rest — the corner state stamp, the name with its price (or a collection tag), the category/scale line, and the Inspect footer. Press it to open the model.',
			},
		},
	},
};

/** The editorial cards as the gallery grid lays them out. */
export const EditorialGrid: Story = {
	args: {variant: 'editorial'},
	render: args => (
		<CardLightbox>
			{open => (
				<div style={grid}>
					<GalleryCard {...args} item={EDITORIAL[0]} price={240} onClick={open} />
					<GalleryCard {...args} item={EDITORIAL[1]} onClick={open} />
					<GalleryCard {...args} item={EDITORIAL[2]} onClick={open} />
				</div>
			)}
		</CardLightbox>
	),
	parameters: {
		docs: {
			description: {
				story:
					'An available piece shows its price; a sold piece falls back to its collection tag. `PhotoGallery` lays these out three-up.',
			},
		},
	},
};
