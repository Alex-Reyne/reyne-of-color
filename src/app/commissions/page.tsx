import {getCommissionsPage} from '@/lib/sanity/commissionsPage';
import {CommissionsClient} from './CommissionsClient';

/**
 * Commissions page — composition.
 *
 * Hero copy, the pricing tiers, the two scope lists, the process steps and the
 * closing request CTA all come from the `commissionsPage` singleton in Sanity.
 * Every field falls back to the designed default, so an unseeded or half-filled
 * document still renders the shipped page. The interactive pieces
 * (scroll-to-request, back-to-top) live in the client boundary
 * (`CommissionsClient`), leaving this file a Server Component that fetches and
 * resolves everything server-side.
 */
export default async function CommissionsPage() {
	const content = await getCommissionsPage();

	return <CommissionsClient content={content} />;
}
