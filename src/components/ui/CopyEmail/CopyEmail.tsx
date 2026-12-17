'use client';

import {useCallback, useEffect, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {Button} from '../Button';
import type {ButtonSize, ButtonVariant} from '../Button';
import {Tooltip} from '../Tooltip';
import {StyledCopyLink} from './CopyEmail.styles';

/** `link` wears the placing page's rail skin; the rest reuse the Button look. */
export type CopyEmailVariant = ButtonVariant | 'link';

export interface CopyEmailProps {
	/** Address written to the clipboard on click. */
	email: string;
	/** `primary` / `secondary` reuse the Button look; `link` is a bare trigger. */
	variant?: CopyEmailVariant;
	/** Button height — ignored by the `link` variant. */
	size?: ButtonSize;
	/** Confirmation copy shown above the trigger after a copy. */
	copiedLabel?: string;
	/** Passed to the trigger — the rail / header skin lives here. */
	className?: string;
	children: ReactNode;
}

/** How long the confirmation bubble stays up, in ms. */
const CONFIRM_MS = 2000;

/**
 * Copy-to-clipboard control.
 *
 * Replaces the old `mailto:` triggers: a click writes the address to the
 * clipboard and confirms it with a tooltip, so the visitor keeps their place on
 * the page instead of being bounced into a mail client they may not have set up.
 *
 * `variant='link'` renders a reset `<button>` so it can wear a rail's `.link`
 * skin; `primary` / `secondary` reuse the `<Button>` look for the lead CTAs.
 */
export function CopyEmail({
	email,
	variant = 'primary',
	size = 'md',
	copiedLabel = 'Email copied to clipboard',
	className,
	children,
}: CopyEmailProps) {
	const [copied, setCopied] = useState(false);
	const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

	const handleCopy = useCallback(() => {
		void copyText(email).then(ok => {
			if (!ok) return;
			setCopied(true);
			if (timeout.current) clearTimeout(timeout.current);
			timeout.current = setTimeout(() => setCopied(false), CONFIRM_MS);
		});
	}, [email]);

	// Drop a pending timer if the control unmounts mid-confirmation.
	useEffect(
		() => () => {
			if (timeout.current) clearTimeout(timeout.current);
		},
		[],
	);

	return (
		<Tooltip label={copiedLabel} placement='top' open={copied}>
			{variant === 'link' ? (
				<StyledCopyLink type='button' className={className} onClick={handleCopy}>
					{children}
				</StyledCopyLink>
			) : (
				<Button
					type='button'
					variant={variant}
					size={size}
					className={className}
					onClick={handleCopy}
				>
					{children}
				</Button>
			)}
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
