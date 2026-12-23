/**
 * Landing-page sections — one file per band of `src/app/page.tsx`.
 *
 *   <SelectedWork />  recent pieces, plus the gallery teaser
 *   <CompetitionRecord />  the "Judged & Awarded" award strip
 *   <Commissions />   the three services and the scope note
 *
 * Each band ships its own CSS module next to it, so a change to one band never
 * means scrolling another's markup or hunting a shared stylesheet. The page
 * chrome and shared pieces now live in the UI library (`@/components/ui`):
 * `<NavBar>`, `<Footer>`, `<Hero>`, `<NavLink>` and `<SectionHead>`.
 *
 * The Iron & Ichor treatment these styles implement — near-black surfaces,
 * oxblood red CTAs, salmon accents, serif headlines over a sans body — mirrors
 * src/components/theme/theme.ts, whose values are exposed as the CSS custom
 * properties declared in src/app/globals.css, so the page and the
 * styled-components library stay in sync.
 *
 * Like the page that composes them, these are Server Components: the client
 * pieces they render (<Button>, <Card>, <Notification>) declare their own
 * `'use client'` boundary.
 */
export * from './Commissions';
export * from './CompetitionRecord';
export * from './PageBuilder';
export * from './SelectedWork';
