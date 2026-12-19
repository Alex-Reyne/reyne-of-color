'use client';

import type {ReactNode} from 'react';
import {
	StyledSectionCopy,
	StyledSectionEyebrow,
	StyledSectionHead,
	StyledSectionTitle,
} from './SectionHead.styles';

export interface SectionHeadProps {
	/** Heading id — the owning `<section aria-labelledby>` points at this. */
	id: string;
	/** Uppercase kicker above the headline. */
	eyebrow: ReactNode;
	/** Section headline. */
	title: ReactNode;
	/** One- or two-line summary under the headline. */
	copy: ReactNode;
}

/**
 * Eyebrow / headline / copy block that opens a landing-page section.
 *
 * Both the Selected Work and Commissions bands use the same block, so it lives
 * in the UI library instead of being duplicated. It owns its own type skin;
 * placement and spacing beyond the block's own margin stay with the section
 * that renders it.
 */
export function SectionHead({id, eyebrow, title, copy}: SectionHeadProps) {
	return (
		<StyledSectionHead>
			<StyledSectionEyebrow>{eyebrow}</StyledSectionEyebrow>
			<StyledSectionTitle id={id}>{title}</StyledSectionTitle>
			<StyledSectionCopy>{copy}</StyledSectionCopy>
		</StyledSectionHead>
	);
}
