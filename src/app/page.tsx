import {ButtonLink, Footer, Hero, NavBar} from '@/components/ui';
import {NAV_ITEMS} from '@/lib/site';
import {getGallery} from '@/lib/sanity/gallery';
import {getHomepage} from '@/lib/sanity/homepage';
import type {PageBuilderBlock} from '@/lib/sanity/types';
import {PageBuilder} from './sections';
import styles from './page.module.css';

/** Copy and artwork used when Sanity has no homepage document yet. */
const HERO_FALLBACK = {
	background: '/high-priestess.jpg',
	eyebrow: 'Miniature & Display Painting',
	title: 'Reyne',
	titleLine2: 'of Color',
	copy: 'Commission a custom piece, or browse the gallery of finished models by Alexander Reyne.',
	secondaryCta: {label: 'View the Gallery', href: '/gallery'},
	primaryCta: {label: 'Explore Commissions', href: '/commissions'},
};

/** Blocks rendered when no homepage document exists — matches the shipped page. */
const DEFAULT_BLOCKS: PageBuilderBlock[] = [
	{_key: 'selected-work', _type: 'selectedWork'},
	{_key: 'competition-record', _type: 'competitionRecord'},
	{_key: 'commissions', _type: 'commissions'},
];

/**
 * Landing page — composition.
 *
 * Hero copy and the ordered page bands come from the `homepage` document in
 * Sanity. Every field falls back to the designed default, so an unseeded or
 * half-filled document still renders the shipped page. Each band lives in its
 * own file under `src/app/sections` (with its own CSS module); add or reorder a
 * band in Sanity, edit its content there.
 */
export default async function LandingPage() {
	const [homepage, gallery] = await Promise.all([getHomepage(), getGallery()]);

	const heroBackground = homepage?.heroBackgroundUrl ?? HERO_FALLBACK.background;
	const heroEyebrow = homepage?.heroEyebrow ?? HERO_FALLBACK.eyebrow;
	const heroTitle = homepage?.heroTitle ?? HERO_FALLBACK.title;
	const heroTitleLine2 = homepage?.heroTitleLine2 ?? HERO_FALLBACK.titleLine2;
	const heroCopy = homepage?.heroCopy ?? HERO_FALLBACK.copy;
	const secondaryCta = homepage?.heroSecondaryCta ?? HERO_FALLBACK.secondaryCta;
	const primaryCta = homepage?.heroPrimaryCta ?? HERO_FALLBACK.primaryCta;

	// No document yet → show the shipped bands; a document with no bands → show none.
	const blocks = homepage ? homepage.sections : DEFAULT_BLOCKS;

	return (
		<>
			<NavBar items={NAV_ITEMS} />

			<main>
				<Hero
					background={heroBackground}
					align='left'
					eyebrow={heroEyebrow}
					title={
						<>
							{heroTitle}{' '}
							{heroTitleLine2 ? (
								<span className={styles.accent}>{heroTitleLine2}</span>
							) : null}
						</>
					}
					copy={heroCopy}
					actions={
						<>
							<ButtonLink href={primaryCta.href} variant='primary' size='lg'>
								{primaryCta.label}
							</ButtonLink>
							<ButtonLink href={secondaryCta.href} variant='secondary' size='lg'>
								{secondaryCta.label}
							</ButtonLink>
						</>
					}
				/>

				<PageBuilder
					blocks={blocks}
					galleryItems={gallery.items}
					galleryCategories={gallery.categories}
				/>
			</main>

			<Footer />
		</>
	);
}
