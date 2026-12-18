/**
 * Landing-page sections — one file per band of `src/app/page.tsx`.
 *
 *   <Header />        sticky navbar (logo, rail, inquire CTA)
 *   <Hero />          full-bleed headline + lead CTAs
 *   <SelectedWork />  recent pieces, plus the gallery teaser
 *   <Commissions />   the three services and the scope note
 *   <Footer />        contact rail, copyright, icon credits
 *
 * Each section ships its own CSS module next to it, so a change to one band
 * never means scrolling another's markup or hunting a shared stylesheet. Two
 * pieces are shared rather than duplicated: `NavLink` (header + footer rails)
 * and `SectionHead` (the work + commissions headers).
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
export * from './Footer';
export * from './Header';
export * from './Hero';
export * from './NavLink';
export * from './SectionHead';
export * from './SelectedWork';
