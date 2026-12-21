/**
 * Page-scroll lock shared by every Modal instance.
 *
 * Ref-counted, so several dialogs can be open at once without the first one to
 * close releasing the page while a sibling is still up. Tracking *holders*
 * rather than each modal stashing and restoring the `overflow` it found is what
 * makes the lock safe across mounts — there is no saved value to go stale.
 *
 * `enabled` exists for the Storybook preview: its docs page mounts every Modal
 * story at once, so locking the *document* there would freeze the whole docs
 * page. The preview clears the lock in docs; the app never touches the flag.
 *
 * Both `overflow` writes go through `setProperty` / `removeProperty` so we
 * never leave an empty inline value behind for the cascade to trip over.
 */
let openCount = 0;
let enabled = true;

function setLocked(locked: boolean) {
	const htmlStyle = document.documentElement.style;
	const bodyStyle = document.body.style;
	if (locked) {
		// Freeze both <html> and <body>: the app shell's `overflow-x: clip`
		// (globals.css) stops <body>'s overflow from propagating to the
		// viewport, so locking body alone would leave the page scrollable.
		htmlStyle.setProperty('overflow', 'hidden');
		bodyStyle.setProperty('overflow', 'hidden');
	} else {
		htmlStyle.removeProperty('overflow');
		bodyStyle.removeProperty('overflow');
	}
}

/**
 * Turn the lock on/off wholesale and release anything currently held. Called
 * once per story render by the preview, it both disables the lock in docs and
 * heals any value a previous story left behind. The app never calls it.
 */
export function setScrollLockEnabled(next: boolean) {
	enabled = next;
	openCount = 0;
	if (typeof document !== 'undefined') setLocked(false);
}

export function lockPageScroll() {
	if (!enabled) return;
	openCount += 1;
	if (openCount === 1) setLocked(true);
}

export function unlockPageScroll() {
	if (!enabled) return;
	openCount = Math.max(0, openCount - 1);
	if (openCount === 0) setLocked(false);
}
