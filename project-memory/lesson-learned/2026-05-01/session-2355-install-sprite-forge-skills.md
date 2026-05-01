---
type: lesson
date: 2026-05-01
time_started: "23:55"
time_ended: "00:04"
project: ELGATO-Kids
mission: install sprite forge skills
outcome: "success"
agent: codex
model: "gpt-5"
skills_used: ["canonical-skills", "skill-installer", "project-memory"]
tools_used: ["mgrep", "git", "apply_patch", "uv"]
tags: ["skills", "canonical-skills", "agent-sprite-forge", "uv", "codex-ep"]
related_sessions: ["2026-05-01/session-2348-document-agent-memory-practice"]
---

# install sprite forge skills

## Mission
Install `0x0funky/agent-sprite-forge` as project-local canonical skills, clone the upstream repo under `~/Documents/github`, convert the local processor dependency workflow from global `pip` to uv, and fix the canonical-skills invariant so Codex EP / AEP-compatible tooling can use `.agents/skills`.

## Prompt Evolution
1. Install `agent-sprite-forge` as canonical skills.
   Why it shifted: the project will need 2D sprite/map asset generation for the future Three.js game.
2. Follow the upstream install shape but clone under `~/Documents/github` and use uv.
   Why it shifted: the user wanted the upstream repo available locally, but did not want global `pip` installs.
3. Add `.agents/skills` to the canonical invariant.
   Why it shifted: the existing `canonical-skills` rule only created `.claude/skills`, but the user wants Codex EP compatibility via `.agents/skills`.

## Steering & Course Corrections
- The initial canonical-skills implementation assumed classic Codex only uses user-home skills. The user correctly identified that this omits the `.agents/skills` path needed for Codex EP / AEP-style project-local discovery.
- The install avoided running global `python -m pip install -r requirements.txt`; instead, project-local dependencies are declared in `skills/pyproject.toml` for uv.

## What Worked
- Cloned upstream to `/Users/memorysaver/Documents/github/agent-sprite-forge`.
- Copied `generate2dsprite` and `generate2dmap` into the project `skills/` directory.
- Added `skills/pyproject.toml` with `numpy>=1.26` and `Pillow>=10.0`.
- Added uv execution guidance to both installed skills and `skills/README.md`.
- Converted this repo to canonical project skills layout with `skills/`, `.claude/skills -> ../skills`, `CLAUDE.md -> @AGENTS.md`, and then added `.agents/skills -> ../skills`.
- Updated the dotfiles `canonical-skills` script and docs to include `.agents/skills`.
- Verified the updated canonical script with `bash -n` and a dry-run against a clean temporary git repo.

## What Failed / Frustrations
- The original `canonical-skills` skill did not include `.agents/skills`; root cause was an older assumption that Codex has no project-level skills path.
- At the time of the initial install, `uv sync --project skills` had not been run yet. This was resolved in the follow-up uv verification session on 2026-05-02.

## Skills & Tools Involved
| Name | Role | Quality | Quirks |
| ---- | ---- | ------- | ------ |
| canonical-skills | Established canonical project skills layout and then updated the invariant | mixed | Needed correction to include `.agents/skills` |
| skill-installer | Guided GitHub skill installation expectations | worked | Upstream installs to `~/.codex/skills`, but this project needed repo-local canonical skills |
| project-memory | Captured the installation and canonical invariant change | worked | Useful because this affects future agent startup behavior |
| git | Cloned upstream repo and inspected local status | worked | Dotfiles repo already had unrelated dirty changes, so only canonical-skills files should be touched there |
| uv | Chosen dependency manager for skill helper scripts | worked | Follow-up verification created `skills/.venv`, wrote `skills/uv.lock`, and ran the sprite processor |

## Takeaways
- For this project, canonical skills means `skills/` as source of truth plus both `.claude/skills -> ../skills` and `.agents/skills -> ../skills`.
- Do not install sprite-forge processor dependencies globally with pip; use `uv run --project skills -- python ...`.
- When installing third-party skills into a project, record upstream repo and source commit in `skills/README.md`.
- The dotfiles `canonical-skills` skill should enforce `.agents/skills` going forward for Codex EP / AEP compatibility.
- This install is now complete: the follow-up uv verification session proved the processor can run and generate assets.

## Candidates for memory save
None.

## Open Questions
- Resolved: `uv sync --project skills` was run during the first actual sprite generation task and `skills/uv.lock` is now present.
- Should the dotfiles `canonical-skills` changes be committed separately in the dotfiles repo?

## Links
[[2026-05-01/session-2348-document-agent-memory-practice]]
[[2026-05-02/session-0014-verify-sprite-skill-uv]]
