'use client';

import type {HTMLAttributes, MouseEventHandler, ReactNode} from 'react';
import {
	StyledCard,
	StyledCardActionLink,
	StyledCardActionText,
	StyledCardBody,
	StyledCardEyebrow,
	StyledCardIcon,
	StyledCardImage,
	StyledCardLink,
	StyledCardMedia,
	StyledCardMediaFrame,
	StyledCardMeta,
	StyledCardRule,
	StyledCardText,
	StyledCardTierHead,
	StyledCardTierIcon,
	StyledCardTitle,
} from './Card.styles';
import type {CardAccent, CardRatio, CardVariant} from './Card.styles';

export type {CardAccent, CardRatio, CardVariant} from './Card.styles';

/** Artwork descriptor for the `media` / `split` variants. */
export interface CardMediaProps {
	src: string;
	alt: string;
	/** Pass on the first card in the viewport so its fetch is prioritised. */
	priority?: boolean;
	/** Viewport-relative sizes hint; defaults to a two-up grid. */
	sizes?: string;
}

/** Underlined call-to-action rendered at the foot of the card body. */
export interface CardActionProps {
	label: ReactNode;
	href: string;
	external?: boolean;
	/** Render the call-to-action's trailing arrow glyph. */
	arrow?: boolean;
}

/** Attributes forwarded to whichever root element the card renders. */
export type CardRootAttributes = Pick<
	HTMLAttributes<HTMLElement>,
	'className' | 'id' | 'style' | 'aria-label'
> & {
	onClick?: MouseEventHandler<HTMLElement>;
};

export interface CardProps extends CardRootAttributes {
	/** Layout archetype — defaults to `media`. */
	variant?: CardVariant;
	/** Headline; rendered as `titleAs` so the heading level stays in order. */
	title: ReactNode;
	titleAs?: 'h2' | 'h3' | 'h4';
	/** Artwork for the `media` / `split` variants. */
	media?: CardMediaProps;
	/** Artwork aspect ratio — defaults to `landscape`. */
	ratio?: CardRatio;
	/** Mat the artwork inside the card surface (`media` variant). */
	insetMedia?: boolean;
	/** Lift the caption band onto the lighter surface (`media` variant). */
	raisedCaption?: boolean;
	/** Mono artwork that restores colour on hover of a linked card. */
	grayscale?: boolean;
	/** Icon slot — pass an SVG that paints with `currentColor` (`feature`). */
	icon?: ReactNode;
	/** Uppercase kicker above the title (the featured split card's eyebrow). */
	eyebrow?: ReactNode;
	/** Uppercase, letter-spaced line under the title (`media` variant). */
	meta?: ReactNode;
	/** Body copy (`split` / `feature`; optional on the others). */
	description?: ReactNode;
	/** Underlined CTA; decorative when the whole card is a link. */
	action?: CardActionProps;
	/** Lighter surface + stronger hairline — the raised card in a row. */
	emphasis?: boolean;
	/** Oxblood (default) or salmon accent for the rail / rule / icon. */
	accent?: CardAccent;
	/** Makes the whole card a link (client-side navigation). */
	href?: string;
	/** Opens `href` in a new tab. */
	external?: boolean;
	/** Extra content appended to the card body — prices, tags, badges… */
	children?: ReactNode;
	/** Draw a short oxblood rule at the foot of the body (`media` / `tier`). */
	rule?: boolean;
}

/**
 * Iron & Ichor card.
 *
 * One component covers every card in the mockups:
 *
 *   <Card variant='media'  … />   artwork on top, caption band under it
 *   <Card variant='split'  … />   artwork beside the copy, oxblood rail
 *   <Card variant='feature' … />  icon, headline, copy, closing rule
 *
 * Pass `href` to make the whole card a link; the `action` slot then renders
 * as decorative text (a nested link would be invalid).
 */
export function Card({
	variant = 'media',
	title,
	titleAs = 'h3',
	media,
	ratio = 'landscape',
	insetMedia = false,
	raisedCaption = false,
	grayscale = false,
	icon,
	eyebrow,
	meta,
	description,
	action,
	emphasis = false,
	accent = 'primary',
	href,
	external = false,
	rule = false,
	children,
	...rest
}: CardProps) {
	const isLink = href !== undefined;
	const newTabProps = external
		? {target: '_blank', rel: 'noopener noreferrer'}
		: {};

	// The tier card reads top-down: head row (label + emblem), price, copy, rule.
	const tierBody = (
		<StyledCardBody $variant='tier' $raised={raisedCaption}>
			<StyledCardTierHead>
				<StyledCardTitle $variant='tier' as={titleAs}>
					{title}
				</StyledCardTitle>
				{icon ? <StyledCardTierIcon>{icon}</StyledCardTierIcon> : null}
			</StyledCardTierHead>
			{children}
			{description ? (
				<StyledCardText $variant='tier' $accent={accent}>
					{description}
				</StyledCardText>
			) : null}
			<StyledCardRule aria-hidden='true' />
		</StyledCardBody>
	);

	const body =
		variant === 'tier' ? (
			tierBody
		) : (
			<StyledCardBody $variant={variant} $raised={raisedCaption}>
				{icon ? <StyledCardIcon $accent={accent}>{icon}</StyledCardIcon> : null}
				{eyebrow ? <StyledCardEyebrow>{eyebrow}</StyledCardEyebrow> : null}
				<StyledCardTitle $variant={variant} as={titleAs}>
					{title}
				</StyledCardTitle>
				{meta ? <StyledCardMeta>{meta}</StyledCardMeta> : null}
				{description ? (
					<StyledCardText $variant={variant} $accent={accent}>
						{description}
					</StyledCardText>
				) : null}
				{action ? (
					isLink ? (
						<StyledCardActionText>
							{action.label}
							{action.arrow ? <span aria-hidden='true'>→</span> : null}
						</StyledCardActionText>
					) : (
						<StyledCardActionLink
							href={action.href}
							{...(action.external
								? {target: '_blank', rel: 'noopener noreferrer'}
								: {})}
						>
							{action.label}
							{action.arrow ? <span aria-hidden='true'>→</span> : null}
						</StyledCardActionLink>
					)
				) : null}
				{children}
				{rule ? <StyledCardRule aria-hidden='true' /> : null}
			</StyledCardBody>
		);

	const artwork = media ? (
		<StyledCardMedia $inset={insetMedia && variant === 'media'}>
			{/* `data-slot` is the hook the linked-card hover uses to restore
			    colour on mono artwork. */}
			<StyledCardMediaFrame
				data-slot='media'
				$ratio={ratio}
				$grayscale={grayscale}
			>
				<StyledCardImage
					src={media.src}
					alt={media.alt}
					fill
					priority={media.priority}
					sizes={media.sizes ?? '(max-width: 700px) 100vw, 50vw'}
				/>
			</StyledCardMediaFrame>
		</StyledCardMedia>
	) : null;

	const rootProps = {
		$variant: variant,
		$accent: accent,
		$emphasis: emphasis,
		$hoverable: isLink,
		$grayscale: grayscale,
		...rest,
	};

	if (href !== undefined) {
		return (
			<StyledCardLink href={href} {...newTabProps} {...rootProps}>
				{artwork}
				{body}
			</StyledCardLink>
		);
	}

	return (
		<StyledCard {...rootProps}>
			{artwork}
			{body}
		</StyledCard>
	);
}
