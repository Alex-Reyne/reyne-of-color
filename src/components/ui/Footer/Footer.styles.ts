'use client';

import styled from 'styled-components';

/* ─── Styled elements ───────────────────────────────────────────────────── */

export const StyledFooter = styled.footer`
	position: relative;
	z-index: 1;
	text-align: center;
	padding: 2rem;
	border-top: 1px solid ${({theme}) => theme.colors.border};
`;

export const StyledFooterLinks = styled.span`
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 1.25rem;
	margin-bottom: 1rem;
`;

export const StyledCopyright = styled.p`
	font-family: ${({theme}) => theme.fonts.body};
	font-size: 0.72rem;
	color: color-mix(in srgb, ${({theme}) => theme.colors.text} 40%, transparent);
	letter-spacing: 0.12em;
`;

/* CC BY 3.0 credit for the game-icons glyphs — see components/ui/icons. */
export const StyledCredits = styled.p`
	margin-top: 0.85rem;
	font-family: ${({theme}) => theme.fonts.body};
	font-size: 0.68rem;
	letter-spacing: 0.08em;
	color: color-mix(in srgb, ${({theme}) => theme.colors.text} 35%, transparent);
`;

export const StyledCreditLink = styled.a`
	color: color-mix(in srgb, ${({theme}) => theme.colors.accent} 75%, transparent);
	text-decoration: underline;
	transition: ${({theme}) => theme.transitions.base};

	&:hover {
		color: ${({theme}) => theme.colors.accent};
	}
`;
