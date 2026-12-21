import {useLayoutEffect} from 'react';
import type {ReactNode} from 'react';
import type {Preview} from '@storybook/nextjs-vite';
import {themes} from 'storybook/theming';
import {ThemeProvider, theme} from '../src/components/theme';
import {setScrollLockEnabled} from '../src/components/ui/Modal/scrollLock';
// Same globals the app loads, so CSS custom properties resolve in stories.
// @ts-expect-error CSS side-effect imports are handled by the Storybook bundler.
import '../src/app/globals.css';

/**
 * Keeps the preview's page-scroll lock honest.
 *
 * The Modal freezes document scroll while open — correct on a real page, but
 * the docs page mounts *every* Modal story at once, so the lock would freeze
 * the docs itself and could outlive a navigation. Re-arming it on each story
 * render disables it in docs and heals any stale value a previous story left.
 */
function ScrollLockScope({
	storyId,
	viewMode,
	children,
}: {
	storyId: string;
	viewMode: 'story' | 'docs';
	children: ReactNode;
}) {
	useLayoutEffect(() => {
		setScrollLockEnabled(viewMode !== 'docs');
	}, [storyId, viewMode]);

	return <>{children}</>;
}

/**
 * Global canvas config.
 *
 * Every story renders inside the app's styled-components `ThemeProvider`, so
 * components read the same Iron & Ichor tokens they do in Next.js — no story
 * ever hard-codes a colour.
 */
const preview: Preview = {
	decorators: [
		(Story, context) => (
			<ThemeProvider>
				<ScrollLockScope storyId={context.id} viewMode={context.viewMode}>
					<Story />
				</ScrollLockScope>
			</ThemeProvider>
		),
	],
	parameters: {
		layout: 'centered',
		// The components are dark-surface only, so the canvas defaults to the
		// page background rather than white.
		backgrounds: {
			options: {
				iron: {name: 'Iron (page)', value: theme.colors.background},
				surface: {name: 'Surface', value: theme.colors.surface},
				light: {name: 'Light', value: '#FFFFFF'},
			},
		},
		docs: {
			theme: themes.dark,
			// Docs render every story inline; without a height the taller bands
			// (full-bleed heroes, modals, stacked rows) get clipped. This is a
			// minimum, so stories that need more room override it per-component.
			story: {height: '500px'},
		},
		controls: {matchers: {color: /(background|color)$/i, date: /Date$/i}},
		options: {
			storySort: {
				order: ['Docs', 'Components', ['Card', 'Button', 'Notification']],
			},
		},
	},
	initialGlobals: {backgrounds: {value: 'iron'}},
};

export default preview;
