'use client';

import styled from 'styled-components';

/* ─── Styled elements ───────────────────────────────────────────────────── */

/** Copy block capped at 640px so the line length stays readable. */
export const StyledSectionHead = styled.header`
	max-width: 640px;
	margin-bottom: 3rem;

	@media (max-width: 700px) {
		margin-bottom: 2rem;
	}

	@media (max-width: 420px) {
		margin-bottom: 1.5rem;
	}
`;

export const StyledSectionEyebrow = styled.p`
	color: color-mix(in srgb, ${({theme}) => theme.colors.accent} 80%, transparent);
	font-family: ${({theme}) => theme.fonts.label};
	font-size: 0.7rem;
	font-weight: 500;
	letter-spacing: 0.26em;
	text-transform: uppercase;
	margin-bottom: 1rem;
`;

export const StyledSectionTitle = styled.h2`
	font-family: ${({theme}) => theme.fonts.headline};
	font-size: clamp(1.9rem, 3.6vw, 2.75rem);
	font-weight: 400;
	line-height: 1.15;
	letter-spacing: -0.01em;
	color: ${({theme}) => theme.colors.text};
	margin-bottom: 1rem;
`;

export const StyledSectionCopy = styled.p`
	color: ${({theme}) => theme.colors.textMuted};
	font-family: ${({theme}) => theme.fonts.body};
	font-size: 0.95rem;
	line-height: 1.8;
`;
