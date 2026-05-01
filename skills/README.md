# Project Skills

This directory is the canonical project-local skills source of truth.

Runtime links:

- `.claude/skills -> ../skills`
- `.agents/skills -> ../skills`

Installed skills:

- `generate2dsprite`
- `generate2dmap`

Source:

- Repository: `https://github.com/0x0funky/agent-sprite-forge`
- Local clone: `/Users/memorysaver/Documents/github/agent-sprite-forge`
- Source commit: `d4fb09282a6b968e16c47bf5293ec5e6ff28b6ed`

Python processor dependencies are managed with uv:

```bash
uv sync --project skills
uv run --project skills -- python skills/generate2dsprite/scripts/generate2dsprite.py --help
uv run --project skills -- python skills/generate2dmap/scripts/extract_prop_pack.py --help
uv run --project skills -- python skills/generate2dmap/scripts/compose_layered_preview.py --help
```

Do not install these dependencies globally with `pip`.
