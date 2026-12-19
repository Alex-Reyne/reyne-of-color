import {ICON_CREDITS} from '../icons';
import {CONTACT_EMAIL} from '@/lib/site';
import {NavLink} from '../NavLink';
import {
	StyledCopyright,
	StyledCreditLink,
	StyledCredits,
	StyledFooter,
	StyledFooterLinks,
} from './Footer.styles';

/**
 * Site footer: contact rail, copyright and the icon licences that require a
 * visible credit.
 *
 * Kept a Server Component (no `'use client'`) on purpose — it reads
 * `ICON_CREDITS`, and the icons module is deliberately directive-free so that
 * array stays a plain value on the server. Rendering it from a client component
 * would drag `@iconify/react` and the icon data into the client bundle. The
 * styled elements it composes carry their own client boundary.
 */
export function Footer() {
	return (
		<StyledFooter>
			<StyledFooterLinks>
				<NavLink href='https://instagram.com/reyne.of.color' external separator>
					Instagram
				</NavLink>
				<NavLink copy={CONTACT_EMAIL} separator>
					Email
				</NavLink>
				<NavLink href='https://reynedrops.ca' external>
					ReyneDrops
				</NavLink>
			</StyledFooterLinks>
			<StyledCopyright>
				© {new Date().getFullYear()} Reyne of Color · Painting by Alexander
				Reyne
			</StyledCopyright>
			{/* Licences that require a visible credit — currently the CC BY 3.0
			    game-icons glyphs. Driven by the generated ICON_CREDITS so the
			    wording cannot drift from what is actually bundled. */}
			{ICON_CREDITS.filter(credit => credit.authors).map(credit => (
				<StyledCredits key={credit.prefix}>
					Icons made by {credit.authors}. Available on{' '}
					<StyledCreditLink
						href={credit.url}
						target='_blank'
						rel='noopener noreferrer'
					>
						{credit.url.replace(/^https?:\/\//, '')}
					</StyledCreditLink>{' '}
					({credit.license})
				</StyledCredits>
			))}
		</StyledFooter>
	);
}
