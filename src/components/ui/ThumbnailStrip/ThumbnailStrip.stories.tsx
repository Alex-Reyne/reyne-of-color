import {useState} from 'react';
import type {CSSProperties} from 'react';
import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import {ThumbnailStrip} from './ThumbnailStrip';

/* ─── Sample content ─────────────────────────────────────────────────────────
   Real gallery artwork, so the strip is shown with the paths it will carry. */

const SAMPLE = [
	'/high-priestess.jpg',
	'/2b-feature-image.jpg',
	'/kirby-feature-image.jpg',
	'/display-feature-image.jpg',
	'/beyond-the-wall-case-study.jpg',
];

const frame: CSSProperties = {
	display: 'flex',
	justifyContent: 'center',
	padding: '2rem 1rem',
};

/**
 * Controlled harness — the strip owns no state, so a story drives the active
 * index itself to prove clicking actually moves the highlight.
 */
function Harness({images, label}: {images: string[]; label?: string}) {
	const [activeIndex, setActiveIndex] = useState(0);
	return (
		<div style={frame}>
			<ThumbnailStrip
				images={images}
				activeIndex={activeIndex}
				onSelect={setActiveIndex}
				label={label}
			/>
		</div>
	);
}

/**
 * Horizontal filmstrip of a set's images. It shows how many photos a set holds
 * and lets a visitor jump straight to any one — composed into the `Modal`'s
 * `footer`, beneath the artwork. It carries no viewing state: pass `images`,
 * the `activeIndex` on screen, and an `onSelect` handler.
 */
const meta = {
	title: 'Components/ThumbnailStrip',
	component: ThumbnailStrip,
	tags: ['autodocs'],
	parameters: {
		layout: 'fullscreen',
		docs: {
			description: {
				component: [
					'Thumbnail strip from `@/components/ui`. A horizontal, scrollable',
					'row of a set\'s images, built to sit under the artwork in a',
					"`Modal`'s `footer` so a visitor can see every photo and jump to any",
					'one without stepping through the arrows.',
					'',
					'| Prop | Values | Notes |',
					'| --- | --- | --- |',
					'| `images` | `string[]` | image paths, in viewer order |',
					'| `activeIndex` | number | the photo currently shown |',
					'| `onSelect` | `(index) => void` | fired with the clicked index |',
					'| `label` | string | group name; defaults to `Set images` |',
					'',
					'**State-free** — the strip only reflects `activeIndex` and reports',
					'clicks through `onSelect`; the owning page keeps the current photo.',
					'The active frame is highlighted with the salmon hairline and a soft',
					'glow; the rest stay dimmed until hover.',
					'',
					'**Scrolling** — the row scrolls horizontally rather than wrapping, so',
					'a long set never grows the dialog past the viewport.',
					'',
					'**When to show it** — render it only when a set holds more than one',
					'photo; a single image has nothing to choose.',
				].join('\n'),
			},
		},
	},
	argTypes: {
		images: {
			control: 'object',
			description: 'Image paths for the set, in viewer order.',
			table: {category: 'Content'},
		},
		activeIndex: {
			control: {type: 'number', min: 0},
			description: 'Zero-based index of the photo currently shown.',
			table: {category: 'State', defaultValue: {summary: '0'}},
		},
		onSelect: {
			control: false,
			description: 'Fired with the clicked thumbnail index.',
			table: {category: 'Events'},
		},
		label: {
			control: 'text',
			description: 'Accessible name for the strip.',
			table: {category: 'Behaviour', defaultValue: {summary: 'Set images'}},
		},
		className: {
			control: false,
			description: 'Forwarded to the strip — spacing only.',
			table: {category: 'Appearance'},
		},
	},
	args: {
		images: SAMPLE,
		activeIndex: 0,
		onSelect: () => {},
		label: 'High Priestess images',
	},
} satisfies Meta<typeof ThumbnailStrip>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The default strip — the first photo highlighted, the rest dimmed. */
export const Default: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'Five photos with the first active. Inactive frames sit at 62% opacity and lift to full on hover; the active frame wears the accent edge and glow.',
			},
		},
	},
};

/** A mid-set photo active — how it reads once a visitor steps forward. */
export const ActiveMidSet: Story = {
	args: {activeIndex: 2},
	parameters: {
		docs: {
			description: {
				story:
					'The highlight follows `activeIndex`, so wherever the viewer stands in the set, the matching thumbnail is marked.',
			},
		},
	},
};

/** A long set — the row scrolls sideways instead of wrapping. */
export const ManyImages: Story = {
	args: {
		images: [...SAMPLE, ...SAMPLE],
		label: 'Model images',
	},
	parameters: {
		docs: {
			description: {
				story:
					'Ten photos overflow the strip and it scrolls horizontally with a slim themed scrollbar — the dialog never grows taller to fit them.',
			},
		},
	},
};

/** A single-photo set — nothing to choose, so much the strip is hidden. */
export const SingleImage: Story = {
	args: {images: [SAMPLE[0]], label: 'Single image'},
	parameters: {
		docs: {
			description: {
				story:
					'One image renders a single frame. Callers should skip the strip entirely in this case — show it only when `images.length > 1`.',
			},
		},
	},
};

/** Stateful demo — click a thumbnail and the highlight follows. */
export const Interactive: Story = {
	render: ({images, label}) => <Harness images={images} label={label} />,
	parameters: {
		controls: {exclude: ['activeIndex', 'onSelect']},
		docs: {
			description: {
				story:
					'Click any thumbnail to move the active mark. The strip is state-free, so here the story supplies the `activeIndex` / `onSelect` pair a real page would.',
			},
		},
	},
};
