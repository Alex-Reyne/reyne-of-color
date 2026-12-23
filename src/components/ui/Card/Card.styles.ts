'use client';

import Image from 'next/image';
import Link from 'next/link';
import styled, {css} from 'styled-components';
import type {AppTheme} from '../../theme';

/* ─── Types ─────────────────────────────────────────────────────────────── */

/** Layout archetypes — one per card pattern in the mockups. */
export type CardVariant =
	/** Artwork on top, caption band underneath (the gallery cards). */
	| 'media'
	/** Artwork beside the copy, oxblood rail + underlined CTA. */
	| 'split'
	/** Icon, headline, copy and a closing rule (the three-up service row). */
	| 'feature'
	/** Head row (label + emblem), price, copy and a closing rule (the tier cards). */
	| 'tier';

/** Aspect ratio applied to the artwork frame. */
export type CardRatio = 'square' | 'portrait' | 'landscape' | 'wide';

/** Accent treatment: oxblood (default) or the salmon highlight. */
export type CardAccent = 'primary' | 'accent';

/** Transient props ($-prefixed) are consumed here and never hit the DOM. */
export interface StyledCardProps {
	$variant: CardVariant;
	$accent: CardAccent;
	$emphasis: boolean;
	$hoverable: boolean;
	$grayscale: boolean;
}

export interface StyledCardMediaProps {
	$inset: boolean;
}

export interface StyledCardMediaFrameProps {
	$ratio: CardRatio;
	$grayscale: boolean;
}

export interface StyledCardBodyProps {
	$variant: CardVariant;
	$raised: boolean;
}

export interface StyledCardTitleProps {
	$variant: CardVariant;
}

export interface StyledCardTextProps {
	$variant: CardVariant;
	$accent: CardAccent;
}

export interface StyledCardIconProps {
	$accent: CardAccent;
}

/* ─── Helpers ───────────────────────────────────────────────────────────── */

/** The split rail, the feature rule and the raised icon share one accent. */
const accentColor = ({theme, $accent}: {theme: AppTheme; $accent: CardAccent}) =>
	$accent === 'accent' ? theme.colors.accent : theme.colors.primary;

/** Icons sit on warm sand by default and pick up the salmon highlight. */
const accentIconColor = ({theme, $accent}: {theme: AppTheme; $accent: CardAccent}) =>
	$accent === 'accent' ? theme.colors.accent : theme.colors.sand;

/* ─── Designs ───────────────────────────────────────────────────────────── */

const variantStyles = {
	media: css`
		display: flex;
		flex-direction: column;
	`,
	split: css<StyledCardProps>`
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
		align-items: center;
		gap: 2.25rem;
		padding: 2.25rem;
		border-left: 4px solid ${accentColor};

		/* Stack the artwork above the copy on narrow screens. */
		@media (max-width: 700px) {
			grid-template-columns: minmax(0, 1fr);
			gap: 1.5rem;
			padding: 1.5rem;
		}

		@media (max-width: 420px) {
			gap: 1.25rem;
			padding: 1.25rem;
		}
	`,
	feature: css`
		display: flex;
		flex-direction: column;
		padding: 2.25rem 2rem;

		/* Tighten the box on phones — full-bleed padding eats the viewport. */
		@media (max-width: 700px) {
			padding: 1.6rem 1.4rem;
		}

		@media (max-width: 420px) {
			padding: 1.35rem 1.2rem;
		}
	`,
	tier: css`
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding: 2rem;

		/* Tighten the box on phones — full-bleed padding eats the viewport. */
		@media (max-width: 700px) {
			padding: 1.6rem 1.4rem;
		}

		@media (max-width: 420px) {
			padding: 1.35rem 1.2rem;
		}
	`,
};

const ratioStyles: Record<CardRatio, string> = {
	square: '1 / 1',
	portrait: '3 / 4',
	landscape: '16 / 9',
	wide: '21 / 9',
};

const bodyStyles = {
	media: css`
		display: flex;
		/* Grows into the space left by the artwork so caption bands line up
		   across a stretched grid row. */
		flex: 1 1 auto;
		flex-direction: column;
		gap: 0.4rem;
		padding: 1.75rem 1.75rem 2rem;

		/* Trim the caption band on phones. */
		@media (max-width: 700px) {
			padding: 1.25rem 1.25rem 1.5rem;
		}
	`,
	split: css`
		display: flex;
		flex-direction: column;
		gap: 1.15rem;
	`,
	feature: css`
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	`,
	tier: css`
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
	`,
};

const titleStyles = {
	media: css`
		font-size: 1.15rem;
		line-height: 1.35;
	`,
	split: css`
		font-size: 1.6rem;
		font-style: italic;
		line-height: 1.25;

		@media (max-width: 700px) {
			font-size: 1.35rem;
		}
	`,
	feature: css`
		font-size: 1.7rem;
		line-height: 1.25;

		@media (max-width: 700px) {
			font-size: 1.4rem;
		}

		@media (max-width: 420px) {
			font-size: 1.3rem;
		}
	`,
	tier: css`
		font-family: ${({theme}) => theme.fonts.label};
		font-size: 0.72rem;
		font-weight: 600;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: ${({theme}) => theme.colors.accent};
	`,
};

const textStyles = {
	media: css`
		font-size: 0.9rem;
		line-height: 1.7;
	`,
	split: css`
		max-width: 54ch;
		font-size: 0.95rem;
		line-height: 1.75;
	`,
	feature: css`
		max-width: 40ch;
		font-size: 0.95rem;
		line-height: 1.75;
	`,
	tier: css`
		font-size: 0.88rem;
		line-height: 1.7;
	`,
};

/* ─── Shared styles ─────────────────────────────────────────────────────── */

/** Shared so <Card> and <CardLink> stay visually identical. */
export const cardStyles = css<StyledCardProps>`
	position: relative;
	/* Keeps the artwork corners flush with the card edge. */
	overflow: hidden;
	display: block;
	color: ${({theme}) => theme.colors.text};
	font-family: ${({theme}) => theme.fonts.body};
	background-color: ${({theme}) => theme.colors.surfaceRaised};
	border: 1px solid ${({theme}) => theme.colors.border};

	${({$variant}) => variantStyles[$variant]}

	/* Emphasised treatment — the raised card in a feature row. */
	${({theme, $emphasis}) =>
		$emphasis &&
		css`
			background-color: ${theme.colors.surfaceHigh};
			border-color: ${theme.colors.borderStrong};
		`}

	/* Whole-card links get lift + focus feedback. */
	${({theme, $hoverable, $grayscale}) =>
		$hoverable &&
		css`
			text-decoration: none;
			cursor: pointer;
			transition: ${theme.transitions.lift};

			&:hover {
				border-color: ${theme.colors.borderStrong};
				box-shadow: ${theme.shadows.md};
				transform: translateY(-2px);

				/* Colour returns on hover — the payoff of the mono look. */
				${$grayscale &&
				css`
					[data-slot='media'] {
						filter: grayscale(0) contrast(1);
					}
				`}
			}

			&:focus-visible {
				outline: 2px solid ${theme.colors.accent};
				outline-offset: 2px;
			}
		`}
`;

/** Underlined call-to-action — a link when the card itself is inert. */
const cardActionStyles = css`
	display: inline-flex;
	align-items: center;
	gap: 0.45rem;
	align-self: flex-start;
	padding-bottom: 0.45rem;
	border-bottom: 1px solid ${({theme}) => theme.colors.borderStrong};
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.72rem;
	font-weight: 600;
	letter-spacing: 0.2em;
	text-transform: uppercase;
	color: ${({theme}) => theme.colors.text};
	text-decoration: none;
	cursor: pointer;
	transition: ${({theme}) => theme.transitions.base};

	&:hover {
		border-bottom-color: ${({theme}) => theme.colors.accent};
		color: ${({theme}) => theme.colors.accent};
	}

	&:focus-visible {
		outline: 2px solid ${({theme}) => theme.colors.accent};
		outline-offset: 3px;
	}
`;

/* ─── Styled elements ───────────────────────────────────────────────────── */

export const StyledCard = styled.article<StyledCardProps>`
	${cardStyles}
`;

export const StyledCardLink = styled(Link)<StyledCardProps>`
	${cardStyles}
`;

/** Slot that owns the mat, so the inner artwork frame keeps its ratio. */
export const StyledCardMedia = styled.div<StyledCardMediaProps>`
	position: relative;
	flex-shrink: 0;

	/* Mat treatment — the card surface frames the artwork. */
	${({$inset}) =>
		$inset &&
		css`
			padding: 1rem 1rem 0;
		`}
`;

export const StyledCardMediaFrame = styled.div<StyledCardMediaFrameProps>`
	position: relative;
	overflow: hidden;
	aspect-ratio: ${({$ratio}) => ratioStyles[$ratio]};
	background-color: ${({theme}) => theme.colors.surface};

	/* Mono house look — a linked card restores colour on hover. */
	${({$grayscale}) =>
		$grayscale &&
		css`
			filter: grayscale(1) contrast(1.05);
			transition: filter 0.4s ease;
		`}
`;

export const StyledCardImage = styled(Image)`
	object-fit: cover;
`;

export const StyledCardBody = styled.div<StyledCardBodyProps>`
	${({$variant}) => bodyStyles[$variant]}

	/* Caption band raised to the lighter surface (the "Void Scribe" card). */
	${({theme, $raised}) =>
		$raised &&
		css`
			background-color: ${theme.colors.surfaceHigh};
		`}
`;

export const StyledCardIcon = styled.span<StyledCardIconProps>`
	display: block;
	width: 2.25rem;
	height: 2.25rem;
	margin-bottom: 0.9rem;
	color: ${accentIconColor};
	line-height: 0;

	/* Any icon passed in inherits the slot's size + colour. */
	& svg {
		width: 100%;
		height: 100%;
	}
`;

export const StyledCardTitle = styled.h3<StyledCardTitleProps>`
	/* Serif headlines, straight from the mockups. */
	margin: 0;
	font-family: ${({theme}) => theme.fonts.headline};
	font-weight: 400;
	letter-spacing: 0.01em;
	color: ${({theme}) => theme.colors.text};

	${({$variant}) => titleStyles[$variant]}
`;

/** Uppercase kicker above a card title — the split card's eyebrow. */
export const StyledCardEyebrow = styled.p`
	margin: 0;
	color: ${({theme}) => theme.colors.accent};
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.66rem;
	font-weight: 600;
	letter-spacing: 0.2em;
	text-transform: uppercase;
`;

export const StyledCardMeta = styled.p`
	margin: 0;
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.68rem;
	font-weight: 500;
	letter-spacing: 0.2em;
	text-transform: uppercase;
	color: ${({theme}) => theme.colors.textFaint};
`;

export const StyledCardText = styled.p<StyledCardTextProps>`
	margin: 0;
	color: ${({theme}) => theme.colors.textMuted};

	${({$variant}) => textStyles[$variant]}

	/* A short accent rule closes the feature copy. */
	${({theme, $variant, $accent}) =>
		$variant === 'feature' &&
		css`
			&::after {
				content: '';
				display: block;
				width: 2.75rem;
				height: 2px;
				margin-top: 1.6rem;
				background-color: ${accentColor({theme, $accent})};
			}
		`}
`;

export const StyledCardActionLink = styled.a`
	${cardActionStyles}
`;

export const StyledCardActionText = styled.span`
	${cardActionStyles}
`;

/* ─── Tier card ─────────────────────────────────────────────────────────── */

/** Head row — the tier label on the left, its emblem on the right. */
export const StyledCardTierHead = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 0.75rem;
`;

/** Inline emblem beside the tier label. */
export const StyledCardTierIcon = styled.span`
	flex-shrink: 0;
	display: inline-flex;
	width: 1.35rem;
	height: 1.35rem;
	color: ${({theme}) => theme.colors.accent};
	line-height: 0;

	& svg {
		width: 100%;
		height: 100%;
	}
`;

/**
 * Short oxblood rule that closes a card's body. `margin-top: auto` sinks it to
 * the foot, so it lines up across a stretched grid row.
 */
export const StyledCardRule = styled.span`
	display: block;
	width: 2rem;
	height: 2px;
	margin-top: auto;
	background-color: ${({theme}) => theme.colors.primary};
`;
