# Add an Icon

Follow `src/components/ui/icons/README.md`.

1. Find the Iconify ID (e.g., `lucide:anvil`) in `lucide` (UI chrome/line art) or `game-icons` (solid flavor, CC BY 3.0).
2. Add the bare name to the matching list in `scripts/build-icons.mjs`.
3. Run `npm run icons:build` to regenerate `src/components/ui/icons/data.ts` (fails loudly on typos).
4. Export a named component from `src/components/ui/icons/index.tsx`.
5. If a `game-icons` icon is used on a page, ensure the footer credit (`ICON_CREDITS`) renders on that page for CC BY 3.0 compliance.
