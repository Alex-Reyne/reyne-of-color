import {useState} from 'react';
import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import {Button} from '../Button';
import {GalleryLightbox} from './GalleryLightbox';
import type {GalleryLightboxImage} from './GalleryLightbox';

/* ─── Sample content ─────────────────────────────────────────────────────────
   Real pieces, so the stories read like the gallery rather than lorem ipsum.
   Reference `/public` artwork directly. */

/** One set in the demo — the fields the viewer reads, plus its photos. */
interface SampleSet {
	index: string;
	tag: string;
	title: string;
	price?: string;
	sold?: boolean;
	images: GalleryLightboxImage[];
}

const SETS: SampleSet[] = [
	{
		index: '01',
		tag: 'Contest Entry',
		title: 'Knight Survivor',
		price: '$100',
		images: [
			{
				src: '/beyond-the-wall-case-study.jpg',
				alt: 'Knight Survivor miniature with a steel greatsword',
			},
			{
				src: '/gamecon-images/competition-models/Beyond-The-Wall/AMCP9201.jpg',
				alt: 'Knight Survivor scale and lighting study',
			},
			{
				src: '/gamecon-images/competition-models/Beyond-The-Wall/AMCP9205.jpg',
				alt: 'Knight Survivor greatsword and cloak detail',
			},
		],
	},
	{
		index: '02',
		tag: 'Red’s Choice Award',
		title: 'Morrigan',
		price: '$180',
		images: [
			{
				src: '/display-feature-image.jpg',
				alt: 'Morrigan displayed beside the Red Choice medal',
			},
			{
				src: '/2b-feature-image.jpg',
				alt: 'Full-figure studio view of Morrigan',
			},
		],
	},
];

/**
 * Stateful opener, so the close routes (scrim, ✕, `Escape`), the in-set arrows
 * and the set-to-set navigation can all actually be exercised.
 */
function Harness({sets}: {sets: SampleSet[]}) {
	const [isOpen, setIsOpen] = useState(false);
	const [setIdx, setSetIdx] = useState(0);
	const [imageIndex, setImageIndex] = useState(0);
	const set = sets[setIdx];

	const step = (delta: number) =>
		setImageIndex(i => (i + delta + set.images.length) % set.images.length);
	const stepSet = (delta: number) => {
		setSetIdx(i => (i + delta + sets.length) % sets.length);
		setImageIndex(0);
	};

	return (
		<>
			<Button size='md' onClick={() => setIsOpen(true)}>
				View piece
			</Button>
			<GalleryLightbox
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				images={set.images}
				imageIndex={imageIndex}
				onPrevImage={() => step(-1)}
				onNextImage={() => step(1)}
				index={set.index}
				tag={set.tag}
				title={set.title}
				price={set.price}
				sold={set.sold}
				setPosition={setIdx + 1}
				setCount={sets.length}
				onPrevSet={() => stepSet(-1)}
				onNextSet={() => stepSet(1)}
			/>
		</>
	);
}

/**
 * Gallery viewer from `@/components/ui`. A fixed-height framed column with a
 * pinned header, an image stage and a pinned footer carrying set navigation.
 */
const meta = {
	title: 'Components/GalleryLightbox',
	component: GalleryLightbox,
	tags: ['autodocs'],
	parameters: {
		layout: 'fullscreen',
		docs: {
			description: {
				component: [
					'The gallery lightbox from `@/components/ui` — the dialog a visitor',
					'reads a piece in. A pinned header (set numeral + category tag +',
					'Close), an image stage flanked by prev / next chevrons with overlaid',
					'step dots, and a pinned footer with the title, its price badge and',
					'set-to-set navigation.',
					'',
					'| Prop | Values | Notes |',
					'| --- | --- | --- |',
					'| `isOpen` | boolean | mount switch; `false` renders nothing |',
					'| `onClose` | `() => void` | fired by the scrim · the Close control · `Escape` |',
					'| `images` | `{src, alt}[]` | the open set’s photos |',
					'| `imageIndex` | number | zero-based index of the shown photo |',
					'| `onPrevImage` · `onNextImage` | `() => void` | step within the set (wraps) |',
					'| `index` · `tag` · `title` | string | header numeral, category line, name |',
					'| `price` · `sold` | string · boolean | price badge; sold adds the stamp |',
					'| `inquiryHref` | string | `Request Similar` target (default `/commissions`) |',
					'| `setPosition` · `setCount` | number | counter; `setCount > 1` shows set nav |',
					'| `onPrevSet` · `onNextSet` | `() => void` | step between sets (wraps) |',
					'',
					'**Behaviour** — while open the dialog locks page scroll and closes on',
					'the scrim, the Close control and `Escape`. Focus moves to Close on',
					'open and returns to the trigger on close. Chevrons and dots only',
					'appear when the set holds more than one photo.',
					'',
					'**Inquiry** — the footer carries a contextual CTA beside the price',
					'badge: an available piece (a price, not sold) reads `Inquire to Buy`,',
					'wears the filled oxblood skin and copies the studio email to the',
					'clipboard (a tooltip confirms), while a sold or showcase piece reads',
					'`Request Similar` in the outlined skin and links to `inquiryHref`.',
					'',
					'**Zoom** — click the photo to zoom toward the clicked spot, drag to',
					'pan, and click again (or `Escape`) to fit it back. The zoom stays',
					'clipped to the frame, so it never spills onto the page.',
				].join('\n'),
			},
		},
		story: {height: '720px'},
	},
	argTypes: {
		isOpen: {
			control: 'boolean',
			description: 'Mount switch — `false` renders nothing.',
			table: {category: 'State', defaultValue: {summary: 'false'}},
		},
		onClose: {
			control: false,
			description: 'Fired by the scrim, the Close control and `Escape`.',
			table: {category: 'Events'},
		},
		images: {control: false, description: 'The open set’s photos.', table: {category: 'Content'}},
		imageIndex: {
			control: {type: 'number'},
			description: 'Zero-based index of the shown photo.',
			table: {category: 'State', defaultValue: {summary: '0'}},
		},
		onPrevImage: {control: false, description: 'Step to the previous photo.', table: {category: 'Events'}},
		onNextImage: {control: false, description: 'Step to the next photo.', table: {category: 'Events'}},
		index: {control: 'text', description: 'Zero-padded set numeral.', table: {category: 'Content'}},
		tag: {control: 'text', description: 'Category line beside the numeral.', table: {category: 'Content'}},
		title: {control: 'text', description: 'The piece’s name.', table: {category: 'Content'}},
		price: {control: 'text', description: 'Formatted price; omit to hide the badge.', table: {category: 'Content'}},
		sold: {
			control: 'boolean',
			description: 'Adds the Sold stamp and strikes the price.',
			table: {category: 'State', defaultValue: {summary: 'false'}},
		},
		inquiryHref: {
			control: 'text',
			description: 'Target for the `Request Similar` link — defaults to `/commissions`.',
			table: {category: 'Content', defaultValue: {summary: '/commissions'}},
		},
		setPosition: {control: {type: 'number'}, description: 'One-based set position.', table: {category: 'Content'}},
		setCount: {control: {type: 'number'}, description: 'Total sets in the list.', table: {category: 'Content'}},
		onPrevSet: {control: false, description: 'Step to the previous set.', table: {category: 'Events'}},
		onNextSet: {control: false, description: 'Step to the next set.', table: {category: 'Events'}},
	},
	args: {
		isOpen: false,
		onClose: () => {},
		images: SETS[0].images,
		imageIndex: 0,
		onPrevImage: () => {},
		onNextImage: () => {},
		index: SETS[0].index,
		tag: SETS[0].tag,
		title: SETS[0].title,
		price: SETS[0].price,
		sold: false,
		inquiryHref: '/commissions',
		setPosition: 1,
		setCount: SETS.length,
		onPrevSet: () => {},
		onNextSet: () => {},
	},
} satisfies Meta<typeof GalleryLightbox>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Opened from a trigger — a three-photo set with set-to-set navigation. */
export const Default: Story = {
	render: () => <Harness sets={SETS} />,
	parameters: {
		controls: {exclude: ['isOpen', 'onClose']},
		docs: {
			description: {
				story:
					'Press the button to open the viewer: the chevrons and step dots walk the set’s photos, and Prev / Next step between the two sets. Closing it — the Close control, the scrim or `Escape` — returns focus to the button.',
			},
		},
	},
};

/** A single-photo set — no chevrons, no dots, just the one frame. */
export const SingleImage: Story = {
	render: () => <Harness sets={[{...SETS[0], index: '01', images: [SETS[0].images[0]]}]} />,
	parameters: {
		controls: {exclude: ['isOpen', 'onClose']},
		docs: {
			description: {
				story:
					'Most pieces carry just a hero photo. With one frame the chevrons and step dots drop away and the counter hides, so the stage stays uncluttered.',
			},
		},
	},
};

/** A sold piece — the price is struck through and the Sold stamp is added. */
export const Sold: Story = {
	render: () => <Harness sets={[{...SETS[1], sold: true}]} />,
	parameters: {
		controls: {exclude: ['isOpen', 'onClose']},
		docs: {
			description: {
				story:
					'Pass `sold` and the footer adds the oxblood Sold stamp and strikes the price, so a sold piece reads the same as it does on its card.',
			},
		},
	},
};

/** A long name — the title wraps in the footer without clipping. */
export const LongTitle: Story = {
	render: () => (
		<Harness
			sets={[
				{
					...SETS[0],
					title: 'Morrigan, the Witch of the Wilds — Competition Bust',
				},
			]}
		/>
	),
	parameters: {
		controls: {exclude: ['isOpen', 'onClose']},
		docs: {
			description: {
				story:
					'A long name wraps in the footer rather than clipping, and the set navigation stays on its own line when space runs short.',
			},
		},
	},
};

