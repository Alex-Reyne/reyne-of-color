'use client';

import {useCallback, useEffect, useRef, useState} from 'react';
import {
	StyledImageViewerClose,
	StyledImageViewerImage,
	StyledImageViewerOverlay,
	StyledImageViewerStage,
} from './ImageViewer.styles';

export interface ImageViewerProps {
	/** Whether the overlay is mounted. `false` renders nothing at all. */
	isOpen: boolean;
	/** Source of the image to show. */
	src: string;
	/** Alt text for the image. */
	alt: string;
	/** Fired by the close button and by a plain click on the image. */
	onClose: () => void;
}

/** Where a mouse drag started, so the pan can be applied as a delta. */
interface MouseStart {
	startMouseX: number;
	startMouseY: number;
	startPosX: number;
	startPosY: number;
}

/** Where a touch drag started, so the pan can be applied as a delta. */
interface TouchStart {
	startX: number;
	startY: number;
	startPosX: number;
	startPosY: number;
}

/** Zoom factor applied to the image while panning. */
const ZOOM_SCALE = 2;

/** Pointer travel (px) past which a press counts as a pan, not a click. */
const DRAG_SLOP = 4;

/**
 * Iron & Ichor zoom / pan viewer.
 *
 * Opens a full-screen overlay showing one image at 2×, which can be dragged
 * with a mouse or a finger to inspect any part of it. A plain click — no drag —
 * dismisses it, as does the close button. It owns all of the panning state and
 * gestures; the page only says which image to show and when to close.
 *
 * Render it as a sibling of the lightbox, not a child, so its fixed overlay can
 * sit above the dialog's own scrim.
 */
export function ImageViewer({isOpen, src, alt, onClose}: ImageViewerProps) {
	const [pos, setPos] = useState({x: 0, y: 0});
	const [isDragging, setIsDragging] = useState(false);
	const mouseRef = useRef<MouseStart | null>(null);
	const touchRef = useRef<TouchStart | null>(null);
	// Set once a drag is detected; checked on click to tell a pan from a tap.
	const hasDragged = useRef(false);

	// Each open starts centred and un-dragged.
	useEffect(() => {
		if (!isOpen) return;
		setPos({x: 0, y: 0});
		setIsDragging(false);
		mouseRef.current = null;
		touchRef.current = null;
		hasDragged.current = false;
	}, [isOpen]);

	const handleMouseDown = useCallback(
		(e: React.MouseEvent) => {
			e.preventDefault();
			hasDragged.current = false;
			mouseRef.current = {
				startMouseX: e.clientX,
				startMouseY: e.clientY,
				startPosX: pos.x,
				startPosY: pos.y,
			};
			setIsDragging(true);
		},
		[pos],
	);

	const handleMouseMove = useCallback((e: React.MouseEvent) => {
		if (!mouseRef.current) return;
		const dx = e.clientX - mouseRef.current.startMouseX;
		const dy = e.clientY - mouseRef.current.startMouseY;
		if (Math.abs(dx) > DRAG_SLOP || Math.abs(dy) > DRAG_SLOP) {
			hasDragged.current = true;
		}
		setPos({
			x: mouseRef.current.startPosX + dx,
			y: mouseRef.current.startPosY + dy,
		});
	}, []);

	// mouseup only clears drag state; closing is handled by onClick so the click
	// is fully consumed by the stage and never falls through.
	const handleMouseUp = useCallback(() => {
		mouseRef.current = null;
		setIsDragging(false);
	}, []);

	const handleMouseLeave = useCallback(() => {
		if (mouseRef.current) {
			mouseRef.current = null;
			setIsDragging(false);
		}
	}, []);

	const handleTouchStart = useCallback(
		(e: React.TouchEvent) => {
			const touch = e.touches[0];
			hasDragged.current = false;
			touchRef.current = {
				startX: touch.clientX,
				startY: touch.clientY,
				startPosX: pos.x,
				startPosY: pos.y,
			};
		},
		[pos],
	);

	const handleTouchMove = useCallback((e: React.TouchEvent) => {
		if (!touchRef.current) return;
		const touch = e.touches[0];
		const dx = touch.clientX - touchRef.current.startX;
		const dy = touch.clientY - touchRef.current.startY;
		if (Math.abs(dx) > DRAG_SLOP || Math.abs(dy) > DRAG_SLOP) {
			hasDragged.current = true;
		}
		setPos({
			x: touchRef.current.startPosX + dx,
			y: touchRef.current.startPosY + dy,
		});
	}, []);

	// touchend only clears touch state; the synthesised click that follows is
	// caught by handleClick on the stage.
	const handleTouchEnd = useCallback(() => {
		touchRef.current = null;
	}, []);

	// Handles both mouse and touch-synthesised clicks. A drag resets the flag and
	// does nothing; otherwise the overlay closes.
	const handleClick = useCallback(() => {
		if (hasDragged.current) {
			hasDragged.current = false;
			return;
		}
		onClose();
	}, [onClose]);

	if (!isOpen) return null;

	return (
		<>
			<StyledImageViewerOverlay />
			<StyledImageViewerStage
				style={{cursor: isDragging ? 'grabbing' : 'grab'}}
				onMouseDown={handleMouseDown}
				onMouseMove={handleMouseMove}
				onMouseUp={handleMouseUp}
				onMouseLeave={handleMouseLeave}
				onTouchStart={handleTouchStart}
				onTouchMove={handleTouchMove}
				onTouchEnd={handleTouchEnd}
				onClick={handleClick}
			>
				<StyledImageViewerImage
					src={src}
					alt={alt}
					style={{
						transform: `translate(${pos.x}px, ${pos.y}px) scale(${ZOOM_SCALE})`,
					}}
					draggable={false}
				/>
				<StyledImageViewerClose
					type='button'
					onClick={e => {
						e.stopPropagation();
						onClose();
					}}
					onMouseDown={e => e.stopPropagation()}
					onMouseUp={e => e.stopPropagation()}
					aria-label='Close zoom'
				>
					✕
				</StyledImageViewerClose>
			</StyledImageViewerStage>
		</>
	);
}
