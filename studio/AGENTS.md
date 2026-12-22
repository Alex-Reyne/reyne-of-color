# AGENTS.md

Guidance for AI coding agents working in this repository.

## Unclaimed projects (created with `sanity new`)

If `.env.local` contains `SANITY_AUTH_TOKEN` for an unclaimed project, the project has no owner account yet and expires 72 hours after creation:

- Do not offer `npx sanity@latest mcp configure` or `npx sanity deploy` yet — both require claiming first. Ask the user to open the claim link (recover it with `npx sanity@latest projects unclaimed --project <projectId>` if needed).
- Run CLI commands from this Studio folder (for example `npx sanity@latest documents create seed.json` and `npx sanity@latest documents query`). Keep `SANITY_AUTH_TOKEN` out of git and frontend env files.

## Sanity MCP

Before Sanity work, check whether Sanity MCP tools are available. If they aren't, offer the user `npx sanity@latest mcp configure`. It detects their editor and adds the Sanity MCP server; they sign in from the editor the first time it connects. Ask before running it.

## Agent Boundaries

- **Validation, deploys, and builds are user-triggered.** Do not run `npx sanity@latest schemas validate`, `npx sanity schemas deploy`, `npx sanity deploy`, `npm run build`, `npm run build-storybook`, `npx tsc --noEmit`, or `npm run lint` unless the user explicitly asks.
- Report the exact command the user should run instead of running it yourself.
