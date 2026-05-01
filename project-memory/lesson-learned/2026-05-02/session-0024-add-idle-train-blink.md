---
type: lesson
date: 2026-05-02
time_started: "00:24"
time_ended: "00:25"
project: ELGATO-Kids
mission: add idle train blink
outcome: "success"
agent: codex
model: "gpt-5"
skills_used: ["project-memory"]
tools_used: ["npm", "streamdeck"]
tags: ["stream-deck", "idle-animation", "button-image", "sprite"]
related_sessions: ["2026-05-02/session-0017-animate-train-button-one"]
---

# add idle train blink

## Mission
Determine whether Button 1 can animate while idle, then implement and verify a slow blinking loop for the cute train sprite without requiring a physical key press.

## Prompt Evolution
1. Ask whether the train can keep blinking when the user is not pressing it.
   This shifted the button art from press-only feedback to a lightweight ambient animation system.

## Steering & Course Corrections
- The answer clarified that Stream Deck keys do not play video directly; the plugin simulates video by periodically calling `setImage()` with sprite frames.
- The implementation kept the idle loop low frequency, every 3 seconds, to avoid unnecessary button traffic or animation clutter.

## What Worked
- `animateButtonIdleBlink()` was added to run `idle-1 -> idle-4 -> idle-1` with short delays.
- Button 1 now starts an idle loop in `onWillAppear`, stops it in `onWillDisappear`, and pauses/restarts it around keyDown press animation.
- A per-action timer map and busy set prevent duplicate loops and overlapping blink calls.
- `npm run --prefix elgato-kids build` completed without TypeScript warnings after removing an invalid `isKey()` check on `WillDisappearEvent`.
- `streamdeck validate elgato-kids/com.memorysaver.elgato-kids.sdPlugin` passed.
- `streamdeck restart com.memorysaver.elgato-kids` passed.
- Runtime logs confirmed repeated idle blink image changes without keyDown: `idle-1 -> idle-4 -> idle-1` every 3 seconds.

## What Failed / Frustrations
- The first `onWillDisappear` implementation tried to call `isKey()` on `ActionContext`, which TypeScript does not expose for that event. Stopping the timer by action id is enough and keeps the code type-safe.

## Skills & Tools Involved
| Name | Role | Quality | Quirks |
| ---- | ---- | ------- | ------ |
| project-memory | Captured the idle-animation implementation and validation. | worked | Helpful for recording the difference between video playback and frame-loop animation. |
| npm / Rollup | Built the plugin bundle. | worked | TypeScript warnings can appear while Rollup still emits output; treat warnings as fixes. |
| streamdeck CLI | Validated and restarted the plugin. | worked | Runtime confirmation still requires checking Stream Deck logs after restart. |

## Takeaways
- Stream Deck button "video" should be implemented as low-frequency frame loops with `setImage()`, not as actual video playback.
- Idle animation should pause during press animation and resume afterward to avoid two animation loops fighting over the same key.
- Use per-action timer cleanup on `onWillDisappear`; otherwise profile switches or plugin reloads can leave stale loops.
- Keep ambient key animation slow and intentional, especially for a kids game, so the hardware feels alive without becoming visually noisy.

## Candidates for memory save
- type: feedback
  name: stream_deck_idle_animation_is_frame_loop
  body: "For ELGATO-Kids Stream Deck buttons, ambient animation should use low-frequency `setImage()` frame loops. Pause idle loops during press animations, restart afterward, and clean timers on `onWillDisappear`."

## Open Questions
- Should the train blink continuously only in menus, or also while a game round is active?
- What idle animation cadence feels best for a child-facing Stream Deck key: 3 seconds, 5 seconds, or random intervals?

## Links
- [[2026-05-02/session-0017-animate-train-button-one]]
