'use client';

import styled, {css} from 'styled-components';
import type {AppTheme} from '../../theme';

/* ─── Types ─────────────────────────────────────────────────────────────── */

/** Text alignment — centred display (Home) or left editorial (inner pages). */
export type HeroAlign = 'center' | 'left';

/** Legibility scrim laid over the artwork. */
export type HeroScrim = 'center' | 'left' | 'none';

/** Transient props ($-prefixed) are consumed here and never hit the DOM. */
export interface StyledHeroProps {
	$align: HeroAlign;
	$scrim: HeroScrim;
}

export interface StyledHeroInnerProps {
	$align: HeroAlign;
}

export interface StyledHeroTitleProps {
	$align: HeroAlign;
	$accent: boolean;
}

export interface StyledHeroCopyProps {
	$align: HeroAlign;
}

export interface StyledHeroActionsProps {
	$align: HeroAlign;
}

/* ─── Helpers ───────────────────────────────────────────────────────────── */

/** Overlay tint drawn from the page background, so scrims stay token-driven. */
const tint = (theme: AppTheme, alpha: number) =>
	`color-mix(in srgb, ${theme.colors.background} ${alpha}%, transparent)`;

/** Copy colour differs per alignment — solid muted grey vs a lighter editorial tint. */
const copyColor = ({theme, $align}: {theme: AppTheme; $align: HeroAlign}) =>
	$align === 'left'
		? `color-mix(in srgb, ${theme.colors.text} 72%, transparent)`
		: theme.colors.textMuted;

/* ─── Designs ───────────────────────────────────────────────────────────── */

const alignStyles = {
	/** Centred display band (Home) — fills the rest of the first viewport below the navbar. */
	center: css`
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		padding: 5rem 2rem 5.5rem;
		min-height: calc(100svh - 4.5rem);

		@media (max-width: 700px) {
			padding: 3.5rem 1.5rem 4rem;
		}

		@media (max-width: 420px) {
			padding: 3rem 1.1rem 3rem;
		}
	`,
	/** Left editorial banner (inner pages). */
	left: css`
		flex-direction: column;
		align-items: flex-start;
		justify-content: center;
		text-align: left;
		/* Horizontal padding lives on the inner column below, so the accent rule
		   and copy share the bands' 72rem left edge instead of hugging the edge. */
		padding: 4rem 0 3.5rem;
		min-height: clamp(420px, 35vw, 520px);

		@media (max-width: 700px) {
			padding: 3rem 0 2.75rem;
			min-height: 340px;
			/* Keep the subject clear of the left text column on phones. */
			background-position: center 30%;
		}

		@media (max-width: 420px) {
			padding: 2.5rem 0 2.5rem;
			/* Subject shifted right, clear of the stacked text. */
			background-position: 65% 25%;
		}
	`,
};

/** Static scrim over the (dynamic) artwork. */
const scrimStyles = {
	/**
	 * Centred: a soft vignette behind the copy block plus a top/bottom wash, so
	 * the headline and buttons keep contrast while the centrepiece stays crisp.
	 */
	center: css`
		background:
			radial-gradient(
				ellipse 75% 65% at 50% 46%,
				${({theme}) => tint(theme, 50)} 0%,
				${({theme}) => tint(theme, 26)} 55%,
				transparent 100%
			),
			linear-gradient(
				180deg,
				${({theme}) => tint(theme, 60)} 0%,
				${({theme}) => tint(theme, 22)} 52%,
				${({theme}) => tint(theme, 72)} 100%
			);
	`,
	/**
	 * Left editorial: strong only behind the left text column, clearing to the
	 * right so the bright miniatures stay crisp, plus a light bottom fade.
	 */
	left: css`
		background:
			linear-gradient(
				90deg,
				${({theme}) => tint(theme, 88)} 0%,
				${({theme}) => tint(theme, 74)} 34%,
				${({theme}) => tint(theme, 14)} 56%,
				transparent 72%
			),
			linear-gradient(
				180deg,
				transparent 0%,
				transparent 64%,
				${({theme}) => tint(theme, 50)} 86%,
				${({theme}) => tint(theme, 82)} 100%
			);
	`,
	none: css`
		background: none;
	`,
};

const innerAlignStyles = {
	center: css`
		align-items: center;
		max-width: 900px;
	`,
	left: css`
		align-items: flex-start;
		/* The bands' 72rem (max-w-6xl) column, so the hero copy sits on the same
		   left edge as the sections below. */
		max-width: 72rem;
		margin: 0 auto;
		padding: 0 2rem;

		@media (max-width: 700px) {
			padding: 0 1.5rem;
		}

		@media (max-width: 420px) {
			padding: 0 1rem;
		}
	`,
};

const titleAlignStyles = {
	center: css`
		font-size: clamp(2.6rem, 6.5vw, 5.25rem);
		font-weight: 700;
		line-height: 1.04;
		letter-spacing: -0.015em;
		margin-bottom: 1.75rem;

		@media (max-width: 420px) {
			margin-bottom: 1.25rem;
		}
	`,
	left: css`
		font-size: clamp(3.25rem, 6.5vw, 5.15rem);
		/* The design's editorial measure — the copy column's width, so a long
		   headline wraps instead of stretching across the whole container. */
		max-width: 40rem;
		margin-bottom: 1.5rem;
	`,
};

const copyAlignStyles = {
	center: css`
		font-size: clamp(0.82rem, 1.5vw, 1.02rem);
		letter-spacing: 0.16em;
		text-transform: uppercase;
		max-width: 820px;
		margin-bottom: 3rem;

		@media (max-width: 700px) {
			letter-spacing: 0.08em;
			max-width: 100%;
		}

		@media (max-width: 420px) {
			letter-spacing: 0.05em;
			margin-bottom: 2rem;
		}
	`,
	left: css`
		font-size: 1.05rem;
		max-width: 27rem;
		margin-bottom: 2.5rem;
	`,
};

const actionsAlignStyles = {
	center: css`
		justify-content: center;
	`,
	left: css`
		gap: 1rem;
	`,
};

/* ─── Styled elements ───────────────────────────────────────────────────── */

export const StyledHero = styled.section<StyledHeroProps>`
	position: relative;
	display: flex;
	overflow: hidden;
	width: 100%;
	max-width: none;
	margin: 0;
	/* Artwork + focal point travel as custom properties so the responsive rules
	   below can still retarget the crop. */
	background-image: var(--hero-image);
	background-position: var(--hero-position, center);
	background-size: cover;
	background-repeat: no-repeat;

	${({$align}) => alignStyles[$align]}

	&::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: 0;
		pointer-events: none;

		${({$scrim}) => scrimStyles[$scrim]}
	}

	/* Flat dark wash on phones — no directional gradient. */
	@media (max-width: 700px) {
		&::before {
			${({theme, $scrim}) =>
				$scrim !== 'none' &&
				css`
					background: ${tint(theme, 78)};
				`}
		}
	}
`;

export const StyledHeroInner = styled.div<StyledHeroInnerProps>`
	position: relative;
	z-index: 1;
	display: flex;
	flex-direction: column;
	width: 100%;

	${({$align}) => innerAlignStyles[$align]}

	/* Crimson accent rule that leads into the eyebrow (editorial hero only). */
	${({theme, $align}) =>
		$align === 'left' &&
		css`
			&::before {
				content: '';
				display: block;
				width: 3rem;
				height: 2px;
				margin-bottom: 1.35rem;
				background: ${theme.colors.primary};
			}
		`}
`;

export const StyledHeroEyebrow = styled.p`
	color: color-mix(
		in srgb,
		${({theme}) => theme.colors.accent} 85%,
		transparent
	);
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.7rem;
	font-weight: 600;
	letter-spacing: 0.26em;
	text-transform: uppercase;
	margin-bottom: 1rem;
	text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
`;

export const StyledHeroTitle = styled.h1<StyledHeroTitleProps>`
	/* Jim Nightshade — the design's display face for the opening headline. */
	font-family: ${({theme}) => theme.fonts.display};
	/* Jim Nightshade ships a single 400 weight, so 700 would be a
	   browser-synthesised faux bold. The italic accent tail is synthesised too,
	   since the family has no italic. */
	font-weight: 400;
	line-height: 1.1;
	letter-spacing: -0.01em;
	color: ${({theme}) => theme.colors.text};
	text-shadow: 0 2px 12px rgba(0, 0, 0, 0.55);

	${({$align}) => titleAlignStyles[$align]}

	/* Accent headline — final line italic salmon, first line upright cream.
	   Relies on the caller's <br>, so it stays a pure-CSS treatment. */
	${({theme, $accent}) =>
		$accent &&
		css`
			font-style: italic;
			color: ${theme.colors.accent};

			&::first-line {
				font-style: normal;
				color: ${theme.colors.text};
			}
		`}
`;

export const StyledHeroCopy = styled.p<StyledHeroCopyProps>`
	font-family: ${({theme}) => theme.fonts.body};
	line-height: 1.8;
	color: ${copyColor};
	text-shadow: 0 1px 6px rgba(0, 0, 0, 0.45);

	${({$align}) => copyAlignStyles[$align]}
`;

export const StyledHeroActions = styled.div<StyledHeroActionsProps>`
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 1.25rem;

	${({$align}) => actionsAlignStyles[$align]}

	@media (max-width: 700px) {
		width: 100%;
		flex-direction: column;

		/* Stacked, full-width CTAs on small screens — layout only. */
		& > * {
			width: 100%;
		}
	}

	@media (max-width: 420px) {
		gap: 0.85rem;
	}
`;
