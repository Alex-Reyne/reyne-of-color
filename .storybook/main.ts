import type {StorybookConfig} from '@storybook/nextjs-vite';
import type {Plugin} from 'vite';

/**
 * Storybook for the Reyne of Color / Iron & Ichor design system.
 *
 * The Next.js framework boots the app's real `next.config.ts`, so `next/image`,
 * `next/link` and the styled-components SWC transform behave exactly as they do
 * in the app. `staticDirs` serves /public, which lets story samples point at the
 * same artwork paths the pages use.
 */
const config: StorybookConfig = {
	// Component stories sit next to their component; long-form docs in src/docs.
	stories: ['../src/**/*.mdx', '../src/components/**/*.stories.@(ts|tsx)'],
	addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
	framework: {
		name: '@storybook/nextjs-vite',
		options: {},
	},
	// Serve the app's public folder so image paths resolve in samples.
	staticDirs: ['../public'],
	typescript: {
		// Richer props tables than the fast react-docgen default.
		reactDocgen: 'react-docgen-typescript',
		reactDocgenTypescriptOptions: {
			shouldExtractLiteralValuesFromEnum: true,
			shouldRemoveUndefinedFromOptional: true,
		},
	},
	async viteFinal(viteConfig) {
		// The App Router requires 'use client' at the top of every library file.
		// In a plain Vite bundle that directive is meaningless, so Rollup warns
		// about it — and then fails to map that warning back to source, printing
		// a second "error when using sourcemap" line. Stripping the directive
		// fixes the cause instead of hiding the symptom.
		const stripUseClient: Plugin = {
			name: 'reyne-of-color:strip-use-client',
			enforce: 'pre',
			transform(code, id) {
				if (!id.includes('/src/') || !/^['"]use client['"];?/.test(code)) {
					return null;
				}
				return {
					code: code.replace(/^['"]use client['"];?\n?/, ''),
					// Line offsets shift by one; skip the source map for these
					// dev-only files rather than hand one back that lies.
					map: null,
				};
			},
		};

		viteConfig.plugins = [stripUseClient, ...(viteConfig.plugins ?? [])];

		return viteConfig;
	},
};

export default config;
