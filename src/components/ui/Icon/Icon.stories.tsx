import type {CSSProperties, ComponentType} from 'react';
import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import * as AllIcons from '../icons';
import {Icon} from './Icon';
import type {IconProps} from './Icon';

/* ─── Galleries ─────────────────────────────────────────────────────────────── */

const LINE = [
	'Scissors',
	'Paintbrush',
	'Wrench',
	'Mail',
	'Instagram',
	'ArrowRight',
	'ExternalLink',
	'ZoomIn',
	'Sparkles',
	'Sword',
	'Swords',
	'Shield',
	'Skull',
	'Crown',
	'Scroll',
	'Wand',
	'Flame',
	'Gem',
	'Dice',
	'Anvil',
	'Hammer',
	'Axe',
	'Castle',
	'Compass',
	'Palette',
] as const;

const SOLID = [
	'CrossedSwords',
	'RustySword',
	'CrestedHelmet',
	'ArrowsShield',
	'DiceD20',
	'MagicPotion',
	'BurningSkull',
	'DragonHead',
	'CastleRuins',
] as const;

/** Line art beside solid art, for judging the weight difference. */
const MIXED = [
	'Sword',
	'Swords',
	'Shield',
	'Skull',
	'Dice',
	'CrossedSwords',
	'RustySword',
	'ArrowsShield',
	'BurningSkull',
	'DiceD20',
] as const;

const grid: CSSProperties = {
	display: 'grid',
	gridTemplateColumns: 'repeat(auto-fill, minmax(104px, 1fr))',
	gap: '1.5rem 1rem',
	maxWidth: '900px',
};

const label: CSSProperties = {
	marginTop: '0.6rem',
	fontFamily: 'var(--font-body)',
	fontSize: '0.62rem',
	letterSpacing: '0.08em',
	textTransform: 'uppercase',
	color: 'var(--color-text-muted)',
};

/** The design props a story passes through to every glyph it renders. */
type GlyphProps = Pick<IconProps, 'size' | 'strokeWidth' | 'color'>;

function Gallery({
	names,
	size,
	strokeWidth,
	color,
}: {names: readonly (keyof typeof AllIcons)[]} & GlyphProps) {
	return (
		<div style={grid}>
			{names.map(name => {
				const Glyph = AllIcons[name] as ComponentType<GlyphProps>;
				return (
					<figure key={name} style={{margin: 0, textAlign: 'center'}}>
						<Glyph size={size} strokeWidth={strokeWidth} color={color} />
						<figcaption style={label}>{name}</figcaption>
					</figure>
				);
			})}
		</div>
	);
}


/**
 * Iconography for the whole site.
 *
 * Two curated Iconify collections ship as data (no runtime API calls):
 *
 * | Set | Licence | Role |
 * | --- | --- | --- |
 * | Lucide — line art, 24px grid | ISC, no credit needed | the default set |
 * | Game Icons — solid, 512px grid | **CC BY 3.0, credit required** | flavour only |
 *
 * Prefer the named components (`<Sword />`, `<CrossedSwords />`) — they are
 * typo-proof and carry provenance. Reach for `<Icon icon='…' />` only for a name
 * that has no component yet. See `icons/README.md` to add icons
 * (`npm run icons:build`) and for the attribution rules.
 */
const meta = {
	title: 'Components/Icon',
	component: Icon,
	tags: ['autodocs'],
	parameters: {
		layout: 'padded',
		docs: {
			description: {
				component: [
					'Icons inherit `currentColor`, so they pick up the Card icon slot',
					'(sand / salmon) or the surrounding text colour with no extra props.',
					'',
					'| Prop | Default | Notes |',
					'| --- | --- | --- |',
					'| `icon` | — | `prefix:name`, autocompletes from the curated set |',
					'| `size` | `1.25rem` | square; numbers are px |',
					'| `strokeWidth` | `1.5` | line-art weight; `null` keeps the artwork’s own |',
					'| `color` | inherited | overrides `currentColor` for this icon only |',
					'| `label` | — | accessible name — **omit for decorative icons** |',
					'',
					'Every story is arg-driven, so the Controls panel edits the galleries live.',
					'Where a story shows a ladder of values (`Sizes`, `Stroke Weight`), a dashed',
					'marker tracks whichever value the arg is currently set to — nothing in the',
					'story is hard-coded except which glyphs are on show.',
					'',
					'Omit `label` and the icon is `aria-hidden`; pass one and it becomes',
					'`role="img"` with that name. Every icon inside a feature card is',
					'decorative, because the title carries the meaning.',
				].join('\n'),
			},
		},
	},
	argTypes: {
		icon: {
			control: 'text',
			description: 'Iconify name, e.g. `lucide:sword`.',
			table: {category: 'Content'},
		},
		size: {
			control: 'text',
			description: 'Square size — any CSS length, numbers are px.',
			table: {category: 'Appearance', defaultValue: {summary: '1.25rem'}},
		},
		strokeWidth: {
			control: 'number',
			description: 'Stroke weight for line-art sets; `null` leaves it alone.',
			table: {category: 'Appearance', defaultValue: {summary: '1.5'}},
		},
		color: {
			/* Text rather than a colour picker, because the house values are CSS
			   variables (`var(--color-sand)`) that a picker would mangle. */
			control: 'text',
			description: 'Overrides `currentColor` for this icon only.',
			table: {category: 'Appearance', defaultValue: {summary: 'inherited'}},
		},
		label: {
			control: 'text',
			description: 'Accessible name. Omit to mark the icon decorative.',
			table: {category: 'Accessibility'},
		},
	},
	args: {
		icon: 'lucide:sword',
		size: '1.75rem',
		strokeWidth: 1.5,
	},
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Every story reads its design props from args, so the ladders below mark the
    current value with a dashed outline instead of hiding it. */
const SIZES = ['0.875rem', '1.25rem', '1.75rem', '2.5rem', '3.5rem'] as const;
const WEIGHTS = [1, 1.5, 2, null] as const;

const stack: CSSProperties = {
	display: 'flex',
	flexWrap: 'wrap',
	alignItems: 'flex-end',
	gap: '1.75rem',
};

/** Marks the value the story arg is currently set to. */
const activeMark: CSSProperties = {
	display: 'inline-flex',
	outline: '1px dashed var(--color-accent)',
	outlineOffset: '0.5rem',
};

/** The default set — 25 line-art icons on the 24px grid. */
export const LineArt: Story = {
	render: ({size, strokeWidth, color}) => (
		<Gallery names={LINE} size={size} strokeWidth={strokeWidth} color={color} />
	),
};

/** The fantasy layer: solid 512px silhouettes, drawn for RPG/board-game UI. */
export const Fantasy: Story = {
	args: {color: 'var(--color-sand)'},
	render: ({size, strokeWidth, color}) => (
		<Gallery names={SOLID} size={size} strokeWidth={strokeWidth} color={color} />
	),
	parameters: {
		docs: {
			description: {
				story:
					'These read heavier than the line set by design. Use them for badges and section marks, not beside line art in UI chrome.',
			},
		},
	},
};

/** Line art next to solid art at the same box size — the contrast to watch. */
export const MixedWeight: Story = {
	render: ({size, strokeWidth, color}) => (
		<Gallery
			names={MIXED}
			size={size}
			strokeWidth={strokeWidth}
			color={color}
		/>
	),
};

/** `size` accepts any CSS length; the marker tracks the current value. */
export const Sizes: Story = {
	render: ({icon, size, strokeWidth, color}) => (
		<div style={stack}>
			{SIZES.map(ladderSize => (
				<figure key={ladderSize} style={{margin: 0, textAlign: 'center'}}>
					<span style={ladderSize === size ? activeMark : undefined}>
						<Icon
							icon={icon}
							size={ladderSize}
							strokeWidth={strokeWidth}
							color={color}
						/>
					</span>
					<figcaption style={label}>{ladderSize}</figcaption>
				</figure>
			))}
		</div>
	),
	parameters: {
		docs: {
			description: {
				story:
					'The ladder is fixed; the dashed marker follows the `size` arg, and `icon` / `strokeWidth` / `color` apply to every glyph.',
			},
		},
	},
};

/** `strokeWidth` re-weights line art without touching the artwork data. */
export const StrokeWeight: Story = {
	args: {size: '3rem'},
	render: ({icon, size, strokeWidth, color}) => (
		<div style={stack}>
			{WEIGHTS.map(weight => (
				<figure key={String(weight)} style={{margin: 0, textAlign: 'center'}}>
					<span style={weight === strokeWidth ? activeMark : undefined}>
						<Icon icon={icon} size={size} strokeWidth={weight} color={color} />
					</span>
					<figcaption style={label}>
						{weight === null ? 'null (own)' : weight}
					</figcaption>
				</figure>
			))}
		</div>
	),
	parameters: {
		docs: {
			description: {
				story:
					'Line sets bake `stroke-width="2"` into the artwork; CSS wins over that, so the marker shows which weight the arg is set to.',
			},
		},
	},
};

/** Decorative by default; `label` turns the second icon into a named image. */
export const Accessibility: Story = {
	args: {icon: 'lucide:flame', size: '2rem', label: 'On fire'},
	render: args => (
		<div style={{display: 'flex', gap: '2.5rem', alignItems: 'center'}}>
			<figure style={{margin: 0, textAlign: 'center'}}>
				{/* Deliberately no label — this is the default, aria-hidden state. */}
				<Icon
					icon={args.icon}
					size={args.size}
					strokeWidth={args.strokeWidth}
					color={args.color}
				/>
				<figcaption style={label}>decorative (aria-hidden)</figcaption>
			</figure>
			<figure style={{margin: 0, textAlign: 'center'}}>
				<Icon {...args} />
				<figcaption style={label}>role=img + name</figcaption>
			</figure>
		</div>
	),
	parameters: {
		docs: {
			description: {
				story:
					'The right-hand icon takes every arg including `label`; the left one is intentionally bare, so the pair shows what the default decoration does.',
			},
		},
	},
};

/** The sizes and colours icons take in the two slots the library uses — a Card
    icon slot (2.25rem, sand / salmon) and a Button label (`1em`, inheriting the
    label colour). For the components themselves with their own arg sets, see
    **Card → Feature Row** and **Button → With Icon**. */
export const InContext: Story = {
	args: {color: 'var(--color-sand)', size: '2.25rem'},
	render: args => (
		<div
			style={{
				display: 'flex',
				alignItems: 'center',
				flexWrap: 'wrap',
				gap: '3rem',
			}}
		>
			<Icon {...args} icon='lucide:scissors' />
			<Icon {...args} icon='game-icons:crossed-swords' />
			<Icon {...args} icon='lucide:wrench' />
			<span
				style={{
					display: 'inline-flex',
					alignItems: 'center',
					gap: '0.5rem',
					fontFamily: 'var(--font-headline)',
					fontSize: '0.8rem',
					letterSpacing: '0.2em',
					textTransform: 'uppercase',
					color: 'var(--color-accent)',
				}}
			>
				<Icon {...args} size='1em' icon='lucide:scroll' /> Inquire
			</span>
		</div>
	),
};
