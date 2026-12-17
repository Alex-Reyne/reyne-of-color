'use client';

import styled from 'styled-components';
import type {AppTheme} from '../../theme';

/* ─── Types ─────────────────────────────────────────────────────────────── */

/** Rail colour — oxblood (default) or the salmon highlight. */
export type NotificationAccent = 'primary' | 'accent';

/** Transient props ($-prefixed) are consumed here and never hit the DOM. */
export interface StyledNotificationProps {
	$accent: NotificationAccent;
}

/* ─── Helpers ───────────────────────────────────────────────────────────── */

/**
 * The rail carries the accent, exactly as the cards' rail / rule does. The
 * lead-in label stays salmon either way, so a highlighted note still reads as a
 * note rather than a warning.
 */
const railColor = ({
	theme,
	$accent,
}: {
	theme: AppTheme;
	$accent: NotificationAccent;
}) => ($accent === 'accent' ? theme.colors.accent : theme.colors.primary);

/* ─── Styled elements ───────────────────────────────────────────────────── */

/**
 * The note itself: oxblood rail, surface panel, muted copy. No width and no
 * vertical margin — the page that places it owns both (see Notification.tsx).
 */
export const StyledNotification = styled.p<StyledNotificationProps>`
	padding: 0.9rem 1.25rem;
	border-left: 3px solid ${railColor};
	background-color: ${({theme}) => theme.colors.surface};
	color: ${({theme}) => theme.colors.textMuted};
	font-family: ${({theme}) => theme.fonts.body};
	font-size: 0.82rem;
	line-height: 1.75;

	/* Tighter box on narrow screens; the page keeps the vertical rhythm. */
	@media (max-width: 700px) {
		padding: 0.85rem 1rem;
	}
`;

/** Uppercase, letter-spaced lead-in — the same micro-label as the eyebrows. */
export const StyledNotificationLabel = styled.span`
	margin-right: 0.55rem;
	color: ${({theme}) => theme.colors.accent};
	font-family: ${({theme}) => theme.fonts.headline};
	font-size: 0.72rem;
	font-weight: 500;
	letter-spacing: 0.22em;
	text-transform: uppercase;
	white-space: nowrap;
`;
