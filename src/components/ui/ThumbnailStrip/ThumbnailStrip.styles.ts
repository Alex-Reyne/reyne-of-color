'use client';

import Image from 'next/image';
import styled, {css} from 'styled-components';

/* ─── Types ─────────────────────────────────────────────────────────────── */

/** Transient props are consumed here and never hit the DOM. */
export interface StyledThumbnailProps {
	$active: boolean;
}

/* ─── Styled elements ───────────────────────────────────────────────────── */

/**
 * Horizontal filmstrip of thumbnails. Shrink-to-fit and centred, so a short
 * set sits centred under the artwork; a long one caps at `max-width` and
 * scrolls from the start rather than wrapping. The scrollbar is kept slim and
 * themed so the row still reads as one control.
 */
export const StyledThumbnailStrip = styled.div`
	display: flex;
	gap: 0.5rem;
	width: fit-content;
	max-width: min(80vw, 760px);
	margin-inline: auto;
	padding: 0.15rem;
	overflow-x: auto;
	overflow-y: hidden;
	scroll-behavior: smooth;
	scrollbar-width: thin;
	scrollbar-color: color-mix(in srgb, ${({theme}) => theme.colors.accent} 45%, transparent)
		transparent;

	&::-webkit-scrollbar {
		height: 6px;
	}

	&::-webkit-scrollbar-thumb {
		background-color: color-mix(
			in srgb,
			${({theme}) => theme.colors.accent} 45%,
			transparent
		);
		border-radius: ${({theme}) => theme.radii.pill};
	}

	&::-webkit-scrollbar-track {
		background-color: transparent;
	}

	@media (max-width: 700px) {
		gap: 0.4rem;
	}
`;

/**
 * One thumbnail button. Inactive frames stay dimmed; the active one wears the
 * salmon hairline and a soft glow so the current photo is legible at a glance.
 */
export const StyledThumbnail = styled.button<StyledThumbnailProps>`
	position: relative;
	flex: 0 0 auto;
	width: 3.75rem;
	height: 3.75rem;
	padding: 0;
	overflow: hidden;
	border: 1px solid
		color-mix(in srgb, ${({theme}) => theme.colors.accent} 25%, transparent);
	border-radius: ${({theme}) => theme.radii.sm};
	background-color: ${({theme}) => theme.colors.surface};
	cursor: pointer;
	opacity: 0.62;
	transition: ${({theme}) => theme.transitions.base};

	&:hover {
		opacity: 1;
		border-color: color-mix(
			in srgb,
			${({theme}) => theme.colors.accent} 65%,
			transparent
		);
		transform: translateY(-2px);
	}

	&:focus-visible {
		outline: 2px solid ${({theme}) => theme.colors.accent};
		outline-offset: 2px;
	}

	/* Current photo — full opacity, accent edge and a soft glow. */
	${({theme, $active}) =>
		$active &&
		css`
			opacity: 1;
			border-color: ${theme.colors.accent};
			box-shadow:
				0 0 0 1px ${theme.colors.accent},
				${theme.shadows.md};

			&:hover {
				transform: none;
			}
		`}

	@media (max-width: 700px) {
		width: 3.25rem;
		height: 3.25rem;
	}
`;

export const StyledThumbnailImage = styled(Image)`
	object-fit: cover;
`;
