import {Commissions, Footer, Header, Hero, SelectedWork} from './sections';

/**
 * Landing page — composition only.
 *
 * Each band lives in its own file under `src/app/sections` (with its own CSS
 * module), so copy and layout can be edited without wading through the rest of
 * the page. Add or reorder a band here; edit its content there.
 */
export default function LandingPage() {
	return (
		<>
			<Header />

			<main>
				<Hero />
				<SelectedWork />
				<Commissions />
			</main>

			<Footer />
		</>
	);
}
