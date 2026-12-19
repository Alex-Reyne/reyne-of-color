import {ButtonLink, Footer, Hero, NavBar} from '@/components/ui';
import {NAV_ITEMS} from '@/lib/site';
import {Commissions, SelectedWork} from './sections';

/**
 * Landing page — composition.
 *
 * Each band lives in its own file under `src/app/sections` (with its own CSS
 * module), so copy and layout can be edited without wading through the rest of
 * the page. The hero is the shared <Hero> from the UI library, so its
 * Home-specific copy is supplied here as props; add or reorder a band here,
 * edit its content there.
 */
export default function LandingPage() {
	return (
		<>
			<NavBar items={NAV_ITEMS} />

			<main>
				<Hero
					background='/high-priestess.jpg'
					align='center'
					accentTitle
					title={
						<>
							Magic and Might,
							<br /> Painted to Life.
						</>
					}
					copy='Commission a custom piece, or browse the gallery of finished models by Alexander Reyne.'
					actions={
						<>
							<ButtonLink href='/gallery' variant='secondary' size='lg'>
								View the Gallery
							</ButtonLink>
							<ButtonLink href='/commissions' variant='primary' size='lg'>
								Request a Commission
							</ButtonLink>
						</>
					}
				/>
				<SelectedWork />
				<Commissions />
			</main>

			<Footer />
		</>
	);
}
