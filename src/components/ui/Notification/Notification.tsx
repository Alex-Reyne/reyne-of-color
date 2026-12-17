'use client';

import type {HTMLAttributes, ReactNode} from 'react';
import {StyledNotification, StyledNotificationLabel} from './Notification.styles';
import type {NotificationAccent} from './Notification.styles';

export type {NotificationAccent} from './Notification.styles';

/** Attributes forwarded to the note's root `<p>`. */
export type NotificationRootAttributes = Pick<
	HTMLAttributes<HTMLParagraphElement>,
	'className' | 'id' | 'style' | 'aria-label' | 'role'
>;

export interface NotificationProps extends NotificationRootAttributes {
	/**
	 * Uppercase, letter-spaced lead-in — `'Please note'`. Omit it and the copy
	 * carries the message on its own.
	 */
	label?: ReactNode;
	/** Rail colour — oxblood (default) or the salmon highlight. */
	accent?: NotificationAccent;
	/** The note. Inline copy, so a link or `<strong>` is fine. */
	children?: ReactNode;
}

/**
 * Iron & Ichor note.
 *
 * A small aside for the riders that belong beside a section but are not cards:
 * scope limits, caveats, waiting-list notices. The landing page runs one under
 * the commissions row to say the briefs taken on are one-off pieces and small
 * sets, never whole armies.
 *
 * The component owns its whole look — rail, surface, type. The page owns the box
 * it sits in: the landing page adds a `max-width` for a readable line length and
 * the `margin-top` that seats it under the card row.
 *
 * Pass `role='note'` for a parenthetic aside, or `role='status'` when the note
 * appears in response to something the visitor just did.
 */
export function Notification({
	label,
	accent = 'primary',
	children,
	...rest
}: NotificationProps) {
	return (
		<StyledNotification $accent={accent} {...rest}>
			{/* `{' '}` keeps a real space between the label and the copy: JSX trims
			    the line break, which would otherwise run the two together for screen
			    readers and for copy-paste. */}
			{label ? (
				<>
					<StyledNotificationLabel>{label}</StyledNotificationLabel>{' '}
				</>
			) : null}
			{children}
		</StyledNotification>
	);
}
