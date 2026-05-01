---
type: lesson
date: 2026-05-01
time_started: "23:10"
time_ended: "23:10"
project: ELGATO-Kids
mission: validate stream deck setup
outcome: "success"
agent: codex
model: "gpt-5"
skills_used: ["project-memory"]
tools_used: ["mgrep", "npm", "streamdeck-cli", "macos-ioreg", "apply_patch"]
tags: ["stream-deck", "elgato", "hardware-validation", "plugin-development", "project-memory"]
related_sessions: []
---

# validate stream deck setup

## Mission
Validate the first development loop for ELGATO Kids: install the official Elgato Stream Deck tooling, confirm the Stream Deck Mini is detected over USB, create a minimal plugin, verify a physical key press reaches TypeScript code, and capture the installation/control lessons in project memory for future sessions.

## Prompt Evolution
1. Plan installation and README first.
   Why it shifted: the repo was empty and the hardware path needed proof before game design.
2. Implement the plan after the user approved it.
   Why it shifted: Node/npm/USB facts were known, so the work moved from planning to execution.
3. Clarify whether the CLI can directly control the device.
   Why it shifted: installing the Stream Deck desktop App exposed the key architectural distinction between CLI, App, plugin, and hardware.
4. Run the plugin wizard and test the generated Counter action.
   Why it shifted: once the App was installed, the official SDK flow could be validated end to end.
5. Capture lessons using `project-memory`.
   Why it shifted: the user wanted installation and control-development knowledge saved in the repo, then chose the canonical project-memory structure over ad hoc `docs/`.

## Steering & Course Corrections
- The initial instinct was to document lessons under `docs/`, but the user corrected course to use `project-memory` because this is their first time adopting that skill.
- The user expected the official CLI might directly control the Stream Deck. The verified correction is that `@elgato/cli` manages plugin workflows; Stream Deck App is the runtime that owns the device and dispatches key events to plugins.
- The generated `Counter` action was initially just a validation artifact, but it became the proof that physical key presses reach `onKeyDown` in the plugin.

## What Worked
- `npm install -g @elgato/cli@latest` installed official CLI version `1.7.4`; both `streamdeck -v` and `sd -v` returned `1.7.4`.
- macOS USB registry showed the hardware clearly: `Stream Deck Mini`, vendor `Elgato`, serial `AB3LA5161ITW9I`, `idProduct = 184`, `idVendor = 4057`.
- Installing `/Applications/Elgato Stream Deck.app` version `7.4.1` unblocked CLI plugin discovery.
- `streamdeck create` successfully generated `elgato-kids/com.memorysaver.elgato-kids.sdPlugin` with UUID `com.memorysaver.elgato-kids`.
- `streamdeck list --all` then showed the project plugin linked into Stream Deck App.
- `npm run --prefix elgato-kids build`, `streamdeck validate elgato-kids/com.memorysaver.elgato-kids.sdPlugin`, and `streamdeck restart com.memorysaver.elgato-kids` all succeeded.
- Dragging the generated `Counter` action into Stream Deck App and pressing the physical key incremented the displayed number, proving `Stream Deck Mini -> Stream Deck App -> plugin -> TypeScript onKeyDown` works.
- `project-memory` bootstrap created the standard umbrella and collection: `ELGATO-Kids-memory`.

## What Failed / Frustrations
- Before installing Stream Deck App, `streamdeck list --all` failed with `ENOENT` on `/Users/memorysaver/Library/Application Support/com.elgato.StreamDeck/Plugins`. Root cause: the desktop App had not initialized the plugin directory/runtime.
- The CLI name invites a false assumption that it directly controls the USB device. In the official SDK workflow, direct hardware control is not what `@elgato/cli` does.
- `streamdeck create` is interactive and only exposes minimal help, so automation requires either driving the wizard or accepting the generated scaffold.

## Skills & Tools Involved
| Name | Role | Quality | Quirks |
| ---- | ---- | ------- | ------ |
| project-memory | Bootstrapped and captured a reusable session lesson | worked | Default structure is `project-memory/`; user initially asked for `docs/`, then chose the skill convention |
| mgrep | Local semantic search per repo instructions | worked | Returned no hits in the empty repo, which was still useful confirmation |
| npm | Installed `@elgato/cli` and built generated plugin | worked | Global install succeeded; generated project also includes local dev dependency |
| streamdeck CLI | Created, listed, validated, and restarted plugin | worked | Requires Stream Deck App runtime for meaningful plugin/device flow |
| macOS `ioreg` | Confirmed USB hardware identity | worked | Output is noisy unless filtered |
| apply_patch | Added and updated README / memory files | worked | Good fit for controlled markdown edits |

## Takeaways
- For official Elgato Stream Deck plugin development, install both `@elgato/cli` and Stream Deck desktop App; the CLI alone does not directly drive the physical device.
- Treat `streamdeck list --all` as a quick health check for whether the App/plugin runtime is initialized. If it fails with a missing `com.elgato.StreamDeck/Plugins` directory, install or launch Stream Deck App first.
- Use macOS `ioreg -p IOUSB -l -w 0` to separate hardware/USB problems from SDK/App problems.
- The generated `Counter` action is not built into Stream Deck App; it is scaffolded code in `src/actions/increment-counter.ts` and is a good first proof of `keyDown`.
- The control architecture should start with the official App + plugin path: physical key -> Stream Deck App -> plugin `onKeyDown` -> local bridge -> Three.js game page.
- Only consider direct HID/USB control later if the project explicitly needs to bypass Stream Deck App; that is a separate, less official architecture.
- When the user says "lesson learn" and wants repo-portable memory, bootstrap `project-memory` first instead of inventing ad hoc documentation.

## Candidates for memory save
- type: feedback
  name: prefer_project_memory_for_lessons
  body: "When I ask to capture lesson learned for a project, prefer the repo-local `project-memory/` convention over ad hoc docs unless I explicitly request another location. Why: I want the skill and the project memory system to develop together."

## Open Questions
- Should the game bridge use WebSocket or local HTTP first?
- Should the Stream Deck plugin and Three.js game live in one monorepo package structure or stay as separate subprojects?
- Do we want to keep the generated Counter action as a diagnostic action after real game controls exist?

## Links
