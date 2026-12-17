'use client';

import {useEffect} from 'react';
import type {ReactNode} from 'react';
import {
	StyledModalClose,
	StyledModalOverlay,
	StyledModalPanel,
	StyledModalRoot,
} from './Modal.styles';

export interface ModalProps {
	/** Whether the dialog is mounted. `false` renders nothing at all. */
	isOpen: boolean;
	/** Fired by the scrim, the close button and `Escape`. */
	onClose: () => void;
	/** Accessible name for the dialog; exposed as the panel's `aria-label`. */
	'aria-label'?: string;
	/** Hide the built-in ✕ when the body carries its own dismiss affordance. */
	hideCloseButton?: boolean;
	/** Forwarded to the panel so a page can size or nudge it. */
	className?: string;
	/**
	 * Content rendered in the centred column *beneath* the panel — a gallery
	 * caption, price or set navigation. Stays outside the panel's chrome.
	 */
	footer?: ReactNode;
	/** Dialog body — sits on the bordered panel. */
	children?: ReactNode;
}

/**
 * Iron & Ichor dialog shell.
 *
 * Owns the chrome around a dialog and nothing about its contents: a blurred
 * scrim, a centred panel with the cards' gold treatment, and a close button.
 * The gallery lightbox, a confirm and a form can all sit inside the same
 * primitive by composing what they need in `children`.
 *
 * Avoid shipping a second source of truth for dismissal: while open the shell
 * locks page scroll and closes on the scrim, the ✕ and `Escape`. It is shown
 * only when `isOpen`; the fade + scale entrance replays on every mount.
 *
 * `children` sit on the bordered panel; `footer` renders beneath it, still
 * centred — the gallery uses it for the caption and set navigation.
 */
export function Modal({
	isOpen,
	onClose,
	'aria-label': ariaLabel = 'Dialog',
	hideCloseButton = false,
	className,
	footer,
	children,
}: ModalProps) {
	// Escape closes. The page keeps its own shortcuts (arrow keys, etc.).
	useEffect(() => {
		if (!isOpen) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose();
		};
		document.addEventListener('keydown', onKey);
		return () => document.removeEventListener('keydown', onKey);
	}, [isOpen, onClose]);

	// Lock the page behind the scrim. Freeze both <html> and <body>: globals.css
	// sets `overflow-x: clip` on <html>, which stops <body>'s overflow from
	// propagating to the viewport, so body alone would leave the page scrollable.
	// Whatever was there is restored on close.
	useEffect(() => {
		if (!isOpen) return;
		const html = document.documentElement;
		const previousHtml = html.style.overflow;
		const previousBody = document.body.style.overflow;
		html.style.overflow = 'hidden';
		document.body.style.overflow = 'hidden';
		return () => {
			html.style.overflow = previousHtml;
			document.body.style.overflow = previousBody;
		};
	}, [isOpen]);

	if (!isOpen) return null;

	return (
		<>
			<StyledModalOverlay onClick={onClose} />
			<StyledModalRoot
				role='dialog'
				aria-modal='true'
				aria-label={ariaLabel}
				// Clicks inside the dialog must not reach the scrim's close handler.
				onClick={e => e.stopPropagation()}
			>
				<StyledModalPanel className={className}>
					{hideCloseButton ? null : (
						<StyledModalClose type='button' onClick={onClose} aria-label='Close'>
							✕
						</StyledModalClose>
					)}
					{children}
				</StyledModalPanel>
				{footer}
			</StyledModalRoot>
		</>
	);
}
