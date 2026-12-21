import {useState} from 'react';
import type {CSSProperties, ReactNode} from 'react';
import Image from 'next/image';
import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import {Button} from '../Button';
import {Modal} from './Modal';

/* ─── Sample content ─────────────────────────────────────────────────────────
   The shell owns the chrome; these samples prove arbitrary content drops
   straight in, reading like the pages that actually place the modal. */

const body: CSSProperties = {
	display: 'flex',
	flexDirection: 'column',
	gap: '0.85rem',
	width: 'min(30rem, 80vw)',
	fontFamily: 'var(--font-body)',
	fontSize: '0.9rem',
	lineHeight: 1.7,
	color: 'var(--color-text-muted)',
};

const heading: CSSProperties = {
	margin: 0,
	fontFamily: 'var(--font-headline)',
	fontSize: '1.4rem',
	fontWeight: 400,
	color: 'var(--color-accent)',
};

const artFrame: CSSProperties = {
	position: 'relative',
	width: 'min(30rem, 80vw)',
	aspectRatio: '4 / 3',
	overflow: 'hidden',
	borderRadius: '2px',
	border: '1px solid var(--color-border)',
};

const SAMPLE_IMAGES = [
	'/high-priestess.jpg',
	'/2b-feature-image.jpg',
	'/kirby-feature-image.jpg',
];

const caption: CSSProperties = {
	fontFamily: 'var(--font-body)',
	fontSize: '0.82rem',
	letterSpacing: '0.12em',
	textTransform: 'uppercase',
	color: 'var(--color-accent)',
};

/** Plain copy body — the shell around it is what the component owns. */
function SampleBody() {
	return (
		<div style={body}>
			<h3 style={heading}>The dialog body is yours</h3>
			<p style={{margin: 0}}>
				The shell supplies the scrim, the centred panel and the close button.
				Everything inside — artwork, copy, controls — is whatever the page
				passes as <code>children</code>.
			</p>
		</div>
	);
}

/**
 * Controlled pair: an opener flips `isOpen` so closing can actually be
 * exercised. When the shell's own ✕ is hidden the body carries a dismiss
 * button instead, mirroring how a real page wires its own control.
 */
function Harness({
	children,
	hideCloseButton,
	ariaLabel,
	trigger = 'Open dialog',
}: {
	children: ReactNode;
	hideCloseButton?: boolean;
	ariaLabel?: string;
	trigger?: string;
}) {
	const [isOpen, setIsOpen] = useState(true);
	const open = () => setIsOpen(true);
	const close = () => setIsOpen(false);

	return (
		<>
			<Button size='sm' onClick={open}>
				{trigger}
			</Button>
			<Modal
				isOpen={isOpen}
				onClose={close}
				aria-label={ariaLabel}
				hideCloseButton={hideCloseButton}
			>
				{children}
				{hideCloseButton ? (
					<Button size='sm' onClick={close}>
						Dismiss
					</Button>
				) : null}
			</Modal>
		</>
	);
}

/**
 * Stateful demo of the built-in filmstrip: the thumbnails drive the photo on
 * the panel, exactly as a real page wires `activeIndex` / `onSelect`.
 */
function ThumbnailHarness() {
	const [isOpen, setIsOpen] = useState(true);
	const [activeIndex, setActiveIndex] = useState(0);

	return (
		<>
			<Button size='sm' onClick={() => setIsOpen(true)}>
				Open viewer
			</Button>
			<Modal
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				aria-label='High Priestess'
				footer={
					<span style={caption}>
						High Priestess · {activeIndex + 1} / {SAMPLE_IMAGES.length}
					</span>
				}
				thumbnails={{
					images: SAMPLE_IMAGES,
					activeIndex,
					onSelect: setActiveIndex,
					label: 'High Priestess images',
				}}
			>
				<div style={artFrame}>
					<Image
						src={SAMPLE_IMAGES[activeIndex]}
						alt={`High Priestess — photo ${activeIndex + 1}`}
						fill
						sizes='(max-width: 768px) 90vw, 30rem'
						style={{objectFit: 'cover'}}
					/>
				</div>
			</Modal>
		</>
	);
}

/**
 * The dialog shell: a blurred scrim, a bordered panel and a close button.
 * It is deliberately dumb — the panel holds only what you pass it, and an
 * optional `footer` runs beneath it — so a gallery lightbox, a form and a
 * confirm share one primitive.
 */
const meta = {
	title: 'Components/Modal',
	component: Modal,
	tags: ['autodocs'],
	parameters: {
		layout: 'fullscreen',
		docs: {
			description: {
				component: [
					'Modal shell from `@/components/ui`. It owns the chrome *around* a',
					'dialog and nothing about the content inside it.',
					'',
					'| Prop | Values | Notes |',
					'| --- | --- | --- |',
					'| `isOpen` | boolean | mount switch; `false` renders nothing |',
					"| `onClose` | `() => void` | fired by the scrim · the ✕ · `Escape` |",
					'| `aria-label` | string | dialog name; defaults to `Dialog` |',
					'| `hideCloseButton` | boolean | drop the built-in ✕ |',
					'| `className` | string | forwarded to the panel |',
					'| `footer` | node | content *beneath* the panel, still centred |',
					'| `thumbnails` | `ModalThumbnails` | optional photo filmstrip beneath the footer |',
					'',
					'**Behaviour** — while open the shell locks page scroll and closes on',
					'the scrim, the ✕ and `Escape`. It renders a `role="dialog"` /',
					'`aria-modal` root centred on the viewport with a fade + scale',
					'entrance, and stops clicks inside the dialog from reaching the scrim.',
					'',
					'**Layout** — `children` sit on the bordered panel (the box owns the',
					'gold chrome); `footer` renders below it in the same centred column.',
					'That is the gallery shape: the artwork on the panel, the caption',
					'and set navigation beneath it.',
					'',
					'**Scope** — the shell is intentionally minimal: no focus trap, no',
					'fixed width. Compose whatever else you need inside `children`.',
				].join('\n'),
			},
			// The scrim and centred panel need more room than the default canvas.
			story: {height: '600px'},
		},
	},
	argTypes: {
		isOpen: {
			control: 'boolean',
			description: 'Mount switch — `false` renders nothing.',
			table: {category: 'State', defaultValue: {summary: 'true'}},
		},
		onClose: {
			control: false,
			description: 'Fired by the scrim, the ✕ and `Escape`.',
			table: {category: 'Events'},
		},
		'aria-label': {
			control: 'text',
			description: 'Accessible name for the dialog.',
			table: {category: 'Behaviour', defaultValue: {summary: 'Dialog'}},
		},
		hideCloseButton: {
			control: 'boolean',
			description: 'Hide the built-in ✕.',
			table: {category: 'Appearance', defaultValue: {summary: 'false'}},
		},
		className: {
			control: false,
			description: 'Forwarded to the panel.',
			table: {category: 'Behaviour'},
		},
		footer: {
			control: false,
			description: 'Content beneath the panel, inside the centred column.',
			table: {category: 'Content'},
		},
		thumbnails: {
			control: false,
			description: 'Filmstrip data rendered beneath the panel and footer.',
			table: {category: 'Content'},
		},
		children: {
			control: false,
			description: 'The dialog body.',
			table: {category: 'Content'},
		},
	},
	args: {
		isOpen: true,
		onClose: () => {},
		'aria-label': 'Reyne of Color dialog',
		hideCloseButton: false,
		children: <SampleBody />,
	},
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The shell open over the page — flip `hideCloseButton` or the label live. */
export const Default: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'The panel is centred, gold-hairlined and closes on the scrim, the ✕ or Escape. Closing fires the spied `onClose` (see the Actions panel); `EscapeAndOverlay` runs a real, stateful close.',
			},
		},
	},
};

/** No built-in ✕ — the body owns how the dialog closes. */
export const WithoutCloseButton: Story = {
	args: {hideCloseButton: true},
	render: ({'aria-label': ariaLabel, hideCloseButton}) => (
		<Harness ariaLabel={ariaLabel} hideCloseButton={hideCloseButton}>
			<SampleBody />
		</Harness>
	),
	parameters: {
		docs: {
			description: {
				story:
					'Set `hideCloseButton` when the dialog carries its own dismiss affordance — a footer "Confirm"/"Cancel" pair, or a full-bleed image you want uncluttered. Escape and the scrim still close it.',
			},
		},
	},
};

/** Longer copy, wrapped inside the panel. */
export const LongContent: Story = {
	args: {
		children: (
			<div style={body}>
				<h3 style={heading}>How a commission runs</h3>
				<p style={{margin: 0}}>
					Every commission starts with a brief and a few reference photos. Tell
					us what you have in mind — the pieces, the scale and the finish you
					are after — and the quote comes back with the price per piece, the
					base treatment and the time it will take on the bench. Once the brief
					is signed off the piece is scheduled, and progress photos land in
					your inbox from prime to varnish.
				</p>
			</div>
		),
	},
	parameters: {
		docs: {
			description: {
				story:
					'The shell sets no width. Content wraps to whatever box it brings — here a `min(30rem, 80vw)` column — so a lightbox can pass a huge image and a form can pass a narrow column without touching the primitive.',
			},
		},
	},
};

/** Artwork inside the shell — the gallery lightbox shape. */
export const WithArtwork: Story = {
	args: {
		children: (
			<div style={body}>
				<div style={artFrame}>
					<Image
						src='/high-priestess.jpg'
						alt='High Priestess — painted bust'
						fill
						sizes='(max-width: 768px) 90vw, 30rem'
						style={{objectFit: 'cover'}}
					/>
				</div>
				<p style={{margin: 0, textAlign: 'center'}}>High Priestess</p>
			</div>
		),
	},
	parameters: {
		docs: {
			description: {
				story:
					'Media composes the same as any node. The real gallery adds its own arrows, zoom and set navigation on top — the shell only contributes the scrim, the panel and the close button.',
			},
		},
	},
};

/** A caption beneath the panel — the gallery lightbox's shape. */
export const WithFooter: Story = {
	args: {
		footer: (
			<span
				style={{
					fontFamily: 'var(--font-body)',
					fontSize: '0.82rem',
					letterSpacing: '0.12em',
					textTransform: 'uppercase',
					color: 'var(--color-accent)',
				}}
			>
				High Priestess · $240
			</span>
		),
	},
	parameters: {
		docs: {
			description: {
				story:
					'`footer` renders under the panel but still inside the centred column, so the bordered box holds only the artwork. The gallery uses it for the model name, price, photo counter and the Prev/Next-set controls.',
			},
		},
	},
};

/** Stateful demo — a real close on the scrim, the ✕ and Escape. */
export const EscapeAndOverlay: Story = {
	render: () => (
		<Harness trigger='Open the dialog'>
			<SampleBody />
		</Harness>
	),
	parameters: {
		controls: {exclude: ['isOpen', 'onClose']},
		docs: {
			description: {
				story:
					'Press `Escape` or click the dark scrim and the dialog closes; reopen it with the button. Both routes (and the ✕) call `onClose`, so the page keeps a single source of truth for dismissal.',
			},
		},
	},
};

/** The built-in filmstrip — a set's photos as clickable frames. */
export const WithThumbnails: Story = {
	render: () => <ThumbnailHarness />,
	parameters: {
		controls: {exclude: ['thumbnails', 'isOpen', 'onClose']},
		docs: {
			description: {
				story:
					'Pass `thumbnails` and the shell renders the filmstrip beneath the panel *and* `footer`. The page keeps the current index and hands it in via `activeIndex`; the strip reports picks through `onSelect`. Click a frame to swap the photo.',
			},
		},
	},
};

