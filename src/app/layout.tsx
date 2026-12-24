import type {Metadata} from 'next';
import {Jim_Nightshade, Newsreader, Work_Sans} from 'next/font/google';
import {Analytics} from '@vercel/analytics/next';
import {StyledComponentsRegistry} from '@/lib/registry';
import {ThemeProvider} from '@/components/theme';
import './globals.css';

/**
 * The families the theme names (see `src/components/theme/theme.ts`):
 * Jim Nightshade for the hero display headline, Newsreader for the other
 * headlines, Work Sans for body copy and labels.
 *
 * Newsreader and Work Sans are variable, so every weight the components ask for
 * is available; Newsreader's italic is loaded too because the accent headline
 * tail is italic. Jim Nightshade ships a single 400 weight and no italic, so the
 * hero's accent tail is a browser-synthesised oblique.
 *
 * Each loader defines a `--font-*` custom property, which the type stacks in
 * `globals.css` (and the theme) reference.
 */
const jimNightshade = Jim_Nightshade({
	weight: '400',
	subsets: ['latin'],
	variable: '--font-jim-nightshade',
	display: 'swap',
});

const newsreader = Newsreader({
	subsets: ['latin'],
	style: ['normal', 'italic'],
	variable: '--font-newsreader',
	display: 'swap',
});

const workSans = Work_Sans({
	subsets: ['latin'],
	variable: '--font-work-sans',
	display: 'swap',
});

export const metadata: Metadata = {
	title: 'Reyne of Color',
	description: 'Custom miniature painting by Alexander Reyne',
	openGraph: {
		title: 'Reyne of Color',
		description: 'Custom miniature painting by Alexander Reyne',
		images: [
			{
				url: '/high-priestess.jpg',
				width: 1200,
				height: 630,
				alt: 'Reyne of Color - Custom Miniature Painting',
			},
		],
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Reyne of Color',
		description: 'Custom miniature painting by Alexander Reyne',
		images: ['/high-priestess.jpg'],
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en'>
			<body
				className={`${jimNightshade.variable} ${newsreader.variable} ${workSans.variable}`}
			>
				<div className='app-shell'>
					<StyledComponentsRegistry>
						<ThemeProvider>
							{children}
							<Analytics />
						</ThemeProvider>
					</StyledComponentsRegistry>
				</div>
			</body>
		</html>
	);
}
