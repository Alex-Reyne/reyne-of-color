'use client';

import {ThemeProvider as StyledThemeProvider} from 'styled-components';
import {theme} from './theme';

/**
 * Client-side wrapper around styled-components' ThemeProvider so it can be
 * mounted from the (server) root layout. All styled components in the library
 * read their tokens from this provider via `props.theme`.
 */
export function ThemeProvider({children}: {children: React.ReactNode}) {
	return <StyledThemeProvider theme={theme}>{children}</StyledThemeProvider>;
}

export default ThemeProvider;
