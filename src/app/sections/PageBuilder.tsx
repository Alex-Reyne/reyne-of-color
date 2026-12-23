import {ButtonLink, Card, Notification, SectionHead} from '@/components/ui';
import type {
	GalleryCategoryContent,
	GalleryItemContent,
	PageBuilderBlock,
} from '@/lib/sanity/types';
import {Commissions, TIER_ICONS} from './Commissions';
import {CompetitionRecord} from './CompetitionRecord';
import {SelectedWork} from './SelectedWork';
import styles from './PageBuilder.module.css';

export interface PageBuilderProps {
	/** The ordered page-body blocks from Sanity; a block switched off is skipped. */
	blocks?: PageBuilderBlock[] | null;
	/** Resolved gallery pieces, so the Selected Work band can open a set lightbox. */
	galleryItems?: GalleryItemContent[];
	/** Gallery categories, so the band's lightbox can label a set's tag. */
	galleryCategories?: GalleryCategoryContent[];
}

/**
 * Renders the homepage's flexible body.
 *
 * Composite bands (Selected Work, Commissions) bring their own layout; the atomic
 * blocks added through the Studio's page builder — heading, CTA, note, feature
 * cards — are placed here in the shared site rhythm. Dragging a block in the
 * Studio reorders this list; switching one off drops it.
 */
export function PageBuilder({blocks, galleryItems, galleryCategories}: PageBuilderProps) {
	if (!blocks?.length) return null;

	return (
		<>
			{blocks.map(block => {
				if (block.enabled === false) return null;

				switch (block._type) {
					case 'selectedWork':
						return (
							<SelectedWork
								key={block._key}
								content={block}
								galleryItems={galleryItems}
								galleryCategories={galleryCategories}
							/>
						);

					case 'commissions':
						return <Commissions key={block._key} content={block} />;

					case 'competitionRecord':
						return <CompetitionRecord key={block._key} content={block} />;

					case 'sectionHead': {
						if (!block.eyebrow && !block.headline && !block.copy) return null;
						const id = `section-${block._key}`;
						return (
							<section key={block._key} className={styles.block} aria-labelledby={id}>
								<SectionHead
									id={id}
									eyebrow={block.eyebrow ?? ''}
									title={block.headline ?? ''}
									copy={block.copy ?? ''}
								/>
							</section>
						);
					}

					case 'ctaButton':
						return (
							<div key={block._key} className={styles.block}>
								<div className={styles.ctaRow}>
									<ButtonLink
										href={block.href ?? '/'}
										variant={block.variant === 'secondary' ? 'secondary' : 'primary'}
										size='lg'
									>
										{block.label ?? 'Learn more'}
									</ButtonLink>
								</div>
							</div>
						);

					case 'notificationBlock':
						return (
							<div key={block._key} className={styles.block}>
								<Notification label={block.label} className={styles.note}>
									{block.text}
								</Notification>
							</div>
						);

					case 'featureCards': {
						const cards = block.cards ?? [];
						if (!cards.length) return null;
						return (
							<div key={block._key} className={styles.block}>
								<div className={styles.featureRow}>
									{cards.map((card, index) => {
										// The middle card carries the raised surface and salmon accent.
										const emphasised = index === 1;
										return (
											<Card
												key={card.title}
												variant='feature'
												emphasis={emphasised}
												accent={emphasised ? 'accent' : 'primary'}
												icon={card.icon ? TIER_ICONS[card.icon] : undefined}
												title={card.title}
												description={card.description}
												meta={card.startingPrice ? `from ${card.startingPrice} CAD` : undefined}
											/>
										);
									})}
								</div>
							</div>
						);
					}

					default:
						return null;
				}
			})}
		</>
	);
}