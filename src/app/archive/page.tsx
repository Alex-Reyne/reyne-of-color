import {ButtonLink, ContentBox, Footer, Hero, NavBar} from '@/components/ui';
import {getArchivePage} from '@/lib/sanity/archivePage';
import type {ArchivePieceContent} from '@/lib/sanity/types';
import {NAV_ITEMS} from '@/lib/site';
import {ArchiveClient} from './ArchiveClient';
import styles from './page.module.css';

/* ─── Fallbacks ───────────────────────────────────────────────────────────── */

/** Copy and artwork used wherever the Sanity document leaves a field empty. */
const HERO_FALLBACK = {
	background: '/beyond-the-wall-case-study.jpg',
	eyebrow: 'Project Archive',
	title: 'The',
	titleAccent: 'Archive',
	copy: 'Competition entries, multi-angle build notes, and one-off display pieces from the studio archive.',
};

/** The Archived Work band's heading copy. */
const WORK_FALLBACK = {
	eyebrow: 'Selected Pieces',
	title: 'Archived Work',
	hint: 'Select any piece to read its build notes',
};

/**
 * The nine shipped pieces — grid card plus build-notes case study. Used when
 * Sanity supplies none; the `size` of each drives its span in the grid.
 */
const DEFAULT_PIECES: ArchivePieceContent[] = [
	{
		title: 'Beyond The Wall',
		tag: 'Spooky Spectacular · 2025',
		badge: 'Spooky Spectacular · 2025',
		meta: 'Multi-kit diorama · Hand-sculpted mud & resin water',
		size: 'feature',
		description:
			'I combined multiple 3D-printed and cast models with a hand-sculpted base to build this piece for the 2025 Spooky Spectacular contest at Red Claw Gaming.',
		paragraphs: [],
		quote:
			'“Combining different kits and sculpting the terrain from scratch lets you stage a scene that doesn’t exist out of the box.”',
		notes: [
			'Multi-kit 3D print & cast assembly',
			'Hand-sculpted mud base & resin water',
			'Gloss wet-effect glazes & warm OSL',
		],
		mainImageUrl: '/beyond-the-wall-case-study.jpg',
		mainImageAlt:
			'Beyond The Wall competition diorama showing a towering beast over a kneeling warrior in the rain',
		detailImages: [
			{
				imageUrl:
					'/gamecon-images/competition-models/Beyond-The-Wall/AMCP9201.jpg',
				alt: 'Close-up of the kneeling warrior clutching a glowing vial',
			},
			{
				imageUrl:
					'/gamecon-images/competition-models/Beyond-The-Wall/AMCP9205.jpg',
				alt: 'Macro detail of the beast’s clawed hand and weathered flesh glazing',
			},
		],
	},
	{
		title: 'Malenia, Blade of Miquella',
		tag: 'Elden Ring · Display Piece',
		badge: '',
		meta: 'Crimson wing glazing · Gilded NMM',
		size: 'square',
		description:
			'Built around layered crimson glazes on the wings and warm-to-cool gilded non-metallic metal across the prosthetic arm and blade.',
		paragraphs: [],
		quote:
			'“Large wings only read well up close if every feather cluster has its own value separation.”',
		notes: [
			'Layered crimson & burgundy wing glazing',
			'Gilded NMM prosthetic arm & hilt',
			'Custom rot-flower & butterfly basing',
		],
		mainImageUrl:
			'/gamecon-images/competition-models/Divine-Victory/AMCP3016-2.jpg',
		mainImageAlt:
			'Hand-painted Malenia, Blade of Miquella miniature with crimson wings and gilded prosthetic arm',
		detailImages: [],
	},
	{
		title: 'The High Priestess',
		tag: 'Competition Entry',
		badge: '',
		meta: 'Competition entry · Silk & gold',
		size: 'square',
		description:
			'A display-grade character study focused on deep crimson silk folds, ivory skin transitions, and high-contrast gold trim.',
		paragraphs: [],
		quote:
			'“Rich reds fall flat fast unless the shadows are pushed into cool plum and the highlights stay controlled.”',
		notes: [
			'Deep crimson silk & velvet shading',
			'Warm gold NMM filigree & staff',
			'Clean studio plinth presentation',
		],
		mainImageUrl: '/high-priestess.jpg',
		mainImageAlt:
			'Hand-painted High Priestess miniature in crimson and gold vestments',
		detailImages: [],
	},
	{
		title: 'Kirby Artisan Keycaps',
		tag: 'Artisan Keycaps',
		badge: '',
		meta: '',
		size: 'wide',
		description:
			'A small-batch set of hand-painted mechanical keycaps finished in durable matte varnish for daily desk use without losing soft pastel blends.',
		paragraphs: [],
		quote:
			'“Small-scale caps need crisp edge separation so the expressions stay readable at keyboard distance.”',
		notes: [
			'Airbrushed & hand-blended pastel gradients',
			'Fine-line facial & accessory detailing',
			'Durable matte archival clearcoat',
		],
		mainImageUrl: '/kirby-feature-image.jpg',
		mainImageAlt:
			'Hand-painted Kirby artisan mechanical keycaps on a dark slate backdrop',
		detailImages: [],
	},
	{
		title: 'Morrigan',
		tag: 'Red’s Choice Award',
		badge: 'Red’s Choice',
		meta: 'Competition entry · Red’s Choice award',
		size: 'portrait',
		description:
			'Painted as a single-figure competition entry and awarded the Red’s Choice medal, pairing cool slate feathers with warm leather and skin tones.',
		paragraphs: [],
		quote:
			'“Balancing cool shadow tones against warm skin and leather gives a single figure presence on the contest table.”',
		notes: [
			'Awarded Red’s Choice competition medal',
			'Feathered shoulder & crow contrast',
			'Custom forest floor display plinth',
		],
		mainImageUrl:
			'/gamecon-images/competition-models/Forever-Mine/AMCP5458.jpg',
		mainImageAlt:
			'Hand-painted Morrigan miniature displayed beside a competition medal',
		detailImages: [],
	},
	{
		title: 'Casca',
		tag: 'Contest Bust',
		badge: 'Contest Bust',
		meta: 'Display bust · Warm vs. cool NMM',
		size: 'portrait',
		description:
			'A directional lighting study on a display bust, pitting warm amber key light against cool steel-blue NMM reflections across the armor.',
		paragraphs: [],
		quote:
			'“Two competing light temperatures let the armor and cloak separate cleanly without relying on heavy outlines.”',
		notes: [
			'Warm amber vs. cool blue-teal NMM',
			'Textured crimson cloak highlights',
			'Matte skin & hair value control',
		],
		mainImageUrl: '/contest-models/Casca/Completed/casca-bust-front.jpg',
		mainImageAlt:
			'Hand-painted Casca bust with warm amber directional light and cool steel-blue NMM shadows',
		detailImages: [],
	},
	{
		title: 'Knight Survivor',
		tag: 'Contest Entry',
		badge: 'Contest Entry',
		meta: 'Competition model · Blue OSL & cloak',
		size: 'portrait',
		description:
			'Painted for competition with an oversized steel greatsword, weathered crimson cloak, and cool blue object-source lighting rising from the base flames.',
		paragraphs: [],
		quote:
			'“Ground-up OSL works best when the upper armor still respects the overhead key light.”',
		notes: [
			'Steel NMM greatsword & armor plates',
			'Blue OSL from sculpted base flames',
			'Weathered crimson cloak & leather straps',
		],
		mainImageUrl:
			'/gamecon-images/competition-models/Ork-Commando/AMCP6283.jpg',
		mainImageAlt:
			'Hand-painted Knight Survivor miniature with greatsword, crimson cloak, and blue OSL base flames',
		detailImages: [],
	},
	{
		title: 'Game Con Canada 2026',
		tag: 'Game Con Canada · 2026',
		badge: 'Game Con Canada · 2026',
		meta: 'Competition floor · Nameless Hero & display entries',
		size: 'landscape',
		description:
			'Display-grade entries painted for the competition floor, including Nameless Hero and custom-based display pieces built to hold up under judges’ lamps.',
		paragraphs: [],
		quote:
			'“Competition judging comes down to clean blends, readable contrast, and whether every surface looks intentional up close.”',
		notes: [
			'Nameless Hero torchlight OSL & ruin base',
			'Multi-entry competition floor showcase',
			'Built for close-range judged inspection',
		],
		mainImageUrl: '/display-feature-image.jpg',
		mainImageAlt:
			'Display-grade painted miniatures alongside Game Con Canada 2026 competition medals',
		detailImages: [
			{
				imageUrl:
					'/gamecon-images/competition-models/Nameless-Hero/AMCP7757.jpg',
				alt: 'Nameless Hero holding a flaming torch atop ruined stonework',
			},
		],
	},
	{
		title: '2B (YoRHa)',
		tag: 'Display Model',
		badge: 'Display Model',
		meta: 'Display model · Monochrome fabric & steel',
		size: 'landscape',
		description:
			'A monochrome study in black velvet, crisp white hair, and cool steel NMM set against a weathered stone plinth.',
		paragraphs: [],
		quote:
			'“Painting black and white without looking flat means building warmth into the shadows and cool light into the edges.”',
		notes: [
			'Matte black fabric & lace contrast',
			'Cool steel NMM sword & gauntlets',
			'Hand-weathered stone plinth base',
		],
		mainImageUrl: '/2b-feature-image.jpg',
		mainImageAlt: 'Hand-painted 2B display miniature on dark stone plinth',
		detailImages: [],
	},
];

/** The closing call-to-action copy and its two actions. */
const CTA_FALLBACK = {
	eyebrow: 'Commissions',
	title: 'Have a project in mind?',
	copy: 'I take on one-off display pieces, tabletop characters, and custom artisan objects in small batches. Share your concept and reference photos for a firm quote.',
	primary: {label: 'Request a Commission', href: '/commissions'},
	secondary: {label: 'Browse the Gallery', href: '/gallery'},
};

/* ─── Component ───────────────────────────────────────────────────────────── */

/**
 * Archive page — composition.
 *
 * The hero, the archived-work grid (and each piece's build-notes case study) and
 * the closing CTA all come from the `archivePage` singleton in Sanity. Every
 * field falls back to the designed default, so an unseeded or half-filled
 * document still renders the shipped page. The interactive grid and modal live
 * in the client boundary (`ArchiveClient`); the shared chrome (`<NavBar>`,
 * `<Hero>`, `<ContentBox>`, `<Footer>`) is reused as-is.
 */
export default async function ArchivePage() {
	const content = await getArchivePage();

	const pieces = content?.pieces?.length ? content.pieces : DEFAULT_PIECES;
	const ctaPrimary = content?.ctaPrimary ?? CTA_FALLBACK.primary;
	const ctaSecondary = content?.ctaSecondary ?? CTA_FALLBACK.secondary;

	return (
		<div className={styles.page}>
			{/* Shared slim navbar — same component as the other pages. */}
			<NavBar items={NAV_ITEMS} />

			<main className={styles.main}>
				{/* Shared left editorial banner, accent tail on the headline. */}
				<Hero
					background={content?.heroBackgroundUrl ?? HERO_FALLBACK.background}
					align='left'
					titleId='archive-title'
					eyebrow={content?.heroEyebrow ?? HERO_FALLBACK.eyebrow}
					title={
						<>
							{content?.heroTitle ?? HERO_FALLBACK.title}{' '}
							<span className={styles.accent}>
								{content?.heroTitleAccent ?? HERO_FALLBACK.titleAccent}
							</span>
						</>
					}
					copy={content?.heroCopy ?? HERO_FALLBACK.copy}
				/>

				<ArchiveClient
					eyebrow={content?.workEyebrow ?? WORK_FALLBACK.eyebrow}
					title={content?.workTitle ?? WORK_FALLBACK.title}
					hint={content?.workHint ?? WORK_FALLBACK.hint}
					pieces={pieces}
				/>

				{/* Closing CTA — the shared halo box, centred. */}
				<section className={styles.cta} aria-labelledby='archive-cta-title'>
					<ContentBox className={styles.ctaBox} accent='primary'>
						<div className={styles.ctaInner}>
							<span className={styles.ctaEyebrow}>
								{content?.ctaEyebrow ?? CTA_FALLBACK.eyebrow}
							</span>
							<h2 id='archive-cta-title' className={styles.ctaTitle}>
								{content?.ctaTitle ?? CTA_FALLBACK.title}
							</h2>
							<p className={styles.ctaCopy}>
								{content?.ctaCopy ?? CTA_FALLBACK.copy}
							</p>
							<div className={styles.ctaActions}>
								<ButtonLink href={ctaPrimary.href} variant='primary' size='lg'>
									{ctaPrimary.label}
								</ButtonLink>
								<ButtonLink
									href={ctaSecondary.href}
									variant='secondary'
									size='lg'
								>
									{ctaSecondary.label}
								</ButtonLink>
							</div>
						</div>
					</ContentBox>
				</section>
			</main>

			{/* Shared footer — same component as the other pages. */}
			<Footer />
		</div>
	);
}
