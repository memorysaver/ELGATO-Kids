# Project Memory — ELGATO-Kids — Lessons Learned

Per-session retrospective memory for ELGATO-Kids. Raw captures live in dated subfolders below; this file is the curated entry point for the lesson-learned subsystem. Other subsystems under `project-memory/` (decisions, glossaries, etc.) live as sibling folders and are indexed by the same qmd collection.

## How to query

```bash
qmd query "<natural question>" -c ELGATO-Kids-memory
qmd search "<keywords>"        -c ELGATO-Kids-memory
# Fallback when qmd is unavailable:
rg -i "<pattern>" project-memory/lesson-learned/
```

## Running Themes
<!-- Hand-curated on wrap-up. Each entry: theme → 1-2 sentences → links to source sessions.
     Keep this short. Promote patterns only after 2+ sessions show them. -->

## Session Log

| Date | Session | Mission | Outcome | Key takeaway |
| ---- | ------- | ------- | ------- | ------------ |
| 2026-05-01 | [session-2310-validate-stream-deck-setup](./2026-05-01/session-2310-validate-stream-deck-setup.md) | validate stream deck setup | success | For official Elgato Stream Deck plugin development, install both `@elgato/cli` and Stream Deck desktop App; the CLI alone does not directly drive the physical device. |
| 2026-05-01 | [session-2331-build-kids-button-framework](./2026-05-01/session-2331-build-kids-button-framework.md) | build kids button framework | success | For a 6-key Stream Deck Mini game controller, six fixed actions are the simplest v1 setup: the user drags each action once, then the plugin owns dynamic labels and behavior. |
| 2026-05-01 | [session-2343-bundle-stream-deck-mini-profile](./2026-05-01/session-2343-bundle-stream-deck-mini-profile.md) | bundle stream deck mini profile | success | To avoid manual Stream Deck key placement for future users, bundle a `.streamDeckProfile` and register it in manifest `Profiles`. |
| 2026-05-01 | [session-2348-document-agent-memory-practice](./2026-05-01/session-2348-document-agent-memory-practice.md) | document agent memory practice | success | Future agents should treat project-memory as part of normal workflow for ELGATO Kids, not as an optional end-of-session afterthought. |
| 2026-05-01 | [session-2355-install-sprite-forge-skills](./2026-05-01/session-2355-install-sprite-forge-skills.md) | install sprite forge skills | partial | For this project, canonical skills means `skills/` as source of truth plus both `.claude/skills -> ../skills` and `.agents/skills -> ../skills`. |
