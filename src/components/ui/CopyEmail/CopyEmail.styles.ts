'use client';

import styled from 'styled-components';

/**
 * The bare trigger used by `CopyEmail`'s `link` variant.
 *
 * A `<button>` carries UA chrome (its own font, padding, border and fill) that a
 * rail's `.link` skin does not clear, so we reset it here. The reset is wrapped
 * in `:where()`, which drops its specificity to zero — that way the placing
 * page's `.link` class still wins on colour, type and spacing, and the button
 * never fights the skin it is dressed in.
 */
export const StyledCopyLink = styled.button`
	:where(&) {
		margin: 0;
		padding: 0;
		border: 0;
		background: none;
		font: inherit;
		color: inherit;
		line-height: inherit;
		text-align: inherit;
		cursor: pointer;
		-webkit-appearance: none;
		appearance: none;
	}
`;
