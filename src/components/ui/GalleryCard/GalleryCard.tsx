'use client';

import {Badge} from '../Badge';
import type {BadgeVariant} from '../Badge';
import {
	StyledGalleryCard,
	StyledGalleryCardArrow,
	StyledGalleryCardBadge,
	StyledGalleryCardBody,
	StyledGalleryCardFooter,
	StyledGalleryCardHead,
	StyledGalleryCardImage,
	StyledGalleryCardInspect,
	StyledGalleryCardLabel,
	StyledGalleryCardMedia,
	StyledGalleryCardName,
	StyledGalleryCardOverlay,
	StyledGalleryCardPrice,
	StyledGalleryCardRule,
	StyledGalleryCardStatus,
	StyledGalleryCardTag,
	StyledGalleryCardTitle,
} from './GalleryCard.styles';
import type {GalleryCardVariant} from './GalleryCard.styles';

export type {GalleryCardVariant} from './GalleryCard.styles';

/** A piece's availability state, rendered as the corner stamp. */
export type GalleryCardStatus = 'available' | 'sold' | 'medalists';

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
	/** Category / scale line under the title, e.g. `CONTEST ENTRY · 32MM`. */
	label?: string;
	/** Corner stamp (editorial variant); falls back to `sold` when omitted. */
	status?: GalleryCardStatus;
	/** Right-aligned collection tag shown when a piece has no price. */
	tag?: string;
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
	/** Layout — the hover tile (default) or the always-on editorial card. */
	variant?: GalleryCardVariant;
	/** Forwarded to the tile for grid placement only — never a skin. */
	className?: string;
}

/** Corner-stamp copy for each state. */
const STATUS_LABEL: Record<GalleryCardStatus, string> = {
	available: 'Available',
	sold: 'Sold',
	medalists: 'Medalists',
};

/** Which Badge treatment each state wears. */
const STATUS_BADGE: Record<GalleryCardStatus, BadgeVariant> = {
	available: 'available',
	sold: 'muted',
	medalists: 'medalists',
};

/**
 * Iron & Ichor gallery card.
 *
 * Two layouts from one component:
 *
 *   variant='tile'      a square button — first image, hover caption, sold stamp
 *   variant='editorial' a card with an always-on caption band and Inspect action
 *
 * The `tile` variant is the compact hover tile; the `editorial` variant is the
 * gallery page's card — a square photo with a corner state stamp, a caption band
 * (name, price or collection tag, category/scale line) and an "Inspect →"
 * footer. Presentation only: the page owns the lightbox, the pricing rule and
 * any prefetching, and receives the whole item back on press.
 */
export function GalleryCard({
	item,
	price,
	onClick,
	onMouseEnter,
	variant = 'tile',
	className,
}: GalleryCardProps) {
	const handleClick = () => onClick(item);
	const handleEnter = onMouseEnter ? () => onMouseEnter(item) : undefined;

	if (variant === 'editorial') {
		// Prefer an explicit status; otherwise a bare `sold` flag decides between
		// the sold and available stamps, so every card wears a badge.
		const status = item.status ?? (item.sold ? 'sold' : 'available');

		return (
			<StyledGalleryCard
				type='button'
				$variant='editorial'
				className={className}
				onClick={handleClick}
				onMouseEnter={handleEnter}
				aria-label={`Inspect ${item.name}`}
			>
				<StyledGalleryCardMedia>
					<StyledGalleryCardImage
						src={item.images[0]}
						alt={item.name}
						fill
						loading='lazy'
						sizes='(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw'
					/>
					{status ? (
						<StyledGalleryCardStatus>
							<Badge variant={STATUS_BADGE[status]}>{STATUS_LABEL[status]}</Badge>
						</StyledGalleryCardStatus>
					) : null}
				</StyledGalleryCardMedia>
				<StyledGalleryCardBody>
					<StyledGalleryCardHead>
						<StyledGalleryCardName>{item.name}</StyledGalleryCardName>
						{price !== undefined ? (
							<StyledGalleryCardPrice>${price}</StyledGalleryCardPrice>
						) : item.tag ? (
							<StyledGalleryCardTag>{item.tag}</StyledGalleryCardTag>
						) : null}
					</StyledGalleryCardHead>
					{item.label ? (
						<StyledGalleryCardLabel>{item.label}</StyledGalleryCardLabel>
					) : null}
					<StyledGalleryCardFooter>
						<StyledGalleryCardRule aria-hidden='true' />
						<StyledGalleryCardInspect>
							Inspect
							<StyledGalleryCardArrow aria-hidden='true'>→</StyledGalleryCardArrow>
						</StyledGalleryCardInspect>
					</StyledGalleryCardFooter>
				</StyledGalleryCardBody>
			</StyledGalleryCard>
		);
	}

	return (
		<StyledGalleryCard
			type='button'
			$variant='tile'
			className={className}
			onClick={handleClick}
			onMouseEnter={handleEnter}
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
