'use client';

import {Badge} from '../Badge';
import {
	StyledGalleryCard,
	StyledGalleryCardBadge,
	StyledGalleryCardImage,
	StyledGalleryCardOverlay,
	StyledGalleryCardTitle,
} from './GalleryCard.styles';

/**
 * One piece in a gallery. Kept dependency-free so a page's data module can
 * conform to it with an `import type` and never pull the component into a
 * server bundle.
 */
export interface GalleryItem {
	/** Stable identifier, unique within the gallery — used as the React key. */
	id: string;
	/** Display name. */
	name: string;
	/** Category keys, matched against the gallery's filter chips (may be several). */
	categories: string[];
	/** Image paths; the first is the card thumbnail. */
	images: string[];
	/** Optional price override (in CAD). */
	price?: number;
	/** Mark the piece as sold / out of stock. */
	sold?: boolean;
}

export interface GalleryCardProps {
	/** The piece to show. */
	item: GalleryItem;
	/** Resolved price to display (in CAD). Omit to hide the price tag. */
	price?: number;
	/** Fired when the tile is pressed — the page opens its lightbox. */
	onClick: (item: GalleryItem) => void;
	/** Fired when the pointer enters — the page can prefetch the set. */
	onMouseEnter?: (item: GalleryItem) => void;
	/** Forwarded to the tile for grid placement only — never a skin. */
	className?: string;
}

/**
 * Iron & Ichor gallery tile.
 *
 * A square button showing a piece's first image, with a hover overlay that
 * reveals the name and price and a "Sold" stamp that stays put once a piece is
 * gone. It is presentation only — the page owns the lightbox, the pricing rule
 * and any prefetching, and receives the whole item back on press.
 */
export function GalleryCard({
	item,
	price,
	onClick,
	onMouseEnter,
	className,
}: GalleryCardProps) {
	return (
		<StyledGalleryCard
			type='button'
			className={className}
			onClick={() => onClick(item)}
			onMouseEnter={onMouseEnter ? () => onMouseEnter(item) : undefined}
			aria-label={`View ${item.name}`}
		>
			<StyledGalleryCardImage
				src={item.images[0]}
				alt={item.name}
				fill
				loading='lazy'
				sizes='(max-width: 600px) calc(50vw - 24px), (max-width: 900px) calc(33vw - 24px), calc(25vw - 24px)'
			/>
			{item.sold ? (
				<StyledGalleryCardBadge>
					<Badge variant='sold'>Sold</Badge>
				</StyledGalleryCardBadge>
			) : null}
			<StyledGalleryCardOverlay>
				<StyledGalleryCardTitle>{item.name}</StyledGalleryCardTitle>
				{price !== undefined ? (
					<Badge variant='price' struck={item.sold}>
						${price}
					</Badge>
				) : null}
			</StyledGalleryCardOverlay>
		</StyledGalleryCard>
	);
}
