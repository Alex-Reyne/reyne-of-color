'use client';

import {useCallback, useEffect, useState} from 'react';
import {StyledBackToTop} from './BackToTop.styles';

export interface BackToTopProps {
	/** Scroll distance (px) past which the button appears. Defaults to 200. */
	threshold?: number;
	/** Forwarded to the button for placement only — never a skin. */
	className?: string;
}

/**
 * Iron & Ichor back-to-top button.
 *
 * Owns its own scroll listener: it reveals itself once the page has scrolled
 * past `threshold` and scrolls smoothly back to the top when pressed. Mount one
 * per long page — the gallery runs one so a visitor never has to thumb back up
 * through a long grid.
 */
export function BackToTop({threshold = 200, className}: BackToTopProps) {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		// Run once up front so a page restored mid-scroll shows the button.
		const onScroll = () => setVisible(window.scrollY > threshold);
		onScroll();
		window.addEventListener('scroll', onScroll, {passive: true});
		return () => window.removeEventListener('scroll', onScroll);
	}, [threshold]);

	const scrollToTop = useCallback(() => {
		window.scrollTo({top: 0, behavior: 'smooth'});
	}, []);

	return (
		<StyledBackToTop
			type='button'
			className={className}
			$visible={visible}
			onClick={scrollToTop}
			aria-label='Back to top'
		>
			↑
		</StyledBackToTop>
	);
}
