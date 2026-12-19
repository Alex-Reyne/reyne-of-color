'use client';

import {useCallback, useEffect, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {Tooltip} from '../Tooltip';

export interface ClipboardProps {
	/** Text written to the clipboard on click — any string, not just an address. */
	text: string;
	/** Confirmation copy shown above the trigger after a copy. */
	copiedLabel?: string;
	/** Class for the click target — layout only, never a skin. */
	className?: string;
	/**
	 * The trigger to dress. `Clipboard` adds only behaviour — the clipboard
	 * write and the confirmation tooltip — so pass the element that already
	 * carries the look you want: a `<Button>` for a CTA, a rail `<button>` for
	 * the nav. It should be keyboard-operable, since the click lands here.
	 */
	children: ReactNode;
}

/** How long the confirmation bubble stays up, in ms. */
const CONFIRM_MS = 2000;

/**
 * Copy-to-clipboard wrapper.
 *
 * Adds behaviour only: a click writes `text` to the clipboard and confirms it
 * with a tooltip. It brings no look of its own — wrap whatever already reads
 * right (a `<Button>`, a rail `<button>`) and `Clipboard` only makes it copy.
 *
 * Generic by design: `text` is any string, so the same component serves the
 * contact address, a discount code, a share link, or anything else worth
 * copying. It replaced the old email-only `CopyEmail` and every `mailto:`
 * trigger on the site.
 */
export function Clipboard({
	text,
	copiedLabel = 'Copied to clipboard',
	className,
	children,
}: ClipboardProps) {
	const [copied, setCopied] = useState(false);
	const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

	const handleCopy = useCallback(() => {
		void copyText(text).then(ok => {
			if (!ok) return;
			setCopied(true);
			if (timeout.current) clearTimeout(timeout.current);
			timeout.current = setTimeout(() => setCopied(false), CONFIRM_MS);
		});
	}, [text]);

	// Drop a pending timer if the control unmounts mid-confirmation.
	useEffect(
		() => () => {
			if (timeout.current) clearTimeout(timeout.current);
		},
		[],
	);

	return (
		<Tooltip label={copiedLabel} placement='top' open={copied}>
			{/* A passive click target: the child stays the real control, so its own
			    keyboard focus and activation drive the copy through bubbling. */}
			<span className={className} onClick={handleCopy}>
				{children}
			</span>
		</Tooltip>
	);
}

/**
 * Write `text` to the clipboard. Uses the async Clipboard API where it exists
 * and falls back to a hidden textarea + `execCommand` for older browsers and
 * non-secure contexts. Resolves `false` when the copy could not be made, so the
 * confirmation is only shown when it actually happened.
 */
async function copyText(text: string): Promise<boolean> {
	try {
		if (navigator.clipboard?.writeText) {
			await navigator.clipboard.writeText(text);
			return true;
		}
	} catch {
		// Fall through to the legacy path below.
	}

	try {
		const field = document.createElement('textarea');
		field.value = text;
		field.setAttribute('readonly', '');
		field.style.position = 'fixed';
		field.style.top = '-9999px';
		document.body.appendChild(field);
		field.select();
		const ok = document.execCommand('copy');
		document.body.removeChild(field);
		return ok;
	} catch {
		return false;
	}
}
