---
name: commit-pr
description: Generate a ready-to-paste conventional commit message and a markdown PR description from the currently staged git changes (Reyne of Color). Use when asked to write a commit message, PR summary, or PR description for staged changes.
---

# Commit Message + PR Description

Read the staged changes, then emit **one** conventional commit message, **one** markdown PR description, and **one** ready-to-run `git commit` command. Output all three as fenced code blocks so they can be copy/pasted. **Never execute the commit, stage anything, or push** — the user runs the command themselves.

## 1. Read the staged changes

Run these, in order, and read all of the output:

```bash
git diff --staged --stat
git diff --staged --src-prefix=a/ --dst-prefix=b/ -- ':!*.lock' ':!package-lock.json'
```

If the diff is very large, summarize per file rather than dumping every hunk. If there is nothing staged, say so and stop (suggest `git add`).

## 2. Classify the change

Infer the **type** from the substance of the diff:

| Type       | Use when                                               |
| ---------- | ------------------------------------------------------ |
| `feat`     | New capability, component, page, schema, or block      |
| `fix`      | Corrects broken behaviour                              |
| `refactor` | Restructure with no behaviour change                   |
| `chore`    | Tooling, deps, config, docs, migrations scaffolding    |
| `style`    | Formatting only                                        |

Infer the **scope** from the dominant path. This repo's scopes: `gallery`, `ui`, `homepage`, `sanity`, `commissions`, `sections`, `theme`, `storybook`. Omit the scope only when the change spans many areas.

Mirror the existing history: `feat(gallery): …`, `feat: add ContentBox and ThumbnailStrip primitives`, `fix: …`.

## 3. Write the commit message

- One line: `<type>(<scope>): <imperative summary>` — imperative mood, lower-case, no trailing period, ≤ 72 chars.
- If the change is broad enough to need it, append a body (blank line, then bullets explaining the _why_ and grouping areas). Keep bullets tight; no fluff.

## 4. Write the PR description

Use exactly this markdown structure (fill in real content — never leave the angle-bracket placeholders):

````markdown
## Summary

<1–2 sentences: what this PR does and why, in plain language.>

## What's Included

- **<Area>** — <what changed>. (group by area: UI components, pages, Sanity schema/migrations, data layer, config)
- …

## Notes

- <any migration steps, env vars, or breaking changes; omit the section if none>

## Testing

- [ ] <concrete manual check tied to this change>
- [ ] Storybook renders affected components without errors
- [ ] Build + typecheck pass

## Screenshots

<Add before/after images for visual changes, or delete this section.>
````

Group "What's Included" bullets by area, top-to-bottom in importance. Reference new UI primitives by name, new Sanity schema/types by name, and pages by route.

## 5. Commit command

Emit a ready-to-run commit command using a heredoc so the subject and body stay intact. **Do not run it** — output it for the user to paste:

```bash
git commit -F - <<'EOF'
<full commit message — subject line, blank line, then body bullets>
EOF
```

Note that it must be run from the repo root after `git add`. Never push.

## 6. Output

Present the three fenced blocks in this order, each preceded by a one-line heading:

1. `### Commit message` — a `bash` block containing the full message.
2. `### PR description` — a `markdown` block containing the description body only.
3. `### Commit command` — a `bash` block containing the ready-to-run `git commit -F - <<'EOF' … EOF` command.

Skip narration between blocks; the user wants to copy/paste fast. End with at most one short question (e.g. confirm the inferred type/scope).
