'use client';

import type {ButtonHTMLAttributes, ReactNode} from 'react';
import type {LinkProps} from 'next/link';
import {StyledButton, StyledButtonLink} from './Button.styles';
import type {ButtonSize, ButtonVariant} from './Button.styles';

export type {ButtonSize, ButtonVariant} from './Button.styles';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	/** Filled oxblood (`primary`) or outlined hairline (`secondary`). */
	variant?: ButtonVariant;
	/** `sm` header CTA · `md` default · `lg` hero CTA. */
	size?: ButtonSize;
}

/** Renders a Next.js <Link> styled as a button — keeps client-side navigation. */
export interface ButtonLinkProps extends LinkProps {
	/** Filled oxblood (`primary`) or outlined hairline (`secondary`). */
	variant?: ButtonVariant;
	/** `sm` header CTA · `md` default · `lg` hero CTA. */
	size?: ButtonSize;
	children?: ReactNode;
}

export function Button({variant = 'primary', size = 'md', ...rest}: ButtonProps) {
	return <StyledButton $variant={variant} $size={size} {...rest} />;
}

export function ButtonLink({
	variant = 'primary',
	size = 'md',
	...rest
}: ButtonLinkProps) {
	return <StyledButtonLink $variant={variant} $size={size} {...rest} />;
}
