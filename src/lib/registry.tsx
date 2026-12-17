'use client';

import {useState} from 'react';
import {useServerInsertedHTML} from 'next/navigation';
import {ServerStyleSheet, StyleSheetManager} from 'styled-components';

/**
 * Collects styled-components styles while rendering on the server and injects
 * them into the streamed HTML. Without this the first paint is unstyled and
 * React reports a hydration mismatch (styles present on the client only).
 *
 * Based on the official Next.js App Router styled-components example:
 * https://nextjs.org/docs/app/building-your-application/styling/css-in-js
 */
export function StyledComponentsRegistry({
	children,
}: {
	children: React.ReactNode;
}) {
	// Create the sheet once per request via lazy initial state.
	const [styleSheet] = useState(() => new ServerStyleSheet());

	useServerInsertedHTML(() => {
		const styles = styleSheet.getStyleElement();
		styleSheet.instance.clearTag();
		return <>{styles}</>;
	});

	// On the client the browser handles style injection, so just render children.
	if (typeof window !== 'undefined') return <>{children}</>;

	return (
		<StyleSheetManager sheet={styleSheet.instance}>
			{children}
		</StyleSheetManager>
	);
}

export default StyledComponentsRegistry;
