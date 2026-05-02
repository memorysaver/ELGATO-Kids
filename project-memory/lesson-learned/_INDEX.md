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

- **Stream Deck App owns placement; plugin owns behavior.** The durable setup is six fixed actions plus an optional bundled profile; after keys are placed, runtime behavior should be driven from plugin code with `setTitle()`, `setImage()`, settings, and future bridge events. Sources: [button framework](./2026-05-01/session-2331-build-kids-button-framework.md), [bundled profile](./2026-05-01/session-2343-bundle-stream-deck-mini-profile.md), [train button animation](./2026-05-02/session-0017-animate-train-button-one.md).
- **Dynamic button art is frame-based, not video-based.** For small hardware keys, treat animation as low-frequency image swaps: bundle PNG frames inside `.sdPlugin`, include `@2x` variants for manifest images, and pause idle loops while press feedback is running. Sources: [train press animation](./2026-05-02/session-0017-animate-train-button-one.md), [idle blink loop](./2026-05-02/session-0024-add-idle-train-blink.md).
- **The bridge should stay renderer-independent.** The browser game can move from Three.js to Phaser without changing the Stream Deck event path if the plugin speaks simple WebSocket button events and view updates. Sources: [button framework](./2026-05-01/session-2331-build-kids-button-framework.md), [number train MVP](./2026-05-02/session-0040-build-number-train-mvp.md).
- **Project-local skills should be reproducible.** Installed skills live in `skills/`, `.claude/skills` and `.agents/skills` are symlinks, and Python processors run through `uv --project skills` with `skills/uv.lock` committed while `skills/.venv/` stays ignored. Sources: [sprite forge install](./2026-05-01/session-2355-install-sprite-forge-skills.md), [uv sprite verification](./2026-05-02/session-0014-verify-sprite-skill-uv.md).
- **Project-memory is part of the development loop.** Hardware validation, CLI learnings, asset-pipeline quirks, and user steering should be captured immediately because these details are otherwise hard to reconstruct from code alone. Sources: [memory practice](./2026-05-01/session-2348-document-agent-memory-practice.md), [uv sprite verification](./2026-05-02/session-0014-verify-sprite-skill-uv.md), [idle blink loop](./2026-05-02/session-0024-add-idle-train-blink.md).

## Session Log

| Date | Session | Mission | Outcome | Key takeaway |
| ---- | ------- | ------- | ------- | ------------ |
| 2026-05-01 | [session-2310-validate-stream-deck-setup](./2026-05-01/session-2310-validate-stream-deck-setup.md) | validate stream deck setup | success | For official Elgato Stream Deck plugin development, install both `@elgato/cli` and Stream Deck desktop App; the CLI alone does not directly drive the physical device. |
| 2026-05-01 | [session-2331-build-kids-button-framework](./2026-05-01/session-2331-build-kids-button-framework.md) | build kids button framework | success | For a 6-key Stream Deck Mini game controller, six fixed actions are the simplest v1 setup: the user drags each action once, then the plugin owns dynamic labels and behavior. |
| 2026-05-01 | [session-2343-bundle-stream-deck-mini-profile](./2026-05-01/session-2343-bundle-stream-deck-mini-profile.md) | bundle stream deck mini profile | success | To avoid manual Stream Deck key placement for future users, bundle a `.streamDeckProfile` and register it in manifest `Profiles`. |
| 2026-05-01 | [session-2348-document-agent-memory-practice](./2026-05-01/session-2348-document-agent-memory-practice.md) | document agent memory practice | success | Future agents should treat project-memory as part of normal workflow for ELGATO Kids, not as an optional end-of-session afterthought. |
| 2026-05-02 | [session-0014-verify-sprite-skill-uv](./2026-05-02/session-0014-verify-sprite-skill-uv.md) | verify sprite skill uv | success | For project-local sprite skills, run `uv sync --project skills` before the first processor invocation; then use `uv run --project skills -- python ...` for all script calls. |
| 2026-05-02 | [session-0017-animate-train-button-one](./2026-05-02/session-0017-animate-train-button-one.md) | animate train button one | success | Use `KeyAction.setImage()` with paths inside the `.sdPlugin` bundle for dynamic hardware button art. |
| 2026-05-02 | [session-0024-add-idle-train-blink](./2026-05-02/session-0024-add-idle-train-blink.md) | add idle train blink | success | Stream Deck button "video" should be implemented as low-frequency frame loops with `setImage()`, not as actual video playback. |
| 2026-05-01 | [session-2355-install-sprite-forge-skills](./2026-05-01/session-2355-install-sprite-forge-skills.md) | install sprite forge skills | success | For this project, canonical skills means `skills/` as source of truth plus both `.claude/skills -> ../skills` and `.agents/skills -> ../skills`. |
| 2026-05-02 | [session-0040-build-number-train-mvp](./2026-05-02/session-0040-build-number-train-mvp.md) | build number train mvp | success | For the first ELGATO Kids MVP, use Phaser instead of Three.js when the game is fundamentally 2D, sprite-based, and timing-heavy. |
| 2026-05-02 | [session-2227-revise-number-recognition-game](./2026-05-02/session-2227-revise-number-recognition-game.md) | revise number recognition game | success | When expanding Stream Deck answer values, update both the game answer range and the physical button art whitelist/assets. |
