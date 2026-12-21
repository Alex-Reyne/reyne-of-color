# Commit Message + PR Description

Turn the current **staged** changes into a copy-paste conventional commit message and a markdown PR description. Follow `.cline/skills/commit-pr/SKILL.md`.

1. Run `git diff --staged --stat` and read the staged diff (skip lockfiles/binaries). If nothing is staged, stop and tell the user to `git add`.
2. Infer the type (`feat` / `fix` / `refactor` / `chore` / `style`) and scope from the dominant path. Mirror existing history: `feat(gallery): …`, `fix: …`.
3. Output two fenced blocks, no narration between them:
   - `### Commit message` — a `bash` block with the full message (imperative, ≤ 72-char subject, optional tight bullet body).
   - `### PR description` — a `markdown` block with these sections filled in: **Summary**, **What's Included** (bullets grouped by area), **Notes** (omit if none), **Testing** (checklist), **Screenshots** (placeholder or delete).
4. Never commit, stage, or push — the user copies the text. End with at most one short question.
