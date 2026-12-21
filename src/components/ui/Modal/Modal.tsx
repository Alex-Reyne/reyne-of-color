'use client';

import {useEffect} from 'react';
import type {ReactNode} from 'react';
import {ThumbnailStrip} from '../ThumbnailStrip';
import {
	StyledModalClose,
	StyledModalOverlay,
	StyledModalPanel,
	StyledModalRoot,
} from './Modal.styles';
import {lockPageScroll, unlockPageScroll} from './scrollLock';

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
	/**
	 * Optional filmstrip of the set's photos, rendered in the centred column
	 * beneath the panel and `footer`. Each frame is a control that reports the
	 * index it stands for, so a visitor can jump straight to any photo — the
	 * same affordance the gallery gives. Omit it for single-image sets.
	 */
	thumbnails?: ModalThumbnails;
	/** Dialog body — sits on the bordered panel. */
	children?: ReactNode;
}

/**
 * Data for the built-in thumbnail filmstrip. Kept as a named type so the shape
 * is obvious wherever a page assembles it.
 */
export interface ModalThumbnails {
	/** Image paths for the set, in the order the viewer steps through them. */
	images: string[];
	/** Zero-based index of the photo currently shown on the panel. */
	activeIndex: number;
	/** Fired with a clicked thumbnail's index — the page swaps its photo. */
	onSelect: (index: number) => void;
	/** Accessible name for the strip; falls back to the strip's own label. */
	label?: string;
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
 * centred — the gallery uses it for the caption and set navigation. Pass
 * `thumbnails` and the shell also renders the set's filmstrip beneath the
 * footer, so every photo is one click away.
 */
export function Modal({
	isOpen,
	onClose,
	'aria-label': ariaLabel = 'Dialog',
	hideCloseButton = false,
	className,
	footer,
	thumbnails,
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

	// Hold the shared page-scroll lock for as long as this dialog is open. The
	// ref-count in `scrollLock` releases the page once the last dialog closes,
	// so navigation can never strand it locked.
	useEffect(() => {
		if (!isOpen) return;
		lockPageScroll();
		return unlockPageScroll;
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
				{thumbnails ? <ThumbnailStrip {...thumbnails} /> : null}
			</StyledModalRoot>
		</>
	);
}
