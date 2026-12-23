'use client';

import {useCallback, useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {CONTACT_EMAIL} from '@/lib/site';
import {Badge} from '../Badge';
import {Clipboard} from '../Clipboard';
import {ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Mail, ZoomIn} from '../icons';
import {lockPageScroll, unlockPageScroll} from '../Modal/scrollLock';
import {
	StyledLightboxBackdrop,
	StyledLightboxClose,
	StyledLightboxCounter,
	StyledLightboxCtaButton,
	StyledLightboxCtaLink,
	StyledLightboxDot,
	StyledLightboxDots,
	StyledLightboxFooter,
	StyledLightboxFrame,
	StyledLightboxHeader,
	StyledLightboxImage,
	StyledLightboxIndex,
	StyledLightboxMeta,
	StyledLightboxNavBtn,
	StyledLightboxPanel,
	StyledLightboxSetBtn,
	StyledLightboxSetBtnGroup,
	StyledLightboxSetNav,
	StyledLightboxStage,
	StyledLightboxTag,
	StyledLightboxTitle,
	StyledLightboxTitleGroup,
	StyledLightboxZoomHint,
} from './GalleryLightbox.styles';

/** Zoom factor applied to the framed photo while inspecting it. */
const ZOOM_SCALE = 2;

/** Pointer travel (px) past which a press counts as a pan, not a click. */
const DRAG_SLOP = 4;

/** One photo in the open set — the resolved URL and its alt text. */
export interface GalleryLightboxImage {
	src: string;
	alt: string;
}

export interface GalleryLightboxProps {
	/** Whether the dialog is mounted. `false` renders nothing at all. */
	isOpen: boolean;
	/** Fired by the scrim, the Close control and `Escape`. */
	onClose: () => void;
	/** The open set's photos, in the order the viewer steps through them. */
	images: GalleryLightboxImage[];
	/** Zero-based index of the photo currently shown. */
	imageIndex: number;
	/** Step to the previous photo in the set (wraps). */
	onPrevImage: () => void;
	/** Step to the next photo in the set (wraps). */
	onNextImage: () => void;
	/** Zero-padded set numeral, e.g. `01`. */
	index: string;
	/** Category line beside the numeral, e.g. `CONTEST ENTRY`. */
	tag: string;
	/** The piece's name. */
	title: string;
	/** Formatted price, e.g. `$180`. Omit to hide the price badge. */
	price?: string;
	/** Mark the price as sold — adds the Sold stamp and strikes the price. */
	sold?: boolean;
	/**
	 * Destination for the footer inquiry CTA. The label and skin follow the
	 * piece's availability; only the target changes. Defaults to `/commissions`.
	 */
	inquiryHref?: string;
	/** One-based position of the set in the list, for the counter. */
	setPosition: number;
	/** Total sets in the list, for the counter. */
	setCount: number;
	/** Step to the previous set (wraps). Omit to hide set navigation. */
	onPrevSet?: () => void;
	/** Step to the next set (wraps). Omit to hide set navigation. */
	onNextSet?: () => void;
}

/**
 * Iron & Ichor gallery viewer.
 *
 * The lightbox a visitor reads a piece in: a fixed-height framed column with a
 * pinned header (set numeral + category tag + Close), an image stage flanked by
 * prev / next chevrons with overlaid step dots, and a pinned footer carrying the
 * title, its price badge and set-to-set navigation.
 *
 * It owns the scrim, the scroll lock, `Escape` / scrim dismissal and the focus
 * hand-off — focus moves to Close on open and returns to whatever opened it on
 * close. Rendered through a portal so it escapes the section's stacking context,
 * and only once mounted so the portal target exists on the client.
 *
 * The photo zooms in place: click it to zoom toward the clicked spot, drag to
 * pan, and click again (or `Escape`) to fit it back. The zoom stays clipped to
 * the frame, so it is unaffected by any ancestor stacking context.
 */
export function GalleryLightbox({
	isOpen,
	onClose,
	images,
	imageIndex,
	onPrevImage,
	onNextImage,
	index,
	tag,
	title,
	price,
	sold = false,
	inquiryHref = '/commissions',
	setPosition,
	setCount,
	onPrevSet,
	onNextSet,
}: GalleryLightboxProps) {
	// Portals need a live DOM node; the dialog waits for the client mount.
	const [mounted, setMounted] = useState(false);
	const closeRef = useRef<HTMLButtonElement>(null);
	const returnFocusRef = useRef<HTMLElement | null>(null);
	const [zoomed, setZoomed] = useState(false);
	const [pos, setPos] = useState({x: 0, y: 0});
	const [dragging, setDragging] = useState(false);
	const imgRef = useRef<HTMLImageElement>(null);
	const dragRef = useRef<{
		startX: number;
		startY: number;
		startPosX: number;
		startPosY: number;
	} | null>(null);
	// Set once a pan is detected; checked on click to tell a pan from a tap.
	const hasDragged = useRef(false);

	/**
	 * Clamp a pan so the artwork's edges never leave the frame. Uses the image's
	 * *contained* size (its natural ratio fitted into the box), so no letterbox
	 * bars are ever dragged into view; an axis still fitting at full zoom locks.
	 */
	const clampZoom = useCallback((next: {x: number; y: number}) => {
		const img = imgRef.current;
		if (!img) return next;
		const boxW = img.offsetWidth;
		const boxH = img.offsetHeight;
		const nw = img.naturalWidth;
		const nh = img.naturalHeight;
		const fit = nw && nh ? Math.min(boxW / nw, boxH / nh) : 1;
		const artW = (nw || boxW) * fit;
		const artH = (nh || boxH) * fit;
		const maxX = Math.max(0, (artW * ZOOM_SCALE - boxW) / 2);
		const maxY = Math.max(0, (artH * ZOOM_SCALE - boxH) / 2);
		return {
			x: Math.min(maxX, Math.max(-maxX, next.x)),
			y: Math.min(maxY, Math.max(-maxY, next.y)),
		};
	}, []);

	// A new photo (or set) starts fitted and un-zoomed.
	const currentSrc = images[imageIndex]?.src;
	useEffect(() => {
		setZoomed(false);
		setPos({x: 0, y: 0});
		setDragging(false);
		dragRef.current = null;
		hasDragged.current = false;
	}, [currentSrc]);

	useEffect(() => setMounted(true), []);

	// Escape steps back one layer — unzoom if zoomed, else close the dialog. The
	// page keeps any of its own shortcuts (arrow keys, etc.).
	useEffect(() => {
		if (!isOpen) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key !== 'Escape') return;
			if (zoomed) {
				setZoomed(false);
				setPos({x: 0, y: 0});
				return;
			}
			onClose();
		};
		document.addEventListener('keydown', onKey);
		return () => document.removeEventListener('keydown', onKey);
	}, [isOpen, zoomed, onClose]);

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

	// Click toggles zoom: fit → zoom toward the clicked point, zoomed → fit back.
	const handleFrameClick = useCallback(
		(e: React.MouseEvent<HTMLDivElement>) => {
			// Swallow the click a just-finished pan produces.
			if (hasDragged.current) {
				hasDragged.current = false;
				return;
			}
			if (zoomed) {
				setZoomed(false);
				setPos({x: 0, y: 0});
				return;
			}
			const img = imgRef.current;
			if (!img) {
				setZoomed(true);
				return;
			}
			const rect = img.getBoundingClientRect();
			const cx = rect.left + rect.width / 2;
			const cy = rect.top + rect.height / 2;
			setPos(
				clampZoom({
					x: -(ZOOM_SCALE - 1) * (e.clientX - cx),
					y: -(ZOOM_SCALE - 1) * (e.clientY - cy),
				}),
			);
			setZoomed(true);
		},
		[zoomed, clampZoom],
	);

	const handlePointerDown = useCallback(
		(e: React.PointerEvent<HTMLDivElement>) => {
			if (!zoomed) return;
			hasDragged.current = false;
			dragRef.current = {
				startX: e.clientX,
				startY: e.clientY,
				startPosX: pos.x,
				startPosY: pos.y,
			};
			e.currentTarget.setPointerCapture(e.pointerId);
		},
		[zoomed, pos],
	);

	const handlePointerMove = useCallback(
		(e: React.PointerEvent<HTMLDivElement>) => {
			const drag = dragRef.current;
			if (!drag) return;
			const dx = e.clientX - drag.startX;
			const dy = e.clientY - drag.startY;
			if (Math.abs(dx) > DRAG_SLOP || Math.abs(dy) > DRAG_SLOP) {
				hasDragged.current = true;
				setDragging(true);
			}
			setPos(clampZoom({x: drag.startPosX + dx, y: drag.startPosY + dy}));
		},
		[clampZoom],
	);

	const handlePointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
		dragRef.current = null;
		setDragging(false);
		if (e.currentTarget.hasPointerCapture(e.pointerId)) {
			e.currentTarget.releasePointerCapture(e.pointerId);
		}
	}, []);

	if (!isOpen || !mounted) return null;

	const current = images[imageIndex];
	const hasMultiple = images.length > 1;
	const hasSetNav = setCount > 1 && !!onPrevSet && !!onNextSet;
	// A piece with a live price is buyable; anything else reads as showcase.
	const available = Boolean(price) && !sold;
	const titleId = 'gallery-lightbox-title';

	return createPortal(
		<StyledLightboxBackdrop onClick={onClose}>
			<StyledLightboxPanel
				role='dialog'
				aria-modal='true'
				aria-labelledby={titleId}
				// Clicks inside the dialog must not reach the scrim's close handler.
				onClick={e => e.stopPropagation()}
			>
				<StyledLightboxHeader>
					<StyledLightboxMeta>
						<StyledLightboxIndex>{index}</StyledLightboxIndex>
						<StyledLightboxTag>{tag}</StyledLightboxTag>
					</StyledLightboxMeta>
					<StyledLightboxClose ref={closeRef} type='button' onClick={onClose}>
						<span>Close</span>
						<span aria-hidden='true'>✕</span>
					</StyledLightboxClose>
				</StyledLightboxHeader>

				<StyledLightboxStage>
					{hasMultiple ? (
						<StyledLightboxNavBtn
							type='button'
							onClick={onPrevImage}
							aria-label='Previous photo'
						>
							<ChevronLeft size='1.15rem' />
						</StyledLightboxNavBtn>
					) : null}

					<StyledLightboxFrame
						$zoomed={zoomed}
						style={{cursor: dragging ? 'grabbing' : zoomed ? 'grab' : 'zoom-in'}}
						onClick={handleFrameClick}
						onPointerDown={handlePointerDown}
						onPointerMove={handlePointerMove}
						onPointerUp={handlePointerUp}
						onPointerCancel={handlePointerUp}
					>
						<StyledLightboxImage
							key={current.src}
							ref={imgRef}
							src={current.src}
							alt={current.alt}
							fill
							sizes='(max-width: 768px) 90vw, 80vw'
							priority
							$dragging={dragging}
							style={{
								transform: `translate(${pos.x}px, ${pos.y}px) scale(${zoomed ? ZOOM_SCALE : 1})`,
							}}
							draggable={false}
						/>
						{hasMultiple && !zoomed ? (
							<StyledLightboxDots aria-hidden='true'>
								{images.map((photo, i) => (
									<StyledLightboxDot
										key={`${photo.src}-${i}`}
										$active={i === imageIndex}
									/>
								))}
							</StyledLightboxDots>
						) : null}
						<StyledLightboxZoomHint aria-hidden='true'>
							<ZoomIn size='0.85rem' />
							<span>{zoomed ? 'Drag · Click to reset' : 'Click to zoom'}</span>
						</StyledLightboxZoomHint>
					</StyledLightboxFrame>

					{hasMultiple ? (
						<StyledLightboxNavBtn
							type='button'
							onClick={onNextImage}
							aria-label='Next photo'
						>
							<ChevronRight size='1.15rem' />
						</StyledLightboxNavBtn>
					) : null}
				</StyledLightboxStage>

				<StyledLightboxFooter>
					<StyledLightboxTitleGroup>
						<StyledLightboxTitle id={titleId}>{title}</StyledLightboxTitle>
						{sold ? <Badge variant='sold'>Sold</Badge> : null}
						{price ? (
							<Badge variant='status' struck={sold}>
								{price}
							</Badge>
						) : null}
						{available ? (
							<Clipboard text={CONTACT_EMAIL}>
								<StyledLightboxCtaButton type='button' $available>
									<Mail size='0.85rem' />
									Inquire to Buy
								</StyledLightboxCtaButton>
							</Clipboard>
						) : (
							<StyledLightboxCtaLink href={inquiryHref} $available={false}>
								Request Similar
								<span aria-hidden='true'>→</span>
							</StyledLightboxCtaLink>
						)}
					</StyledLightboxTitleGroup>

					{hasSetNav ? (
						<StyledLightboxSetNav>
							<StyledLightboxCounter>
								Set {setPosition} / {setCount}
							</StyledLightboxCounter>
							<StyledLightboxSetBtnGroup>
								<StyledLightboxSetBtn
									type='button'
									onClick={onPrevSet}
									aria-label='Previous set'
								>
									<ArrowLeft size='0.9rem' />
									<span>Prev</span>
								</StyledLightboxSetBtn>
								<StyledLightboxSetBtn
									type='button'
									onClick={onNextSet}
									aria-label='Next set'
								>
									<span>Next</span>
									<ArrowRight size='0.9rem' />
								</StyledLightboxSetBtn>
							</StyledLightboxSetBtnGroup>
						</StyledLightboxSetNav>
					) : null}
				</StyledLightboxFooter>
			</StyledLightboxPanel>
		</StyledLightboxBackdrop>,
		document.body,
	);
}
