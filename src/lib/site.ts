/**
 * Site-wide constants.
 *
 * The contact address is referenced from more than one surface (the footer
 * rail, the two page headers and both lead CTAs). Keeping it here means a
 * correction is made once — a typo pasted into five copies would silently send
 * commission enquiries nowhere.
 */
export const CONTACT_EMAIL = 'creativereyne@gmail.com';

/**
 * The top-level routes, in rail order. `disabled` marks a destination that is
 * not built yet — the rail renders it muted with the under-construction tooltip
 * instead of a dead link.
 *
 * Both pages feed this to `<NavBar items={NAV_ITEMS} />`, so adding or
 * reordering a destination happens once, here.
 */
export const NAV_ITEMS = [
	{href: '/', label: 'Home', disabled: false},
	{href: '/studio', label: 'Studio', disabled: false},
	{href: '/gallery', label: 'Gallery', disabled: false},
	{href: '/commissions', label: 'Commissions', disabled: false},
	{href: '/archive', label: 'Archive', disabled: false},
] as const;
