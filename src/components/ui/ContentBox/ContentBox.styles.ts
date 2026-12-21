'use client';

import styled from 'styled-components';
import type {AppTheme} from '../../theme';

/* ─── Types ─────────────────────────────────────────────────────────────── */

/** Halo colour — oxblood (default) or the salmon highlight. */
export type ContentBoxAccent = 'primary' | 'accent';

/** Transient props ($-prefixed) are consumed here and never hit the DOM. */
export interface StyledContentBoxProps {
	$accent: ContentBoxAccent;
}

/* ─── Helpers ───────────────────────────────────────────────────────────── */

/**
 * The halo carries the accent: oxblood to echo the rails used across the site,
 * salmon when the box should read as the highlight in a group. `color-mix`
 * derives the alpha from the token itself rather than a second hard-coded hex.
 */
const haloColor = ({
	theme,
	$accent,
}: {
	theme: AppTheme;
	$accent: ContentBoxAccent;
}) => ($accent === 'accent' ? theme.colors.accent : theme.colors.primary);

/* ─── Styled elements ───────────────────────────────────────────────────── */

/**
 * The surface itself: a dark panel with a warm halo bleeding down from the top
 * edge, a soft accent-tinted hairline and rounded corners. No width and no
 * vertical margin — the page that places it owns both (see ContentBox.tsx).
 */
export const StyledContentBox = styled.div<StyledContentBoxProps>`
	padding: 3.25rem 2rem;
	border: 1px solid color-mix(in srgb, ${({theme}) => theme.colors.accent} 20%, transparent);
	border-radius: ${({theme}) => theme.radii.md};
	background:
		radial-gradient(
			ellipse at 50% 0%,
			color-mix(in srgb, ${haloColor} 28%, transparent) 0%,
			transparent 70%
		),
		color-mix(in srgb, ${({theme}) => theme.colors.surface} 70%, transparent);

	/* Tighten the box on phones; the page keeps the vertical rhythm. */
	@media (max-width: 700px) {
		padding: 2.5rem 1.5rem;
	}

	@media (max-width: 420px) {
		padding: 2rem 1.25rem;
	}
`;
