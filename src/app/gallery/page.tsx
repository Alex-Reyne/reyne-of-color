import {getGallery} from '@/lib/sanity/gallery';
import {GalleryClient} from './GalleryClient';

/**
 * Gallery page — composition.
 *
 * Categories, pieces and images all come from Sanity: standalone
 * `galleryCategory` / `galleryPiece` documents (with uploaded image assets) and
 * the `gallery` singleton for page copy (hero, count and closing CTA). The
 * interactive hero, grid, lightbox and prefetching live in the client boundary
 * (`GalleryClient`), leaving this file a Server Component that fetches and
 * resolves everything server-side.
 */
export default async function GalleryPage() {
	const gallery = await getGallery();

	return (
		<GalleryClient
			categories={gallery.categories}
			items={gallery.items}
			searchPlaceholder={gallery.searchPlaceholder}
			heroBackgroundUrl={gallery.heroBackgroundUrl}
			heroEyebrow={gallery.heroEyebrow}
			heroTitle={gallery.heroTitle}
			heroTitleAccent={gallery.heroTitleAccent}
			heroCopy={gallery.heroCopy}
			collectionCount={gallery.collectionCount}
			ctaEyebrow={gallery.ctaEyebrow}
			ctaTitle={gallery.ctaTitle}
			ctaCopy={gallery.ctaCopy}
			ctaPrimary={gallery.ctaPrimary}
			ctaSecondary={gallery.ctaSecondary}
		/>
	);
}
