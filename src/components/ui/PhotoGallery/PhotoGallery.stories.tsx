import {useState} from 'react';
import type {CSSProperties} from 'react';
import Image from 'next/image';
import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import {PhotoGallery} from './PhotoGallery';
import type {GalleryCategory, PhotoGalleryProps} from './PhotoGallery';
import type {GalleryItem} from '../GalleryCard';
import {Modal} from '../Modal';

const CATEGORIES: GalleryCategory[] = [
	{key: 'all', label: 'All'},
	{key: 'competition-models', label: 'Competition', price: 250},
	{key: 'dark-souls', label: 'Dark Souls', price: 80},
	{key: 'display-models', label: 'Display Models', price: 200},
	{key: 'dnd-minis', label: 'D&D Minis', price: 50},
];

const ITEMS: GalleryItem[] = [
	{
		id: 'competition-models/nameless-hero',
		name: 'Nameless Hero',
		categories: ['competition-models'],
		images: [
			'/gamecon-images/competition-models/Nameless-Hero/AMCP7753.jpg',
			'/gamecon-images/competition-models/Nameless-Hero/AMCP7755.jpg',
			'/gamecon-images/competition-models/Nameless-Hero/AMCP7757.jpg',
		],
	},
	{
		id: 'competition-models/beyond-the-wall',
		name: 'Beyond the Wall',
		categories: ['competition-models'],
		images: [
			'/gamecon-images/competition-models/Beyond-The-Wall/AMCP9198.jpg',
			'/gamecon-images/competition-models/Beyond-The-Wall/AMCP9204.jpg',
			'/gamecon-images/competition-models/Beyond-The-Wall/AMCP9210.jpg',
		],
	},
	{
		id: 'dark-souls/blaidd',
		name: 'Blaidd',
		categories: ['dark-souls'],
		images: ['/gamecon-images/dark-souls/Blaidd/AMCP8813.jpg'],
		sold: true,
	},
	{
		id: 'dark-souls/firekeeper',
		name: 'Firekeeper',
		categories: ['dark-souls'],
		images: ['/gamecon-images/dark-souls/Firekeeper/AMCP6242.jpg'],
		sold: true,
	},
	{
		id: 'display-models/link',
		name: 'Link',
		categories: ['display-models'],
		images: ['/gamecon-images/display-models/Link/AMCP2150.jpg'],
		price: 150,
	},
	{
		id: 'display-models/2b',
		name: '2B',
		categories: ['display-models'],
		images: ['/gamecon-images/display-models/2B/AMCP1845.jpg'],
		price: 150,
	},
	{
		id: 'dnd-minis/kdm-ranger',
		name: 'KDM Ranger',
		categories: ['dnd-minis'],
		images: ['/gamecon-images/dnd-minis/KDM Ranger/AMCP3399.jpg'],
		price: 75,
	},
	{
		id: 'dnd-minis/android-monk',
		name: 'Android Monk',
		categories: ['dnd-minis'],
		images: ['/gamecon-images/dnd-minis/Android Monk/AMCP3402.jpg'],
		price: 75,
	},
];

/** Category default → piece override, mirroring the gallery's pricing rule. */
function getPrice(item: GalleryItem): number | undefined {
	if (item.price !== undefined) return item.price;
	const defaults = item.categories
		.map(key => CATEGORIES.find(c => c.key === key)?.price)
		.filter((price): price is number => price !== undefined);
	return defaults.length ? Math.max(...defaults) : undefined;
}

const frame: CSSProperties = {
	padding: '2rem',
	width: 'min(100%, 1200px)',
	margin: '0 auto',
};

/**
 * A self-contained, filterable grid of `GalleryCard` tiles, from
 * `@/components/ui` — search, a collapsing category filter and a sort control.
 */
const meta = {
	title: 'Components/PhotoGallery',
	component: PhotoGallery,
	tags: ['autodocs'],
	parameters: {
		layout: 'fullscreen',
		docs: {
			// Inline; taller box fits the square lightbox without scrolling
			story: {height: '1000px'},
			description: {
				component: [
					'A self-contained, filterable grid of editorial `GalleryCard`s, from',
					'`@/components/ui`: a single-row toolbar (filter tabs, search, sort), a',
					'live count readout, a responsive grid and a "Load More Pieces" pager.',
					'It owns the filtering, sorting and paging state, so a page only',
					'supplies the data and handles what happens when a tile is pressed.',
					'',
					'| Prop | Values | Notes |',
					'| --- | --- | --- |',
					'| `items` | `GalleryItem[]` | every piece, unfiltered |',
					'| `categories` | `GalleryCategory[]` | filter chips; include an `all` entry |',
					'| `getPrice` | `(item) => number \\| undefined` | resolves the price on each card |',
					'| `onItemClick` | `(item) => void` | fired when a tile is pressed |',
					'| `onItemHover` | `(item) => void` | fired on tile hover — for prefetching |',
					'| `onVisibleChange` | `(items) => void` | reports the shown (filtered + paged) view |',
					'| `searchPlaceholder` | string | placeholder for the search field |',
					'| `pageSize` | number | pieces shown before the first "Load more" (9) |',
					'| `loadMoreStep` | number | pieces revealed per press (6) |',
					'| `collectionTotal` | number | appends the "· N in collection" tail |',
					'',
					'**Any count.** The grid reflows from three columns to one as the viewport',
					'narrows, so the same component serves a handful of pieces or hundreds.',
					'**Set navigation.** `onVisibleChange` reports the *shown* page, so a page',
					'can drive its lightbox prev/next from exactly what the grid displays.',
				].join('\n'),
			},
		},
	},
	argTypes: {
		items: {
			control: false,
			description: 'Every piece to show, unfiltered.',
			table: {category: 'Content'},
		},
		categories: {
			control: false,
			description: 'Filter chips; include an `all` entry to reset.',
			table: {category: 'Content'},
		},
		getPrice: {
			control: false,
			description: 'Resolves the price shown on each card.',
			table: {category: 'Content'},
		},
		onItemClick: {
			control: false,
			description: 'Fired when a tile is pressed.',
			table: {category: 'Events'},
		},
		onItemHover: {
			control: false,
			description: 'Fired when a tile is hovered.',
			table: {category: 'Events'},
		},
		onVisibleChange: {
			control: false,
			description: 'Reports the visible (filtered + sorted) items.',
			table: {category: 'Events'},
		},
		searchPlaceholder: {
			control: 'text',
			description: 'Placeholder for the search field.',
			table: {category: 'Content', defaultValue: {summary: 'Search…'}},
		},
		pageSize: {
			control: 'number',
			description: 'Pieces shown before the first "Load more" press.',
			table: {category: 'Appearance', defaultValue: {summary: '9'}},
		},
		loadMoreStep: {
			control: 'number',
			description: 'Pieces revealed per "Load more" press.',
			table: {category: 'Appearance', defaultValue: {summary: '6'}},
		},
		collectionTotal: {
			control: 'number',
			description: 'Total pieces in the collection — appends the "· N in collection" tail.',
			table: {category: 'Content'},
		},
	},
	args: {
		items: ITEMS,
		categories: CATEGORIES,
		getPrice,
		onItemClick: () => {},
		searchPlaceholder: 'Search models…',
		collectionTotal: 54,
	},
} satisfies Meta<typeof PhotoGallery>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The full gallery — search, filter, sort and grid. Press a tile to open it. */
export const Default: Story = {
	render: args => (
		<GalleryWithLightbox
			items={args.items}
			categories={args.categories}
			getPrice={args.getPrice}
			searchPlaceholder={args.searchPlaceholder}
		/>
	),
	parameters: {
		docs: {
			description: {
				story:
					'Type in the search to narrow by name, open Filters to pick a category, and use the sort control to reorder. Press any tile to open its model in the lightbox.',
			},
		},
	},
};

/** A short list, to show the grid with only a few tiles. */
export const FewItems: Story = {
	args: {items: ITEMS.slice(0, 2)},
	render: args => (
		<GalleryWithLightbox
			items={args.items}
			categories={args.categories}
			getPrice={args.getPrice}
			searchPlaceholder={args.searchPlaceholder}
		/>
	),
	parameters: {
		docs: {
			description: {
				story:
					'The component takes whatever `items` holds — two pieces or two hundred — and lays them out the same way.',
			},
		},
	},
};

/**
 * A paged collection — a small first page and a "Load More Pieces" pager with
 * the progress readout beneath the grid.
 */
export const Paged: Story = {
	args: {pageSize: 4, loadMoreStep: 2, collectionTotal: 54},
	render: args => (
		<GalleryWithLightbox
			items={args.items}
			categories={args.categories}
			getPrice={args.getPrice}
			searchPlaceholder={args.searchPlaceholder}
			pageSize={args.pageSize}
			collectionTotal={args.collectionTotal}
		/>
	),
	parameters: {
		docs: {
			description: {
				story:
					'`pageSize` sets the first page and `loadMoreStep` how many each press reveals; the progress bar tracks how much of the matched set is shown. `collectionTotal` appends the "· N in collection" tail to the count readout.',
			},
		},
	},
};

/* ─── Lightbox demo ──────────────────────────────────────────────────────────
   A stateful harness that wires PhotoGallery's `onItemClick` to a `Modal`
   lightbox, mirroring the gallery page's viewer. */

const lightboxImage: CSSProperties = {
	position: 'relative',
	width: 'min(600px, 90vw)',
	aspectRatio: '1 / 1',
};

const metaRow: CSSProperties = {
	display: 'flex',
	alignItems: 'baseline',
	justifyContent: 'center',
	gap: '0.75rem',
	flexWrap: 'wrap',
};

const caption: CSSProperties = {
	margin: 0,
	fontFamily: 'var(--font-headline)',
	fontSize: '1rem',
	letterSpacing: '0.1em',
	color: 'var(--color-accent)',
};

const counter: CSSProperties = {
	fontSize: '0.78rem',
	letterSpacing: '0.1em',
	color: 'var(--color-text-muted)',
};

/** Round prev/next button, mirrored to either edge of the lightbox panel. */
const navBtn = (side: 'left' | 'right'): CSSProperties => ({
	position: 'absolute',
	top: '50%',
	transform: 'translateY(-50%)',
	left: side === 'left' ? '0.5rem' : undefined,
	right: side === 'right' ? '0.5rem' : undefined,
	zIndex: 10,
	width: '2.5rem',
	height: '2.5rem',
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	borderRadius: '50%',
	border: '1px solid rgba(245, 179, 174, 0.35)',
	background: 'rgba(26, 26, 27, 0.75)',
	color: 'var(--color-accent)',
	fontSize: '1.2rem',
	lineHeight: 1,
	cursor: 'pointer',
});

/** The slice of PhotoGallery props the demo harness forwards to the gallery. */
type GalleryDemoProps = Pick<
	PhotoGalleryProps,
	'items' | 'categories' | 'getPrice' | 'searchPlaceholder' | 'pageSize' | 'collectionTotal'
>;

function GalleryWithLightbox({
	items,
	categories,
	getPrice,
	searchPlaceholder,
	pageSize,
	collectionTotal,
}: GalleryDemoProps) {
	const [active, setActive] = useState<GalleryItem | null>(null);
	const [index, setIndex] = useState(0);

	const open = (item: GalleryItem) => {
		setActive(item);
		setIndex(0);
	};
	const close = () => setActive(null);
	const step = (delta: number) => {
		if (!active) return;
		setIndex(i => (i + delta + active.images.length) % active.images.length);
	};

	const price = active && getPrice ? getPrice(active) : undefined;

	return (
		<>
			<div style={frame}>
				<PhotoGallery
					items={items}
					categories={categories}
					getPrice={getPrice}
					onItemClick={open}
					searchPlaceholder={searchPlaceholder}
					pageSize={pageSize}
					collectionTotal={collectionTotal}
				/>
			</div>
			{active ? (
				<Modal
					isOpen
					onClose={close}
					aria-label={active.name}
					footer={
						<div style={metaRow}>
							<p style={caption}>{active.name}</p>
							{price !== undefined ? (
								<span style={caption}>${price}</span>
							) : null}
							{active.images.length > 1 ? (
								<span style={counter}>
									{index + 1} / {active.images.length}
								</span>
							) : null}
						</div>
					}
				>
					{active.images.length > 1 ? (
						<button
							style={navBtn('left')}
							onClick={() => step(-1)}
							aria-label='Previous photo'
						>
							‹
						</button>
					) : null}
					<div style={lightboxImage}>
						<Image
							src={active.images[index]}
							alt={`${active.name} — photo ${index + 1}`}
							fill
							sizes='(max-width: 768px) 90vw, 80vw'
							style={{objectFit: 'contain'}}
						/>
					</div>
					{active.images.length > 1 ? (
						<button
							style={navBtn('right')}
							onClick={() => step(1)}
							aria-label='Next photo'
						>
							›
						</button>
					) : null}
				</Modal>
			) : null}
		</>
	);
}

