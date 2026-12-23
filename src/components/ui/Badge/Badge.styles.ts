'use client';

import styled, {css} from 'styled-components';

/* ─── Types ─────────────────────────────────────────────────────────────── */

/**
 * Pill treatments — a quiet outline, a status pill, a price tag, or a piece's
 * state stamp. `available` / `medalists` are the accented gallery-card states;
 * `muted` is the neutral "sold" stamp that sits over artwork.
 */
export type BadgeVariant =
	| 'default'
	| 'status'
	| 'price'
	| 'sold'
	| 'available'
	| 'medalists'
	| 'muted';

/** Transient props ($-prefixed) are consumed here and never hit the DOM. */
export interface StyledBadgeProps {
	$variant: BadgeVariant;
	$struck: boolean;
}

/* ─── Designs ───────────────────────────────────────────────────────────── */

/** Accented state stamp — shared by the `available` and `medalists` states. */
const accentStamp = css`
	border-color: ${({theme}) => theme.colors.borderStrong};
	background-color: color-mix(
		in srgb,
		${({theme}) => theme.colors.background} 88%,
		transparent
	);
	color: ${({theme}) => theme.colors.accent};
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.66rem;
	font-weight: 600;
	letter-spacing: 0.14em;
	text-transform: uppercase;
`;

const variantStyles = {
	/** Quiet hairline — a neutral status or tag. */
	default: css`
		border-color: ${({theme}) => theme.colors.border};
		background-color: transparent;
		color: ${({theme}) => theme.colors.textMuted};
	`,
	/**
	 * Status pill — a raised surface with a strong hairline and the salmon label.
	 * Sits over artwork (the archive card's category badge), so it carries its
	 * own surface rather than inheriting whatever it is placed on.
	 */
	status: css`
		border-color: ${({theme}) => theme.colors.borderStrong};
		background-color: ${({theme}) => theme.colors.surfaceHigh};
		color: ${({theme}) => theme.colors.accent};
		font-family: ${({theme}) => theme.fonts.label};
		font-size: 0.66rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	`,
	/** Salmon tag — the price on a piece. */
	price: css`
		border-color: color-mix(
			in srgb,
			${({theme}) => theme.colors.accent} 35%,
			transparent
		);
		background-color: color-mix(
			in srgb,
			${({theme}) => theme.colors.accent} 8%,
			transparent
		);
		color: ${({theme}) => theme.colors.accent};
	`,
	/** Oxblood stamp — uppercase, tracked, the "Sold" mark. */
	sold: css`
		border-color: color-mix(
			in srgb,
			${({theme}) => theme.colors.accent} 60%,
			transparent
		);
		background-color: color-mix(
			in srgb,
			${({theme}) => theme.colors.primary} 88%,
			transparent
		);
		color: ${({theme}) => theme.colors.accentBright};
		font-size: 0.66rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	`,
	/** Accented stamp — a piece that is available for purchase. */
	available: accentStamp,
	/** Accented stamp — a piece that has placed in a competition. */
	medalists: accentStamp,
	/** Neutral stamp — a sold piece, set apart without shouting. */
	muted: css`
		border-color: ${({theme}) => theme.colors.border};
		background-color: color-mix(
			in srgb,
			${({theme}) => theme.colors.background} 88%,
			transparent
		);
		color: ${({theme}) => theme.colors.textMuted};
		font-family: ${({theme}) => theme.fonts.label};
		font-size: 0.66rem;
		font-weight: 500;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	`,
};

/* ─── Styled elements ───────────────────────────────────────────────────── */

/**
 * Pill label. `display: inline-flex` and `width: fit-content` keep it tight
 * around its text, so it sits neatly on an overlay or in a meta row without
 * stretching to fill the space.
 */
export const StyledBadge = styled.span<StyledBadgeProps>`
	display: inline-flex;
	align-items: center;
	width: fit-content;
	padding: 0.15rem 0.7rem;
	border: 1px solid;
	border-radius: ${({theme}) => theme.radii.pill};
	font-family: ${({theme}) => theme.fonts.headline};
	font-size: 0.75rem;
	letter-spacing: 0.1em;
	line-height: 1.6;
	white-space: nowrap;

	${({$variant}) => variantStyles[$variant]}

	/* A price on a sold piece — struck through and dimmed. Overrides the
	   variant so the struck treatment reads the same on either accent. */
	${({theme, $struck}) =>
		$struck &&
		css`
			border-color: color-mix(
				in srgb,
				${theme.colors.accent} 15%,
				transparent
			);
			background-color: transparent;
			color: color-mix(in srgb, ${theme.colors.accent} 40%, transparent);
			text-decoration: line-through;
		`}
`;
