---
type: lesson
date: 2026-05-01
time_started: "23:48"
time_ended: "23:48"
project: ELGATO-Kids
mission: document agent memory practice
outcome: "success"
agent: codex
model: "gpt-5"
skills_used: ["project-memory"]
tools_used: ["mgrep", "apply_patch"]
tags: ["agents", "project-memory", "documentation"]
related_sessions: ["2026-05-01/session-2310-validate-stream-deck-setup", "2026-05-01/session-2331-build-kids-button-framework", "2026-05-01/session-2343-bundle-stream-deck-mini-profile"]
---

# document agent memory practice

## Mission
Add a root `AGENTS.md` so future agents know this project should continuously use the `project-memory` skill to capture exploration, validation, development decisions, and milestone wrap-ups.

## Prompt Evolution
1. Add project-memory usage to agent instructions.
   Why it shifted: after several productive memory captures, the user wanted the practice made explicit for future project work.

## Steering & Course Corrections
- No major correction. The repo had no existing `AGENTS.md`, so a new root guide was created.

## What Worked
- Created `AGENTS.md` with a dedicated Project Memory section.
- Documented that project-memory Markdown is the source of truth and qmd indexes are local regenerable artifacts.
- Added guidance to use `mgrep` for local search and English for project-facing docs.

## What Failed / Frustrations
- Nothing failed. The repository did not have a prior agent guide to merge.

## Skills & Tools Involved
| Name | Role | Quality | Quirks |
| ---- | ---- | ------- | ------ |
| project-memory | Captured the rationale for adding persistent agent memory instructions | worked | This is a meta-memory about how future sessions should be run |
| mgrep | Checked for existing agent guidance files | worked | Empty result confirmed a new file was appropriate |
| apply_patch | Added the new guide and updated this session file | worked | Straightforward markdown edit |

## Takeaways
- Future agents should treat project-memory as part of normal workflow for ELGATO Kids, not as an optional end-of-session afterthought.
- `AGENTS.md` should remain in English with project-facing instructions that can be understood by any contributor.
- qmd is an index over committed Markdown memory, not the durable source of truth.

## Candidates for memory save
None.

## Open Questions
- Should future commits update project-memory in the same commit as code changes, or can memory updates be committed separately when they span multiple tasks?

## Links
[[2026-05-01/session-2310-validate-stream-deck-setup]]
[[2026-05-01/session-2331-build-kids-button-framework]]
[[2026-05-01/session-2343-bundle-stream-deck-mini-profile]]
