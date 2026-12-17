import type {Preview} from '@storybook/nextjs-vite';
import {themes} from 'storybook/theming';
import {ThemeProvider, theme} from '../src/components/theme';
// Same globals the app loads, so CSS custom properties resolve in stories.
import '../src/app/globals.css';

/**
 * Global canvas config.
 *
 * Every story renders inside the app's styled-components `ThemeProvider`, so
 * components read the same Iron & Ichor tokens they do in Next.js — no story
 * ever hard-codes a colour.
 */
const preview: Preview = {
	decorators: [
		Story => (
			<ThemeProvider>
				<Story />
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
		docs: {theme: themes.dark},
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
