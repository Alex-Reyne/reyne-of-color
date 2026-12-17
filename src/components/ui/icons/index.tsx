import type {ComponentType} from 'react';
import {Icon} from '../Icon';
import type {IconProps} from '../Icon';

/**
 * Deliberately NOT a `'use client'` module. Every export of a client module is
 * replaced by a client-reference proxy when a Server Component imports it, which
 * would turn the plain `ICON_CREDITS` array into a non-iterable object
 * (`ICON_CREDITS.filter is not a function`). This module holds no client-only
 * code — it just composes `<Icon>` and re-exports the generated data — so leaving
 * it directive-free lets both Server and Client Components share it safely.
 */

/** Props for a curated icon — everything from `Icon` except the name. */
export type CuratedIconProps = Omit<IconProps, 'icon'>;

/** Binds an Iconify name to a component, so call sites cannot typo a name. */
function createIcon(name: IconProps['icon']): ComponentType<CuratedIconProps> {
	const CuratedIcon = (props: CuratedIconProps) => (
		<Icon icon={name} {...props} />
	);
	CuratedIcon.displayName = `Icon(${name})`;
	return CuratedIcon;
}

/* ─── Line art — Lucide (ISC, no attribution) ────────────────────────────────
   A 24px grid with a single stroke, thinned to 1.5 by <Icon>. Reach for this
   set first: it sits next to text, inside buttons, and in UI chrome. */

/** Scissors — the "Oddities" service card. */
export const Scissors = createIcon('lucide:scissors');
/** Paintbrush — the "Masterclass" service card. */
export const Paintbrush = createIcon('lucide:paintbrush');
/** Wrench — the "Tabletop Gaming" service card. */
export const Wrench = createIcon('lucide:wrench');
export const Mail = createIcon('lucide:mail');
export const Instagram = createIcon('lucide:instagram');
/** Arrow left — gallery lightbox "previous set". */
export const ArrowLeft = createIcon('lucide:arrow-left');
export const ArrowRight = createIcon('lucide:arrow-right');
/** Chevron left — gallery lightbox "previous photo". */
export const ChevronLeft = createIcon('lucide:chevron-left');
/** Chevron right — gallery lightbox "next photo". */
export const ChevronRight = createIcon('lucide:chevron-right');
export const ExternalLink = createIcon('lucide:external-link');
export const ZoomIn = createIcon('lucide:zoom-in');
export const Sparkles = createIcon('lucide:sparkles');
export const Sword = createIcon('lucide:sword');
export const Swords = createIcon('lucide:swords');
export const Shield = createIcon('lucide:shield');
export const Skull = createIcon('lucide:skull');
export const Crown = createIcon('lucide:crown');
export const Scroll = createIcon('lucide:scroll');
/** Wand with sparkles (`wand-sparkles` in the set). */
export const Wand = createIcon('lucide:wand-sparkles');
export const Flame = createIcon('lucide:flame');
export const Gem = createIcon('lucide:gem');
/** Plural in the set — a pair of dice. */
export const Dice = createIcon('lucide:dices');
export const Anvil = createIcon('lucide:anvil');
export const Hammer = createIcon('lucide:hammer');
export const Axe = createIcon('lucide:axe');
export const Castle = createIcon('lucide:castle');
export const Compass = createIcon('lucide:compass');
export const Palette = createIcon('lucide:palette');

/* ─── Solid flavour — Game Icons (CC BY 3.0, attribution required) ───────────
   512px monochrome silhouettes with no stroke, drawn for RPG/board-game UI.
   Use them as badges, section marks and tabletop accents — never as UI chrome
   next to line art. Attribution is live in the site footer (ICON_CREDITS). */

/** Crossed swords silhouette — tabletop / warband sections. */
export const CrossedSwords = createIcon('game-icons:crossed-swords');
/** Rusted blade — battle-damage and weathering flavour. */
export const RustySword = createIcon('game-icons:rusty-sword');
/** Great helm — the armoured-knight motif from the gallery. */
export const CrestedHelmet = createIcon('game-icons:crested-helmet');
/** Arrow-studded shield — siege-worn regiment marks. */
export const ArrowsShield = createIcon('game-icons:arrows-shield');
/** Twenty-sided die. */
export const DiceD20 = createIcon('game-icons:dice-twenty-faces-twenty');
export const MagicPotion = createIcon('game-icons:magic-potion');
/** Brush silhouette — the freehand painting craft. Distinct from the Lucide
    `Paintbrush` line icon in the set above. */
export const Brush = createIcon('game-icons:paint-brush');
export const BurningSkull = createIcon('game-icons:burning-skull');
export const DragonHead = createIcon('game-icons:dragon-head');
export const CastleRuins = createIcon('game-icons:castle-ruins');

export {ICON_CREDITS} from './data';
export type {CuratedIconName, IconCredit} from './data';
