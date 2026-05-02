---
type: lesson
date: 2026-05-02
time_started: "22:27"
time_ended: "22:29"
project: ELGATO-Kids
mission: revise number recognition game
outcome: "success"
agent: codex
model: "gpt-5"
skills_used: ["project-memory"]
tools_used: ["bun", "vite", "phaser", "streamdeck", "npm", "uv", "Pillow"]
tags: ["phaser", "number-recognition", "stream-deck", "button-art", "game-design"]
related_sessions: ["2026-05-02/session-0040-build-number-train-mvp"]
---

# revise number recognition game

## Mission
Revise the Number Train game after user feedback so the goal is recognizing a displayed number rather than counting train cars. Keep the physical Stream Deck answer flow, but change the on-screen prompt to a number block carried by the train.

## Prompt Evolution
1. Change the game objective from counting cars to recognizing numbers.
   The user wanted all trains to remain five cars long and the child to match a random number displayed on a block.
2. Preserve the physical feedback loop.
   Buttons 2-5 should still show four shuffled answers, correct should turn green, wrong should turn red, and Button 1 should remain the departure button after a correct answer.

## Steering & Course Corrections
- The Phaser scene now always draws five cars and removes all car index labels.
- The target number range expanded from 1-6 to 1-10, which required adding physical button PNG art for labels 7, 8, 9, and 10.
- Button 1 remains visually special: it keeps the cute train art and idle blink behavior while still acting as the departure control.
- The departure rule needed to be tightened: pressing Button 1 during answering should not move the train; it should only depart after a correct answer has put the round in `ready-to-depart`.
- The interface was refined after visual review with Computer Use: the station roof was redrawn with absolute graphics coordinates, the station facade was aligned, and middle status text was replaced by a sun face.
- A follow-up visual review showed the station windows were visually squeezed behind the train, so the station body was moved upward, made taller, and the windows were lifted above the train line.
- A second follow-up corrected the station geometry: the roof was moved higher and widened so it covers the facade corners, and the station sign was separated from the window row.
- The target number block color was changed away from the station's warm cream palette so the child can immediately identify where to look.
- The number block was lowered and centered onto the final car so it reads as a physical object sitting on the train, not a floating UI label.
- Train couplers were added between the engine and cars, and between each car, so the train reads as a connected physical object.
- The station door and bottom trim were pulled back inside the facade after visual QA caught them extending beyond the station body.

## What Worked
- A number block was added above the final train car using Phaser-generated graphics and large black text.
- `createAnswerValues()` now samples four answers from 1-10 and always includes the target number.
- Buttons 2-5 continue to use the existing WebSocket `button.view` feedback path.
- Pre-rendered PNG key labels were extended to support 7-10 for `idle`, `active`, `correct`, `wrong`, and `disabled`.
- `bun run typecheck`, `bun run build:game`, `npm run --prefix elgato-kids build`, `streamdeck validate`, and `streamdeck restart` all passed.
- Button 1 now ignores departure presses during `answering` and only starts the train from `ready-to-depart`.
- The sun face now replaces center status copy: neutral while waiting, smiling after correct answers, and frowning after wrong answers or early departure attempts.
- Visual review confirmed the roof is centered above the station body after replacing Phaser `add.polygon()` with explicit graphics path drawing.
- The station facade now reads more clearly: the taller body sits behind the train, while the windows and sign remain visible above the cars.
- The roof/facade/sign/window layers now have distinct vertical bands, which makes the station easier to read at child-friendly large scale.
- The number block now uses a bright purple-blue fill with black text and a black outline, making it stand apart from the cream station and green train cars.
- The number block now touches the final car roof, preserving the child's expectation that carried objects obey the scene's physical world.
- The couplers sit behind the train sprites and only show in the gaps, preserving the toy-like side-view style while making the train mechanically coherent.
- The station facade now keeps its door and trim bounded by the building body, while the train remains a foreground layer that can partially cover the lower wall.

## What Failed / Frustrations
- The answer range change would have made labels 7-10 render as blank on hardware if the button art whitelist and PNG assets were not updated. The fix was to add explicit assets and accept those labels in `normalizeImageLabel()`.
- The first revision still allowed Button 1 to depart during `answering`; the fix was to gate `departTrain()` on `ready-to-depart`.
- Phaser `add.polygon()` made the roof positioning hard to reason about in this scene. Explicit graphics coordinates produced a predictable station roof.

## Skills & Tools Involved
| Name | Role | Quality | Quirks |
| ---- | ---- | ------- | ------ |
| project-memory | Captured the rule change and hardware-art implication. | worked | Helpful for preserving the user-feedback-driven gameplay shift. |
| Phaser | Updated the game scene and number block. | worked | Procedural graphics made this fast without new art dependencies. |
| Bun / Vite | Typechecked and built the root browser game. | worked | Phaser bundle warning remains expected. |
| streamdeck CLI | Validated and restarted the plugin. | worked | Still necessary after adding assets. |
| uv / Pillow | Generated new 7-10 button PNGs. | worked | Reliable for deterministic physical-key labels. |
| Computer Use | Visual QA of the Safari game page. | worked | Caught roof placement, facade alignment, and remaining status text issues quickly. |

## Takeaways
- When expanding Stream Deck answer values, update both the game answer range and the physical button art whitelist/assets.
- The child-facing learning target should match the visual prompt: fixed five-car trains plus a number block makes this a number recognition game, not a counting game.
- Keep Button 1 separate from answer rendering so the train mascot remains stable and emotionally recognizable.
- Treat departure as a reward/confirmation action, not a free action. Button 1 should only move the train after the child answers correctly.
- For simple Phaser scenery where precise placement matters, prefer explicit graphics paths over `add.polygon()` if the coordinate model starts producing surprising offsets.
- For pre-reader feedback, a persistent expressive character such as the sun face can replace instructional status text.
- In side-view scenes, keep background building details above the train's silhouette; otherwise windows and doors collapse into the same visual band as the cars.
- Give cartoon buildings clear layer bands: roof, sign, windows, and vehicle foreground should each have separate vertical space.
- Learning targets should have a distinct visual identity from decorative scenery; shared colors can make the task object feel like background.
- For toddler-facing scenes, physical-world plausibility matters: objects should rest on surfaces when the story says they are being carried.
- Small mechanical details like couplers can matter to train-loving children; they help the scene feel truthful rather than just decorative.
- Cartoon scenery should still obey containment: doors, trim, and signs should stay inside the shape they belong to unless intentionally layered outside.

## Candidates for memory save
- type: feedback
  name: stream_deck_answer_range_needs_assets
  body: "When ELGATO-Kids expands answer values, generate matching Stream Deck PNG label assets and update label normalization. Otherwise valid game values can render as blank hardware keys."

## Open Questions
- Should future rounds speak or play sound for the number on the block?
- Should 1-10 be mixed freely, or should the game graduate from 1-3, 1-5, then 1-10?

## Links
- [[2026-05-02/session-0040-build-number-train-mvp]]
