# Add a New Page Connected to Sanity

Follow `05-sanity.md` conventions.

1. **Confirm the page name, route, and content model.**
   - Singleton (like Homepage) or collection (like Blog posts)?
   - Which existing UI components will it compose?

2. **Create the document schema** in `studio/schemaTypes/<name>.ts`:
   - Singleton: `defineType({name, title, type: 'document', fields: […]})`.
   - Collection: same, plus `slug` + preview fields.
   - For a flexible body, reuse the page-builder array type:
     ```ts
     defineField({name: 'sections', title: 'Page sections', type: 'pageBuilder'})
     ```

3. **Register it** in `studio/schemaTypes/index.ts`. For a singleton, also add it to `sanity.config.ts` structure (mirror the Homepage `listItem`).

4. **Create a data-layer file** `src/lib/sanity/<name>.ts`:
   - `defineQuery` from `next-sanity`; project fields explicitly (never `...`).
   - Define a `Content` interface (nullable fields; a `sections` array if using the page builder).
   - Define `Raw*` interfaces for the GROQ return shape.
   - Write `get<Name>()` that fetches, transforms, and returns typed content.
   - Use `fetchOptions` — `cache: 'no-store'` in dev, `{next: {revalidate}}` in production.

5. **Create the page** `src/app/<route>/page.tsx` (async Server Component):
   - `const data = await get<Name>()`.
   - Destructure with `??` fallbacks so the page never renders empty.
   - Page-builder pages: `<PageBuilder blocks={data?.sections} />`.
   - Fixed-layout pages: compose UI primitives with content props.

6. **Add any shared types** to `src/lib/sanity/types.ts` (keep it dependency-free).

7. **Add a page-builder block** (if the new page needs one): follow the "Adding a New Atomic Block" steps in `05-sanity.md`.

8. **Validate the schema:** `cd studio && npx sanity@latest schemas validate`.

9. **Seed a starter document** (recommended): write `seed.json` with a document array, run `npx sanity@latest documents create seed.json` from `studio/`, then delete the seed file.

10. **Add the production CORS origin** if the page is public: `cd studio && npx sanity cors add https://www.reyneofcolor.com --credentials`.
