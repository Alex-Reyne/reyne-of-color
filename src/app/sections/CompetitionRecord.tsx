import type {ReactNode} from 'react';
import {
	ButtonLink,
	CrestedHelmet,
	Crown,
	Gem,
	SectionHead,
	Sparkles,
} from '@/components/ui';
import type {
	AwardIcon,
	AwardItemContent,
	CompetitionRecordContent,
} from '@/lib/sanity/types';
import styles from './CompetitionRecord.module.css';

/** Sanity emblem keys mapped to the Game Icons silhouettes the band renders. */
const AWARD_ICONS: Record<AwardIcon, ReactNode> = {
	crown: <Crown />,
	crest: <CrestedHelmet />,
	sparkles: <Sparkles />,
	gem: <Gem />,
};

/** Shipped awards — used when Sanity supplies none. */
const DEFAULT_AWARDS: AwardItemContent[] = [
	{
		icon: 'crown',
		label: 'Red Claw · 2024–2026',
		title: '3× Red’s Choice Winner',
		copy: 'Best in Show for Morrigan & Ork Kommando, plus 2nd Place for the Forever Mine diorama at Red Claw Gaming.',
	},
	{
		icon: 'crest',
		label: 'GameCon Canada · June 2026',
		title: 'Bronze & Silver Medals',
		copy: 'Awarded Bronze and Silver in the Single and Large Miniature categories for Android Monk & Nameless Hero.',
	},
	{
		icon: 'sparkles',
		label: 'NomNom Figures · Feb 2025',
		title: 'Featured Chibi Champ',
		copy: 'Leafeon selected as the Chibi Champ feature in NomNom Figures’ inaugural monthly magazine.',
	},
];

export interface CompetitionRecordProps {
	/** Band content from Sanity; any missing field falls back to the designed default. */
	content?: Partial<CompetitionRecordContent> | null;
}

/**
 * Landing band — the competition record strip.
 *
 * A row of awards (emblem, label, headline, copy) under the band's heading, with
 * a link through to the full showcase. Copy and awards come from Sanity; each
 * field falls back to the shipped default, so a half-filled block still renders.
 * The award cards are band-local markup rather than a `Card` variant — their
 * emblem sits inline with the label, which the `feature` card's icon-then-title
 * order cannot express.
 */
export function CompetitionRecord({content}: CompetitionRecordProps) {
	const awards = content?.awards?.length ? content.awards : DEFAULT_AWARDS;

	return (
		<section className={styles.record} aria-labelledby='competition-record'>
			<div className={styles.headRow}>
				<SectionHead
					id='competition-record'
					eyebrow={content?.eyebrow ?? 'Competition Record'}
					title={content?.headline ?? 'Judged & Awarded'}
					copy=''
				/>
				<ButtonLink
					href={content?.ctaHref ?? '/studio'}
					variant='secondary'
					size='sm'
				>
					{content?.ctaLabel ?? 'View Full Showcase'}
					<span aria-hidden='true'>→</span>
				</ButtonLink>
			</div>

			<div className={styles.awards}>
				{awards.map(award => (
					<article key={award.title} className={styles.award}>
						<div className={styles.awardTop}>
							<span className={styles.awardLabel}>{award.label}</span>
							{award.icon ? (
								<span className={styles.awardIcon} aria-hidden='true'>
									{AWARD_ICONS[award.icon]}
								</span>
							) : null}
						</div>
						<h3 className={styles.awardTitle}>{award.title}</h3>
						<p className={styles.awardCopy}>{award.copy}</p>
						<span className={styles.awardRule} aria-hidden='true' />
					</article>
				))}
			</div>
		</section>
	);
}
