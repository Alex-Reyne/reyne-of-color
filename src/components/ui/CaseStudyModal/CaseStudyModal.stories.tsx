import {useState} from 'react';
import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import {Button} from '../Button';
import {CaseStudyModal} from './CaseStudyModal';
import type {CaseStudy} from './CaseStudyModal';

/* ─── Sample content ─────────────────────────────────────────────────────────
   One real case study, so the story reads like the archive rather than lorem
   ipsum. Reference `/public` artwork directly. */

const SAMPLE: CaseStudy = {
	index: '01',
	tag: 'Spooky Spectacular · 2025',
	title: 'Beyond The Wall',
	description:
		'I combined multiple 3D-printed and cast models with a hand-sculpted base to build this piece for the 2025 Spooky Spectacular contest at Red Claw Gaming.',
	paragraphs: [
		'The base is built up from cork bark, resin and hand-sculpted mud, then finished with gloss medium so the ground reads wet under the overhead light.',
		'Every model was primed and pinned separately before assembly, keeping the paintwork clean around the joins.',
	],
	quote:
		'“Combining different kits and sculpting the terrain from scratch lets you stage a scene that doesn’t exist out of the box.”',
	notes: [
		'Multi-kit 3D print & cast assembly',
		'Hand-sculpted mud base & resin water',
		'Gloss wet-effect glazes & warm OSL',
	],
	images: [
		{
			src: '/beyond-the-wall-case-study.jpg',
			alt: 'Beyond The Wall competition diorama',
		},
		{
			src: '/gamecon-images/competition-models/Beyond-The-Wall/AMCP9201.jpg',
			alt: 'Close-up of the kneeling warrior clutching a glowing vial',
		},
		{
			src: '/gamecon-images/competition-models/Beyond-The-Wall/AMCP9205.jpg',
			alt: 'Macro detail of the beast’s clawed hand',
		},
	],
};

/**
 * Stateful opener, so the close routes (scrim, ✕, `Escape`) and the focus
 * hand-off can actually be exercised.
 */
function Harness({study}: {study: CaseStudy}) {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<Button size='md' onClick={() => setIsOpen(true)}>
				Read build notes
			</Button>
			<CaseStudyModal
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				study={study}
				titleId='case-study-title'
			/>
		</>
	);
}

/**
 * Build-notes dialog from `@/components/ui`. A fixed-height panel with a pinned
 * header, a sticky text column and a scrolling photo stack.
 */
const meta = {
	title: 'Components/CaseStudyModal',
	component: CaseStudyModal,
	tags: ['autodocs'],
	parameters: {
		layout: 'fullscreen',
		docs: {
			description: {
				component: [
					'The build-notes dialog from `@/components/ui` — one piece’s case',
					'study: a numeral and category in a pinned header, the copy (the',
					'lead plus any extra paragraphs), pull quote and build notes in the',
					'writing pane, and the photos in a second pane beside it.',
					'',
					'| Prop | Values | Notes |',
					'| --- | --- | --- |',
					'| `isOpen` | boolean | mount switch; `false` renders nothing |',
					'| `onClose` | `() => void` | fired by the scrim · the ✕ · `Escape` |',
					'| `study` | `CaseStudy` | the piece to render |',
					'| `titleId` | string | `id` for the title the dialog points `aria-labelledby` at |',
					'',
					'**Behaviour** — while open the dialog locks page scroll and closes on',
					'the scrim, the Close control and `Escape`. Focus moves to Close on',
					'open and returns to the trigger on close.',
					'',
					'**Layout** — the header pins. On wide screens the writing pane',
					'and the photo pane scroll independently (both scrollbars hidden),',
					'so the writing reaches its last line without the photos first. A',
					'soft fade and a “Scroll ↓” chip mark whichever pane still has',
					'more to reveal; the two collapse to a single scrolling column',
					'below `1024px`.',
				].join('\n'),
			},
			story: {height: '720px'},
		},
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
		study: {
			control: false,
			description: 'The piece to render.',
			table: {category: 'Content'},
		},
		titleId: {
			control: 'text',
			description: '`id` on the title element.',
			table: {category: 'Behaviour', defaultValue: {summary: 'case-study-title'}},
		},
	},
	args: {
		isOpen: false,
		onClose: () => {},
		study: SAMPLE,
		titleId: 'case-study-title',
	},
} satisfies Meta<typeof CaseStudyModal>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Opened from a trigger — three photos and the full build notes. */
export const Default: Story = {
	render: () => <Harness study={SAMPLE} />,
	parameters: {
		controls: {exclude: ['isOpen', 'onClose']},
		docs: {
			description: {
				story:
					'Press the button to open the dialog: the main photo leads the stack with any detail crops beneath it, and the writing pane scrolls on its own beside the photo pane. Closing it — the Close control, the scrim or `Escape` — returns focus to the button.',
			},
		},
	},
};

/** A single-photo piece — no detail crops, so the stack is one frame. */
export const SingleImage: Story = {
	render: () => (
		<Harness
			study={{
				...SAMPLE,
				index: '02',
				title: 'Malenia, Blade of Miquella',
				images: [SAMPLE.images[0]],
			}}
		/>
	),
	parameters: {
		controls: {exclude: ['isOpen', 'onClose']},
		docs: {
			description: {
				story:
					'Most pieces carry just a hero photo. The stack handles one frame as cleanly as many.',
			},
		},
	},
};

/** A longer write-up — several paragraphs of body copy beneath the lead. */
export const LongCopy: Story = {
	render: () => (
		<Harness
			study={{
				...SAMPLE,
				index: '03',
				title: 'The High Priestess',
				paragraphs: [
					'Deep crimson silk reads best when the shadows are pushed cool; the mid-tones stay saturated so the folds keep their body under the studio plinth.',
					'The gold filigree is brush-painted NMM rather than metallic pigment, so it holds its shine without catching stray highlights under the judging lamps.',
					'Skin transitions were glazed over several passes, letting each layer dry fully before the next so the ivory never muddies into the surrounding shadow.',
					'The staff and plinth were finished last, once the figure was locked to its base, to keep the contact points clean.',
				],
			}}
		/>
	),
	parameters: {
		controls: {exclude: ['isOpen', 'onClose']},
		docs: {
			description: {
				story:
					'A piece with a longer write-up. The lead paragraph and its extras scroll independently on the left, so the final paragraph stays reachable without scrolling the photo stack first.',
			},
		},
	},
};
