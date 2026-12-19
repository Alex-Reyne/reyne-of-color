import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import {ButtonLink} from '../Button';
import {CONTACT_EMAIL, NAV_ITEMS} from '@/lib/site';
import {NavBar} from './NavBar';

/**
 * The site's sticky navbar — logo mark, the section rail, and (below 700px) a
 * burger that opens the same links in a slide-down panel.
 *
 * The routes arrive via the `items` prop, so any page can supply its own rail;
 * the logo image, its link and the accessible label are overridable too. Extra
 * controls drop into the actions cell via `children`. Shrink the preview (or the
 * browser) below 700px to see the rail swap for the burger.
 *
 * The burger is a native `<details>`/`<summary>`, so it toggles with no
 * JavaScript — it opens on the first tap, before hydration has finished.
 */
const meta = {
	title: 'Components/NavBar',
	component: NavBar,
	tags: ['autodocs'],
	parameters: {
		layout: 'fullscreen',
		docs: {
			description: {
				component: [
					'Sticky navbar from `@/components/ui`. Routes come in through `items`.',
					'',
					'- **Desktop** — logo, centred rail built from `items`, and the burger cell.',
					'- **Mobile (≤700px)** — the rail collapses into a burger; tapping it',
					'  slides the same links down in a solid panel.',
					'- **Native toggle** — the burger is a `<summary>` inside a `<details>`,',
					'  so the browser opens the panel itself: the tap lands instantly, even',
					'  before React hydrates. `Escape` and a link tap close it again.',
					'- **Extensible** — the logo (`logoSrc`, `logoHref`, …) and the actions',
					'  cell (`children`) are overridable, so the bar fits any page.',
					'',
					'The bar is `position: sticky`, so page content always begins below it.',
				].join('\n'),
			},
		},
	},
	argTypes: {
		items: {
			control: 'object',
			description: 'The rail destinations, in order.',
			table: {category: 'Content'},
		},
		logoSrc: {
			control: 'text',
			description: 'Logo image source.',
			table: {category: 'Content'},
		},
		logoAlt: {
			control: 'text',
			description: 'Logo alt text.',
			table: {category: 'Content'},
		},
		logoHref: {
			control: 'text',
			description: 'Where the logo links.',
			table: {category: 'Content'},
		},
		logoAriaLabel: {
			control: 'text',
			description: 'Accessible name for the logo link.',
			table: {category: 'Content'},
		},
		children: {
			control: false,
			description: 'Extra controls rendered before the burger.',
			table: {category: 'Content'},
		},
	},
	args: {
		items: [...NAV_ITEMS],
	},
} satisfies Meta<typeof NavBar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The navbar as every page renders it, fed the site's `NAV_ITEMS`. */
export const Default: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'The shared rail. Resize below 700px to exercise the burger panel.',
			},
		},
	},
};

/** A page with its own, shorter rail — proving `items` is fully driven by props. */
export const CustomItems: Story = {
	args: {
		items: [
			{href: '/', label: 'Home'},
			{href: '/gallery', label: 'Gallery'},
			{href: '/shop', label: 'Shop'},
		],
	},
	parameters: {
		docs: {
			description: {
				story:
					'Pass any `items` array — order, labels and the muted `disabled` state all follow.',
			},
		},
	},
};

/** Extra controls in the actions cell via `children` — here a CTA button. */
export const WithActions: Story = {
	args: {
		items: [...NAV_ITEMS],
		children: (
			<ButtonLink href='/commissions' variant='primary' size='sm'>
				Commission
			</ButtonLink>
		),
	},
	parameters: {
		docs: {
			description: {
				story:
					'`children` renders in the actions cell, before the burger, so a page can add a CTA or toggle without forking the component.',
			},
		},
	},
};

/** A long rail — labels wrap-free thanks to `white-space: nowrap` on the rail. */
export const LongRail: Story = {
	args: {
		items: [
			{href: '/', label: 'Home'},
			{href: '/gallery', label: 'Gallery'},
			{href: '/commissions', label: 'Commissions'},
			{href: '/ledger', label: 'Ledger', disabled: true},
			{href: '/vault', label: 'Vault', disabled: true},
			{href: '/about', label: 'About'},
			{href: '/contact', label: 'Contact'},
		],
	},
	parameters: {
		docs: {
			description: {
				story:
					'Many destinations stress the rail spacing before it collapses into the burger.',
			},
		},
	},
};

/** A copy rail — clicking writes the address to the clipboard instead of navigating. */
export const WithCopyItem: Story = {
	args: {
		items: [
			{href: '/', label: 'Home'},
			{href: '/gallery', label: 'Gallery'},
			{label: 'Email', copy: CONTACT_EMAIL},
		],
	},
	parameters: {
		docs: {
			description: {
				story:
					'An item with `copy` renders a rail `<button>` (not a link) that copies the address and confirms with a tooltip. Omit `href` for it.',
			},
		},
	},
};


