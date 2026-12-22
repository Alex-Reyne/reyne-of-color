'use client';

import {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {lockPageScroll, unlockPageScroll} from '../Modal/scrollLock';
import {
	StyledCaseModalBackdrop,
	StyledCaseModalBody,
	StyledCaseModalClose,
	StyledCaseModalColumn,
	StyledCaseModalFrame,
	StyledCaseModalGallery,
	StyledCaseModalGrid,
	StyledCaseModalHeader,
	StyledCaseModalImage,
	StyledCaseModalIndex,
	StyledCaseModalMeta,
	StyledCaseModalNote,
	StyledCaseModalNoteDot,
	StyledCaseModalNoteList,
	StyledCaseModalNotes,
	StyledCaseModalNotesLabel,
	StyledCaseModalPanel,
	StyledCaseModalQuote,
	StyledCaseModalTag,
	StyledCaseModalText,
	StyledCaseModalTitle,
} from './CaseStudyModal.styles';

/** One photo in a case study — the resolved URL and its alt text. */
export interface CaseStudyImage {
	src: string;
	alt: string;
}

/** Everything the dialog renders for a single piece. */
export interface CaseStudy {
	/** Display numeral, e.g. `01`. */
	index: string;
	/** Category line beside the numeral, e.g. `SPOOKY SPECTACULAR · 2025`. */
	tag: string;
	title: string;
	description: string;
	quote: string;
	/** Build notes, one per bullet. */
	notes: string[];
	/** Main photo first, then any detail crops. */
	images: CaseStudyImage[];
}

export interface CaseStudyModalProps {
	/** Whether the dialog is mounted. `false` renders nothing at all. */
	isOpen: boolean;
	/** Fired by the scrim, the close control and `Escape`. */
	onClose: () => void;
	/** The piece to show. `null` renders an empty shell. */
	study?: CaseStudy | null;
	/** `id` for the dialog's title, so a caller can point `aria-labelledby` at it. */
	titleId?: string;
}

/**
 * Build-notes dialog.
 *
 * A large, fixed-height panel for reading one piece's case study: a pinned
 * header (numeral + category + close), a sticky text column (title, copy, the
 * pull quote and the build notes) and a scrolling stack of photos. It owns the
 * scrim, the scroll lock, Escape / scrim dismissal and the focus hand-off —
 * focus moves to Close on open and returns to whatever opened it on close.
 *
 * Rendered through a portal so it escapes the section's stacking context and
 * paints above the sticky header, and only once mounted so the portal target
 * exists on the client.
 */
export function CaseStudyModal({
	isOpen,
	onClose,
	study,
	titleId,
}: CaseStudyModalProps) {
	// Portals need a live DOM node; the dialog waits for the client mount.
	const [mounted, setMounted] = useState(false);
	const closeRef = useRef<HTMLButtonElement>(null);
	const bodyRef = useRef<HTMLDivElement>(null);
	const returnFocusRef = useRef<HTMLElement | null>(null);

	useEffect(() => setMounted(true), []);

	// Escape closes; the page keeps any of its own shortcuts.
	useEffect(() => {
		if (!isOpen) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose();
		};
		document.addEventListener('keydown', onKey);
		return () => document.removeEventListener('keydown', onKey);
	}, [isOpen, onClose]);

	// Hold the shared page-scroll lock while open (ref-counted across dialogs).
	useEffect(() => {
		if (!isOpen) return;
		lockPageScroll();
		return unlockPageScroll;
	}, [isOpen]);

	// Move focus into the dialog on open, and hand it back to the trigger on
	// close — otherwise focus is lost once the scrim unmounts.
	useEffect(() => {
		if (!isOpen) return;
		returnFocusRef.current = document.activeElement as HTMLElement | null;
		const timer = window.setTimeout(() => closeRef.current?.focus(), 0);
		return () => {
			window.clearTimeout(timer);
			returnFocusRef.current?.focus?.();
		};
	}, [isOpen]);

	// Each piece starts at the top of the photo stack.
	useEffect(() => {
		if (isOpen && bodyRef.current) bodyRef.current.scrollTop = 0;
	}, [isOpen, study]);

	if (!isOpen || !mounted) return null;

	const labelId = titleId ?? 'case-study-title';

	return createPortal(
		<StyledCaseModalBackdrop onClick={onClose}>
			<StyledCaseModalPanel
				role='dialog'
				aria-modal='true'
				aria-labelledby={labelId}
				// Clicks inside the dialog must not reach the scrim's close handler.
				onClick={e => e.stopPropagation()}
			>
				<StyledCaseModalHeader>
					<StyledCaseModalMeta>
						<StyledCaseModalIndex>{study?.index ?? ''}</StyledCaseModalIndex>
						<StyledCaseModalTag>{study?.tag ?? ''}</StyledCaseModalTag>
					</StyledCaseModalMeta>
					<StyledCaseModalClose
						ref={closeRef}
						type='button'
						onClick={onClose}
					>
						<span>Close</span>
						<span aria-hidden='true'>✕</span>
					</StyledCaseModalClose>
				</StyledCaseModalHeader>

				<StyledCaseModalBody ref={bodyRef}>
					<StyledCaseModalGrid>
						<StyledCaseModalColumn>
							<StyledCaseModalTitle id={labelId}>
								{study?.title ?? ''}
							</StyledCaseModalTitle>
							{study?.description ? (
								<StyledCaseModalText>{study.description}</StyledCaseModalText>
							) : null}
							{study?.quote ? (
								<StyledCaseModalQuote>{study.quote}</StyledCaseModalQuote>
							) : null}
							{study?.notes?.length ? (
								<StyledCaseModalNotes>
									<StyledCaseModalNotesLabel>
										Build Notes
									</StyledCaseModalNotesLabel>
									<StyledCaseModalNoteList>
										{study.notes.map(note => (
											<StyledCaseModalNote key={note}>
												<StyledCaseModalNoteDot aria-hidden='true' />
												<span>{note}</span>
											</StyledCaseModalNote>
										))}
									</StyledCaseModalNoteList>
								</StyledCaseModalNotes>
							) : null}
						</StyledCaseModalColumn>

						<StyledCaseModalGallery>
							{(study?.images ?? []).map((photo, index) => (
								<StyledCaseModalFrame key={`${photo.src}-${index}`}>
									<StyledCaseModalImage
										src={photo.src}
										alt={photo.alt}
										width={0}
										height={0}
										sizes='(max-width: 1023px) 90vw, 55vw'
										priority={index === 0}
									/>
								</StyledCaseModalFrame>
							))}
						</StyledCaseModalGallery>
					</StyledCaseModalGrid>
				</StyledCaseModalBody>
			</StyledCaseModalPanel>
		</StyledCaseModalBackdrop>,
		document.body,
	);
}
