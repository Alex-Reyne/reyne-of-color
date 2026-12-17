'use client';

import Link from 'next/link';
import styled, {css} from 'styled-components';

/* ─── Types ─────────────────────────────────────────────────────────────── */

export type ButtonVariant = 'primary' | 'secondary';
export type ButtonSize = 'sm' | 'md' | 'lg';

/** Transient props ($-prefixed) are consumed here and never hit the DOM. */
export interface StyledButtonProps {
	$variant: ButtonVariant;
	$size: ButtonSize;
}

/* ─── Designs ───────────────────────────────────────────────────────────── */

const variantStyles = {
	/** Oxblood fill with the salmon label — the main commission CTA. */
	primary: css`
		background-color: ${({theme}) => theme.colors.primary};
		border-color: ${({theme}) => theme.colors.primary};
		color: ${({theme}) => theme.colors.accent};

		&:hover:not(:disabled) {
			background-color: ${({theme}) => theme.colors.primaryBright};
			border-color: ${({theme}) => theme.colors.primaryBright};
			color: ${({theme}) => theme.colors.accentBright};
		}
	`,
	/** Outlined hairline — the quieter action that sits beside a primary. */
	secondary: css`
		background-color: transparent;
		border-color: ${({theme}) => theme.colors.borderStrong};
		color: ${({theme}) => theme.colors.text};

		&:hover:not(:disabled) {
			background-color: transparent;
			border-color: ${({theme}) => theme.colors.accent};
			color: ${({theme}) => theme.colors.accent};
		}
	`,
};

/** Sizes step the box up: header CTA → default → hero CTA. */
const sizeStyles = {
	sm: css`
		padding: 0.7rem 1.4rem;
		font-size: 0.78rem;
		letter-spacing: 0.22em;
	`,
	md: css`
		padding: 0.95rem 2rem;
		font-size: 0.84rem;
		letter-spacing: 0.22em;

		/* Trim the box + tracking on phones so long labels still fit. */
		@media (max-width: 420px) {
			padding: 0.85rem 1.5rem;
			letter-spacing: 0.16em;
		}
	`,
	lg: css`
		padding: 1.05rem 2.4rem;
		font-size: 0.88rem;
		letter-spacing: 0.24em;

		@media (max-width: 420px) {
			padding: 0.95rem 1.6rem;
			font-size: 0.82rem;
			letter-spacing: 0.16em;
		}
	`,
};

/* ─── Shared styles ─────────────────────────────────────────────────────── */

/** Shared so <Button> and <ButtonLink> stay visually identical. */
export const buttonStyles = css<StyledButtonProps>`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 0.5rem;
	/* Never squashed by a flex row, never wrapped — CTAs are one line. */
	min-width: max-content;
	white-space: nowrap;
	cursor: pointer;
	border: 1px solid transparent;
	border-radius: ${({theme}) => theme.radii.sm};
	text-decoration: none;
	/* The mockups set every CTA in letter-spaced serif caps. */
	font-family: ${({theme}) => theme.fonts.headline};
	font-weight: 400;
	line-height: 1;
	text-transform: uppercase;
	transition:
		background-color 0.2s ease,
		border-color 0.2s ease,
		color 0.2s ease;

	${({$variant}) => variantStyles[$variant]}
	${({$size}) => sizeStyles[$size]}

	&:focus-visible {
		outline: 2px solid ${({theme}) => theme.colors.accent};
		outline-offset: 2px;
	}

	&:disabled {
		cursor: not-allowed;
		opacity: 0.45;
	}
`;

/* ─── Styled elements ───────────────────────────────────────────────────── */

export const StyledButton = styled.button<StyledButtonProps>`
	${buttonStyles}
`;

export const StyledButtonLink = styled(Link)<StyledButtonProps>`
	${buttonStyles}
`;
