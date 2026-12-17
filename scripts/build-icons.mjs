#!/usr/bin/env node
/**
 * Regenerates `src/components/ui/icons/data.ts`.
 *
 * Why generate instead of shipping the whole sets: the curated list below is
 * the only icon data that reaches the browser — ~29 kB raw / ~12 kB gzipped,
 * instead of the multi-megabyte full sets. The `@iconify-json/*` packages are
 * devDependencies — they are only read here.
 *
 *   npm run icons:build
 *
 * Adding an icon: append its Iconify name to the set below, re-run, then export
 * a named component from `src/components/ui/icons/index.tsx`.
 */

import {createRequire} from 'node:module';
import {mkdirSync, writeFileSync} from 'node:fs';
import {dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const require = createRequire(import.meta.url);
const outFile = resolve(
	dirname(fileURLToPath(import.meta.url)),
	'../src/components/ui/icons/data.ts',
);

/**
 * The curated sets.
 *
 * `attribution` is null when the licence needs no visible credit. It is NOT
 * null for game-icons: CC BY 3.0 requires crediting the authors, and the site
 * footer renders `ICON_CREDITS` for exactly that reason.
 */
const SETS = [
	{
		prefix: 'lucide',
		pkg: '@iconify-json/lucide',
		name: 'Lucide',
		license: 'ISC',
		url: 'https://lucide.dev',
		/** No attribution required. */
		authors: null,
		/**
		 * Line-art set (24 grid, 2px stroke — thinned to the house weight by
		 * Icon.styles.ts). Used for UI chrome *and* light fantasy glyphs that
		 * sit next to text.
		 */
		icons: [
			'scissors',
			'paintbrush',
			'wrench',
			'mail',
			'instagram',
			'arrow-left',
			'arrow-right',
			'chevron-left',
			'chevron-right',
			'external-link',
			'zoom-in',
			'sparkles',
			'sword',
			'swords',
			'shield',
			'skull',
			'crown',
			'scroll',
			'wand-sparkles',
			'flame',
			'gem',
			'dices',
			'anvil',
			'hammer',
			'axe',
			'castle',
			'compass',
			'palette',
		],
	},
	{
		prefix: 'game-icons',
		pkg: '@iconify-json/game-icons',
		name: 'Game Icons',
		license: 'CC BY 3.0',
		url: 'https://game-icons.net',
		/** Author line CC BY requires; null when no credit is needed. */
		authors: 'Delapouite, Lorc and contributors',
		/**
		 * Solid silhouettes on a 512 grid, no stroke. Flavour only — badges,
		 * section marks, RPG/tabletop accents. Never mix into UI chrome.
		 */
		icons: [
			'crossed-swords',
			'rusty-sword',
			'crested-helmet',
			'arrows-shield',
			'dice-twenty-faces-twenty',
			'magic-potion',
			'paint-brush',
			'burning-skull',
			'dragon-head',
			'castle-ruins',
		],
	},
];

const sets = [];
const credits = [];
const names = [];
const missing = [];
let bytes = 0;

for (const set of SETS) {
	const {icons: available, width, height} = require(`${set.pkg}/icons.json`);
	const picked = [];

	for (const name of set.icons) {
		const icon = available[name];
		if (!icon) {
			missing.push(`${set.prefix}:${name}`);
			continue;
		}
		picked.push(`\t\t\t${JSON.stringify(name)}: ${JSON.stringify(icon)},`);
		names.push(`'${set.prefix}:${name}'`);
		bytes += icon.body.length;
	}

	sets.push(
		[
			'\t{',
			`\t\tprefix: '${set.prefix}',`,
			`\t\twidth: ${width},`,
			`\t\theight: ${height},`,
			'\t\ticons: {',
			...picked,
			'\t\t},',
			'\t},',
		].join('\n'),
	);

	credits.push(
		[
			'\t{',
			`\t\tprefix: '${set.prefix}',`,
			`\t\tname: '${set.name}',`,
			`\t\tlicense: '${set.license}',`,
			`\t\turl: '${set.url}',`,
			`\t\tauthors: ${set.authors ? JSON.stringify(set.authors) : 'null'},`,
			'\t},',
		].join('\n'),
	);

	console.log(
		`  ${set.prefix.padEnd(12)} ${String(set.icons.length - missing.length).padStart(
			3,
		)} icons · ${set.license} · ${Math.round(bytes / 1024)} kB so far`,
	);
}

if (missing.length > 0) {
	console.error(
		`\n✗ Unknown icon name(s): ${missing.join(
			', ',
		)}\n  Check the name in https://icon-sets.iconify.design/ and update scripts/build-icons.mjs.`,
	);
	process.exit(1);
}

const file = `/**
 * GENERATED FILE — do not edit by hand.
 * Regenerate with \`npm run icons:build\` (scripts/build-icons.mjs).
 *
 * Only the icons listed in that script are bundled, so this stays small:
 *   lucide      ISC        no attribution required
 *   game-icons  CC BY 3.0  attribution required — rendered by the site footer
 *                         from ICON_CREDITS below. See icons/README.md.
 */

import type {IconifyJSON} from '@iconify/react';

/** Every curated icon data set, registered by \`Icon\`. */
export const ICON_SETS: IconifyJSON[] = [
${sets.join('\n')}
];

/** Licence + attribution for each set, so the credit line cannot drift. */
export const ICON_CREDITS: IconCredit[] = [
${credits.join('\n')}
];

export interface IconCredit {
	prefix: string;
	name: string;
	license: string;
	url: string;
	/** Non-null when the licence requires visible attribution. */
	authors: string | null;
}

/** Iconify names of every curated icon — keeps \`icon\` props typo-proof. */
export type CuratedIconName =
${names.map(name => `\t| ${name}`).join('\n')};
`;

mkdirSync(dirname(outFile), {recursive: true});
writeFileSync(outFile, file, 'utf8');
console.log(
	`\n✓ Wrote ${outFile.replace(`${process.cwd()}/`, '')} — ${names.length} icons, ${Math.round(
		bytes / 1024,
	)} kB of artwork data`,
);
