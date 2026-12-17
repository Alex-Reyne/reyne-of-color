# Icons

Icons come from two Iconify collections, curated down to what the site uses.

| Set | Licence | Attribution | Role |
| --- | --- | --- | --- |
| **Lucide** (line art, 24px grid) | ISC | none required | The default. UI chrome, buttons, and fantasy glyphs that sit next to text. |
| **Game Icons** (solid, 512px grid) | **CC BY 3.0** | **required** | Flavour only — badges, section marks, tabletop accents. |

`@iconify/react` renders them; the collections are bundled as data, so there is
**no runtime call to the Iconify API**.

## Using them

```tsx
import {Card, Sword, CrossedSwords, Paintbrush} from '@/components/ui';

<Card variant='feature' icon={<Paintbrush />} title='The Masterclass' … />
<Card variant='feature' icon={<CrossedSwords />} title='Tabletop Gaming' … />
```

Named components are the default (`icons/index.tsx`) because they are typo-proof
and carry provenance. For a name that has no component yet, use the wrapper —
its `icon` prop autocompletes from the curated set:

```tsx
<Icon icon='lucide:anvil' size='2rem' strokeWidth={1.5} />
```

- `size` — square size, default `1.25rem`. Numbers are px.
- `strokeWidth` — line-art weight, default `1.5` (the mockups' thin line art).
  Pass `null` to keep the set's own weight of `2`. Solid sets ignore it.
- `label` — pass one for a meaningful icon (adds `role="img"` + accessible
  name); **omit it for decorative icons**, which then get `aria-hidden`. This is
  the default, and it is correct for every icon in a feature card (the title
  carries the meaning).

Colour is inherited: icons paint with `currentColor`, so they pick up the Card
icon slot's sand/salmon or whatever the surrounding text colour is.

## Adding an icon

1. Find the name on <https://icon-sets.iconify.design/> (e.g. `lucide:anvil`).
2. Add the bare name to the right list in `scripts/build-icons.mjs`.
3. `npm run icons:build` — it fails loudly on a typo and rewrites
   `icons/data.ts` (a generated file — never edit it by hand).
4. Export a named component from `icons/index.tsx`.

The generated `data.ts` is committed, so the build does not depend on the
generator having run; the `@iconify-json/*` packages are devDependencies.

## Attribution

Game Icons is CC BY 3.0, so the credit is a **shipping requirement**, not a
nicety. `ICON_CREDITS` (generated) is the single source of truth and the landing
page footer renders it:

> Icons made by Delapouite, Lorc and contributors. Available on game-icons.net (CC BY 3.0)

If those icons ever appear on a page without that footer, copy the credit line
along with them — and if you drop the fantasy set entirely, delete the credit
too (the footer renders only sets with a non-null `authors`).
