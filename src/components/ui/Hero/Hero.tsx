'use client';

import type {CSSProperties, ReactNode} from 'react';
import {
	StyledHero,
	StyledHeroActions,
	StyledHeroCopy,
	StyledHeroEyebrow,
	StyledHeroInner,
	StyledHeroTitle,
} from './Hero.styles';
import type {HeroAlign, HeroScrim} from './Hero.styles';

export type {HeroAlign, HeroScrim} from './Hero.styles';

export interface HeroProps {
	/** Full-bleed artwork path (served from `/public`). */
	background: string;
	/** Focal point for the artwork — a CSS `background-position`. Defaults to centre. */
	backgroundPosition?: string;
	/** Text alignment. `center` gives the tall display band; `left` the editorial banner. */
	align?: HeroAlign;
	/** Emphasise the headline's final line (italic salmon). Pair with a `<br>`. */
	accentTitle?: boolean;
	/** Legibility scrim. Defaults to match `align` (centre vignette / left fade). */
	scrim?: HeroScrim;
	/** Uppercase kicker above the headline. */
	eyebrow?: ReactNode;
	/** Headline. */
	title: ReactNode;
	/** Heading level — defaults to `h1`. */
	titleAs?: 'h1' | 'h2';
	/** `id` on the headline, so the section can point `aria-labelledby` at it. */
	titleId?: string;
	/** Supporting line under the headline. */
	copy?: ReactNode;
	/** CTA row — buttons, copy-email triggers, or a mix. */
	actions?: ReactNode;
}

/**
 * Full-bleed opening band, shared by the Home and Commissions pages.
 *
 * The artwork sits on the section (as a custom property, so its focal point can
 * still shift per breakpoint); the legibility scrim is a pseudo-element, so it
 * layers over any image without washing the centrepiece out. `align` picks the
 * layout — a centred display band for Home, a left editorial banner for the
 * inner pages — and the remaining props fill the copy slots. Callers pass their
 * own CTAs as `actions`, so neither page needs a one-off override.
 */
export function Hero({
	background,
	backgroundPosition,
	align = 'center',
	accentTitle = false,
	scrim,
	eyebrow,
	title,
	titleAs = 'h1',
	titleId,
	copy,
	actions,
}: HeroProps) {
	const resolvedScrim = scrim ?? (align === 'left' ? 'left' : 'center');

	// Artwork + focal point travel as custom properties so the responsive rules
	// in Hero.styles.ts can still retarget the crop.
	const style = {
		'--hero-image': `url('${background}')`,
		'--hero-position': backgroundPosition,
	} as CSSProperties;

	return (
		<StyledHero
			$align={align}
			$scrim={resolvedScrim}
			style={style}
			aria-labelledby={titleId}
		>
			<StyledHeroInner $align={align}>
				{eyebrow ? <StyledHeroEyebrow>{eyebrow}</StyledHeroEyebrow> : null}
				<StyledHeroTitle
					as={titleAs}
					$align={align}
					$accent={accentTitle}
					id={titleId}
				>
					{title}
				</StyledHeroTitle>
				{copy ? <StyledHeroCopy $align={align}>{copy}</StyledHeroCopy> : null}
				{actions ? (
					<StyledHeroActions $align={align}>{actions}</StyledHeroActions>
				) : null}
			</StyledHeroInner>
		</StyledHero>
	);
}
