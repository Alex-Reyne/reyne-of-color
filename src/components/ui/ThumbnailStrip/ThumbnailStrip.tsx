'use client';

import {
	StyledThumbnail,
	StyledThumbnailImage,
	StyledThumbnailStrip,
} from './ThumbnailStrip.styles';

export interface ThumbnailStripProps {
	/** Image paths for the set, in the order the viewer steps through them. */
	images: string[];
	/** Zero-based index of the photo currently shown in the dialog. */
	activeIndex: number;
	/** Fired with a clicked thumbnail's index — the page swaps its photo. */
	onSelect: (index: number) => void;
	/** Accessible name for the strip; pass the set's name for context. */
	label?: string;
	/** Forwarded to the strip for spacing only — never a skin. */
	className?: string;
}

/**
 * Horizontal filmstrip of a set's images.
 *
 * Sits under the artwork — typically in the `Modal`'s `footer` — so a visitor
 * can see how many photos a set holds and jump straight to any one without
 * stepping through with the arrows. It owns none of the viewing state: it
 * takes the flat `images` list, the `activeIndex` the page is showing, and
 * calls `onSelect` with the index the visitor picks.
 *
 * The strip scrolls rather than wraps, so a long set never outgrows the
 * viewport. Single-image sets have nothing to choose, so callers should not
 * render it unless `images.length > 1`.
 */
export function ThumbnailStrip({
	images,
	activeIndex,
	onSelect,
	label = 'Set images',
	className,
}: ThumbnailStripProps) {
	return (
		<StyledThumbnailStrip
			className={className}
			role='group'
			aria-label={label}
		>
			{images.map((src, i) => (
				<StyledThumbnail
					key={`${src}-${i}`}
					type='button'
					$active={i === activeIndex}
					aria-label={`Show image ${i + 1} of ${images.length}`}
					aria-current={i === activeIndex}
					onClick={() => onSelect(i)}
				>
					{/* Decorative — the button's own label names the photo. */}
					<StyledThumbnailImage src={src} alt='' fill sizes='80px' />
				</StyledThumbnail>
			))}
		</StyledThumbnailStrip>
	);
}
