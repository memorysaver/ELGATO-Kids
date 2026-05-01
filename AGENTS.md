# Agent Instructions

## Project Memory

Use the `project-memory` skill continuously throughout this project.

Capture meaningful exploration and development work in `project-memory/`, including:

- hardware and Stream Deck SDK validation results
- implementation decisions and tradeoffs
- failed approaches, blockers, and debugging notes
- architecture changes for the Stream Deck plugin, profile bundling, bridge, and Three.js game
- session wrap-ups when a milestone is completed or the conversation is about to shift

When starting a substantive new task, create or continue a project-memory session. When finishing a milestone, update the lesson file, refresh the project-memory indexes, and run the qmd refresh workflow when available.

The project-memory Markdown files are the source of truth and should be committed with the code. qmd indexes are local, regenerable search artifacts and should not be committed.

## Canonical Skills

This project uses the canonical skills layout:

- `skills/` is the project-local skills source of truth.
- `.claude/skills` must remain a symlink to `../skills`.
- `.agents/skills` must remain a symlink to `../skills`.
- `AGENTS.md` is the canonical agent guide.
- `CLAUDE.md` should contain only `@AGENTS.md`.

Project-local Python skill dependencies are managed with uv through `skills/pyproject.toml`. Run skill helper scripts with `uv run --project skills -- python ...` and do not install those dependencies globally with `pip`.

## Local Search

Use `mgrep` for local repository search whenever possible. Prefer specific natural-language queries over short keyword-only searches.

## Project Language

Use English for project-facing documentation, code comments, commit messages, and project-memory entries unless a user explicitly requests otherwise.
