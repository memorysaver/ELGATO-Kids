---
type: lesson
date: 2026-05-02
time_started: "00:40"
time_ended: "00:50"
project: ELGATO-Kids
mission: build number train mvp
outcome: "success"
agent: codex
model: "gpt-5"
skills_used: ["project-memory"]
tools_used: ["bun", "vite", "phaser", "streamdeck", "npm", "uv", "Pillow"]
tags: ["phaser", "bun", "websocket", "stream-deck", "number-game"]
related_sessions: ["2026-05-02/session-0017-animate-train-button-one", "2026-05-02/session-0024-add-idle-train-blink"]
---

# build number train mvp

## Mission
Build the first playable local Number Train MVP: a Phaser browser game for a 3-year-old to count train cars, a Bun WebSocket bridge, and a Stream Deck plugin bridge client so the six physical buttons can answer the game and receive cute feedback.

## Prompt Evolution
1. Start with a Three.js number train concept.
   The initial idea prioritized a web-based scene connected to the physical Stream Deck buttons.
2. Re-evaluate whether Three.js is the best engine.
   Phaser was chosen because the first milestone is a 2D sprite/timing game, not a 3D scene.
3. Switch the root workflow to Bun.
   Bun became the local orchestration layer for the bridge and game while the generated Stream Deck plugin stayed npm/Rollup-based.

## Steering & Course Corrections
- The implementation used Phaser-generated station/train graphics for the first milestone instead of blocking on a full new art pipeline.
- A local `localhost:5173` IPv6 listener returned 404 during validation, so the dev URL and bridge URL were changed to `127.0.0.1` for deterministic local testing.
- The game initially sent its first `button.view` before the WebSocket opened; the browser bridge client now queues outbound messages until connected.
- After hardware testing, the button model changed from six fixed answer numbers to Button 1 as a dedicated `GO` departure key, Button 2-5 as shuffled answer choices, and Button 6 disabled for now.
- SVG button text did not render reliably on the physical Stream Deck keys, so number labels were changed to pre-rendered PNG key images.
- Button 1's train art was intentionally decoupled from game-driven `button.view` visual states so persisted `active` settings cannot prevent the idle blink timer from starting.

## What Worked
- Root `bun run dev` starts both the Bun WebSocket bridge and the Vite/Phaser game.
- The Phaser scene renders a bright train station, a train with 1-6 numbered cars, and a simple Count Cars loop.
- The Bun bridge relays plugin `button.down` messages to game clients and game `button.view` messages to plugin clients.
- The Stream Deck plugin now uses a reconnecting WebSocket client instead of the old stub logger.
- Stream Deck button states can now be driven by game state: `idle`, `active`, `correct`, `wrong`, and `disabled`.
- Stream Deck answer button art is now pre-rendered PNG with large black labels for higher contrast on the physical keys.
- Button 2-5 now show shuffled answer values that always include the current train-car count.
- Button 1 now departs the train while keeping the original cute train art and idle blink animation; the train drives left because the current engine art faces left with cars behind it on the right.
- Real runtime logs showed the plugin connected to the bridge, the browser game connected, and physical Button 1-6 presses reaching the bridge.
- Plugin logs confirmed idle blink after the persisted-state fix: `idle-1 -> idle-4 -> idle-1` repeated without key presses.
- `bunx tsc --noEmit`, `bun run build:game`, `npm run --prefix elgato-kids build`, and `streamdeck validate` all passed.

## What Failed / Frustrations
- Vite served correctly on `127.0.0.1:5173`, but `localhost:5173` hit a different IPv6 listener and returned 404. Use explicit loopback addresses during local multi-server validation.
- The first plugin build produced a TypeScript warning because `WillAppearEvent.action` narrowing did not survive inside a callback. Storing the narrowed key action before registering the callback fixed it.
- The first bridge client version could drop the initial game button state if it sent before the socket opened. Queueing messages fixed the startup race.
- SVG images with embedded text were accepted by code but did not show numeric text reliably on hardware. Pre-render PNG key images are safer for child-readable labels.
- Button 1's persisted `visualState: "active"` prevented idle loop startup after plugin restart. Button 1 now normalizes to the default train idle view regardless of game-provided state.

## Skills & Tools Involved
| Name | Role | Quality | Quirks |
| ---- | ---- | ------- | ------ |
| project-memory | Captured the architecture decision and validation results. | worked | Useful for recording why Phaser replaced Three.js. |
| Bun | Root package manager and dev process runner. | worked | Good fit for the local WebSocket bridge. |
| Vite | Browser dev server and game build. | worked | `localhost` can be ambiguous when IPv6 listeners exist; prefer `127.0.0.1`. |
| Phaser | 2D game runtime. | worked | Quickly handled scene drawing, tweens, and round timing. |
| streamdeck CLI | Plugin validation and restart. | worked | Validation remained useful after adding bridge dependencies. |
| npm / Rollup | Stream Deck plugin build. | worked | The plugin can stay npm-based while root game tooling uses Bun. |
| uv / Pillow | Generated simple Stream Deck feedback button images. | worked | Good for deterministic PNG button-state backgrounds and numeric key art. |

## Takeaways
- For the first ELGATO Kids MVP, use Phaser instead of Three.js when the game is fundamentally 2D, sprite-based, and timing-heavy.
- Keep the WebSocket bridge engine-independent; the Stream Deck plugin should not care whether the browser uses Phaser, Three.js, or another renderer.
- Use `127.0.0.1` rather than `localhost` for local multi-process validation when stale IPv6 listeners may exist.
- Queue browser-to-bridge messages until WebSocket open, because initial game state is often emitted during scene startup.
- Stream Deck plugin actions should register their key action with the bridge on `onWillAppear` and unregister on `onWillDisappear` to avoid stale hardware contexts.
- For child readability on Stream Deck hardware, render large black text into PNG key images instead of relying on default title styling or SVG text.
- A dedicated departure key makes the game loop more train-like: answer with number choices, then press `GO` to make the train leave.
- Treat Button 1 as a mascot/control key, not a normal game-rendered answer key. Normalize it to the default train idle view so game state and persisted settings cannot break idle animation.

## Candidates for memory save
- type: feedback
  name: phaser_for_2d_kids_mvp
  body: "For ELGATO-Kids, prefer Phaser over Three.js for the first 2D kids-game MVP. Phaser gives scenes, tweens, sprite timing, and input ergonomics while keeping the Stream Deck/WebSocket architecture renderer-independent."
- type: feedback
  name: explicit_loopback_for_local_bridge
  body: "Use 127.0.0.1 instead of localhost for local bridge/game validation when multiple dev servers may be running. This avoids IPv6 localhost resolving to an unrelated listener."
- type: feedback
  name: stream_deck_png_labels_over_svg_text
  body: "For ELGATO-Kids physical Stream Deck labels, prefer pre-rendered PNG key images with text baked in. SVG text may validate but fail to display reliably on hardware."
- type: feedback
  name: train_button_state_is_special
  body: "Button 1 is the train mascot/departure key and should be normalized to its idle train view. Do not let game-provided visualState or persisted settings disable its idle blink loop."

## Open Questions
- Should future art move from procedural Phaser graphics to generated sprite sheets for the full station, engine, and cars?
- Should the bridge eventually support multiple browser game clients, or should it enforce one active game for simpler child-facing behavior?

## Links
- [[2026-05-02/session-0017-animate-train-button-one]]
- [[2026-05-02/session-0024-add-idle-train-blink]]
