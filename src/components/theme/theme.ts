/**
 * Iron & Ichor — design tokens.
 *
 * Single source of truth for the design system. Replaces the earlier
 * Reyne of Color navy/gold palette with the Iron & Ichor scale:
 *
 *   Primary   #8B0000   deep oxblood red
 *   Secondary #736B5E   warm taupe
 *   Tertiary  #4E5357   cool slate
 *   Neutral   #1A1A1B   near-black
 *
 * Typography: Jim Nightshade for the hero display headline, Newsreader for the
 * other headlines, Work Sans for body + labels.
 * Consumed by the styled-components ThemeProvider, so every styled component
 * can read tokens via `props.theme`.
 *
 * NOTE: hexes for the four brand bases are exact (from the spec). The accent
 * and surface values are sampled from the UI mockups and are approximations —
 * refine freely.
 */

export interface AppTheme {
	colors: {
		/* ── Brand bases (Iron & Ichor spec) ── */
		primary: string;
		/** Brightened oxblood — hover fill for primary actions. */
		primaryBright: string;
		secondary: string;
		tertiary: string;
		neutral: string;

		/* ── Accents sampled from the mockups ── */
		/** Salmon — primary button fill, active nav pill, icon buttons. */
		accent: string;
		/** Lighter salmon — primary label on hover. */
		accentBright: string;
		/** Warm cream/tan — secondary bars + icon buttons. */
		sand: string;
		/** Cool blue-grey — tertiary bars + icon buttons. */
		steel: string;

		/* ── Surfaces ── */
		background: string;
		surface: string;
		surfaceRaised: string;
		surfaceHigh: string;
		/** Light fill used by the "Inverted" button. */
		inverted: string;

		/* ── Text ── */
		text: string;
		textMuted: string;
		textFaint: string;
		/** Dark ink for text sitting on light fills. */
		ink: string;
		/** Oxblood text rendered on the salmon accent fill. */
		onAccent: string;

		/* ── Borders / hairlines ── */
		border: string;
		borderStrong: string;
		borderFaint: string;

		/* ── States ── */
		danger: string;
		dangerBright: string;
	};
	gradients: {
		/** Page background wash (very subtle in this design). */
		page: string;
		/** Accent fill gradient for primary actions. */
		accent: string;
	};
	fonts: {
		/** Jim Nightshade — the hero display headline. */
		display: string;
		/** Newsreader — headlines. */
		headline: string;
		/** Work Sans — body copy. */
		body: string;
		/** Work Sans — labels, buttons, nav. */
		label: string;
	};
	radii: {
		sm: string;
		md: string;
		lg: string;
		pill: string;
		round: string;
	};
	shadows: {
		sm: string;
		md: string;
		lg: string;
		danger: string;
	};
	transitions: {
		base: string;
		lift: string;
	};
}

export const theme: AppTheme = {
	colors: {
		primary: '#8B0000',
		/* Mirrors --color-primary-bright in globals.css. */
		primaryBright: '#A31212',
		secondary: '#736B5E',
		tertiary: '#4E5357',
		neutral: '#1A1A1B',

		accent: '#F5B3AE',
		/* Mirrors --color-accent-bright in globals.css. */
		accentBright: '#FFD9D5',
		sand: '#D9CDB8',
		steel: '#B8C6D1',

		background: '#121213',
		surface: '#1A1A1B',
		surfaceRaised: '#202022',
		surfaceHigh: '#2A2A2C',
		inverted: '#D9D5CF',

		text: '#EDE8E2',
		textMuted: 'rgba(237, 232, 226, 0.68)',
		textFaint: 'rgba(237, 232, 226, 0.42)',
		ink: '#1A1A1B',
		onAccent: '#8B0000',

		border: 'rgba(237, 232, 226, 0.14)',
		borderStrong: 'rgba(237, 232, 226, 0.30)',
		borderFaint: 'rgba(237, 232, 226, 0.08)',

		danger: '#8B0000',
		dangerBright: '#B22222',
	},
	gradients: {
		page: 'linear-gradient(180deg, #101011 0%, #1A1A1B 60%, #1F1F21 100%)',
		accent: 'linear-gradient(135deg, #F5B3AE 0%, #E9A29C 100%)',
	},
	fonts: {
		/* Inner fallbacks (Georgia / system-ui) mirror globals.css so the stack
		   stays valid — and correctly serif/sans — until the loaders define
		   --font-jim-nightshade / --font-newsreader / --font-work-sans. */
		display: 'var(--font-jim-nightshade, Georgia), Georgia, serif',
		headline: 'var(--font-newsreader, Georgia), Georgia, serif',
		body: 'var(--font-work-sans, system-ui), system-ui, sans-serif',
		label: 'var(--font-work-sans, system-ui), system-ui, sans-serif',
	},
	radii: {
		sm: '4px',
		md: '8px',
		lg: '12px',
		pill: '999px',
		round: '50%',
	},
	shadows: {
		sm: '0 1px 2px rgba(0, 0, 0, 0.55)',
		md: '0 4px 12px rgba(0, 0, 0, 0.5)',
		lg: '0 10px 30px rgba(0, 0, 0, 0.6)',
		danger: '0 6px 24px rgba(139, 0, 0, 0.35)',
	},
	transitions: {
		base: '0.2s ease',
		lift: 'transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease',
	},
};

/**
 * Teach styled-components about our theme so `props.theme` is fully typed
 * inside every `styled.*` template literal.
 */
declare module 'styled-components' {
	// Empty augmentation is the documented way to re-type DefaultTheme.
	// eslint-disable-next-line @typescript-eslint/no-empty-object-type, @typescript-eslint/no-empty-interface
	export interface DefaultTheme extends AppTheme {}
}
