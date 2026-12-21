import {useState} from 'react';
import type {CSSProperties} from 'react';
import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import {ImageViewer} from './ImageViewer';

const SRC = '/gamecon-images/competition-models/Nameless-Hero/AMCP7753.jpg';

const trigger: CSSProperties = {
	padding: '0.6rem 1.2rem',
	border: '1px solid rgba(245, 179, 174, 0.4)',
	borderRadius: '100px',
	background: 'transparent',
	color: '#f5b3ae',
	fontFamily: 'var(--font-headline)',
	letterSpacing: '0.12em',
	textTransform: 'uppercase',
	cursor: 'pointer',
};

/** Wrapper that owns the open state, so the viewer can be opened and closed. */
function Demo({startOpen = true}: {startOpen?: boolean}) {
	const [open, setOpen] = useState(startOpen);
	return (
		<div style={{padding: '2rem'}}>
			<button style={trigger} type='button' onClick={() => setOpen(true)}>
				Open viewer
			</button>
			<ImageViewer
				isOpen={open}
				src={SRC}
				alt='Nameless Hero'
				onClose={() => setOpen(false)}
			/>
		</div>
	);
}

/**
 * A full-screen zoom / pan viewer for a single image, from `@/components/ui`.
 * Drag to pan; click — no drag — or the ✕ to close.
 */
const meta = {
	title: 'Components/ImageViewer',
	component: ImageViewer,
	tags: ['autodocs'],
	parameters: {
		layout: 'fullscreen',
		docs: {
			description: {
				component: [
					'A full-screen zoom / pan viewer for a single image, from',
					'`@/components/ui`. The image opens at 2× and can be dragged with a',
					'mouse or a finger to inspect any part of it.',
					'',
					'| Prop | Values | Notes |',
					'| --- | --- | --- |',
					'| `isOpen` | boolean | mounts the overlay; `false` renders nothing |',
					'| `src` | string | image source |',
					'| `alt` | string | alt text |',
					'| `onClose` | `() => void` | fired by the ✕ and by a plain click |',
					'',
					'**Gestures.** A press that moves more than a few pixels counts as a',
					'pan, not a click, so dragging never dismisses the view. Render it as a',
					'sibling of the lightbox so its fixed surface sits above the scrim.',
				].join('\n'),
			},
		},
	},
	argTypes: {
		isOpen: {
			control: false,
			description: 'Whether the overlay is mounted.',
			table: {category: 'State'},
		},
		src: {
			control: false,
			description: 'Image source.',
			table: {category: 'Content'},
		},
		alt: {
			control: 'text',
			description: 'Alt text for the image.',
			table: {category: 'Content'},
		},
		onClose: {
			control: false,
			description: 'Fired by the close button and by a plain click.',
			table: {category: 'Events'},
		},
	},
	args: {
		isOpen: true,
		src: SRC,
		alt: 'Nameless Hero',
		onClose: () => {},
	},
} satisfies Meta<typeof ImageViewer>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The viewer open on a sample piece — drag to pan, click to close. */
export const Default: Story = {
	render: () => <Demo />,
	parameters: {
		docs: {
			description: {
				story:
					'The image opens centred at 2×. Drag it to pan; a plain click (no drag) or the ✕ dismisses it.',
			},
		},
	},
};

/** The trigger alone, with the viewer closed. */
export const Closed: Story = {
	render: () => <Demo startOpen={false} />,
	parameters: {
		docs: {
			description: {
				story:
					'With `isOpen` false the component renders nothing at all — only the page’s own trigger remains.',
			},
		},
	},
};
