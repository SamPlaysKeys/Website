# Text review branch

This branch contains suggested copy edits from the `unslop` skill. Nothing here is merged.

Branch name note: the requested name `[chore]-text-review` is not a valid Git ref because `[` and `]` are forbidden. The branch is `chore-text-review`.

## Scope

Reviewed:

- Site copy: `content/_index.md`, `content/current-work/_index.md`, `content/speaking/_index.md`, `content/speaking/cfp/_index.md`, `data/site.yml`
- Current Work project pages
- Speaking talk pages
- Draft blog posts under `content/blog/wip/`

Not touched: published posts under `content/blog/p/`, layouts, CSS, JavaScript, README, or AGENTS.

## What changed

- Removed em dashes, en dashes, and dash-like parentheses from prose. Used periods or commas instead.
- Split long sentences so each one carries one idea.
- Rewrote passive and vague phrasing in the active voice with a named actor.
- Cut filler, adverbs, and AI vocabulary. Kept concrete technical terms such as `guardrails` where they have a specific meaning.
- Changed title-case headings to sentence case.
- Straightened curly quotes and apostrophes.
- Replaced bold label-and-colon bullets with short sentences.
- Removed metaphor where a literal phrase exists, for example `treats open-source publication as the starting line` became `starts with open-source publication`.
- Left personal voice, jokes, and draft shorthand alone where they were deliberate.

## Rules applied

Rule IDs 3, 8, 9, 12, 13, 14, 15, 16, 17, 19, 23, 24, 27, 28, 29, 30, 31, 32, and 33 from the `unslop` skill.

## Deliberate exceptions

- Em dashes inside `image_alt` text are literal words printed on banner images.
- Talk titles containing `Harness` and `North Star` are proper names of existing talks.
- Spoken transcript colons and idioms in `how-to-plan-a-homelab-draft.md` were kept for voice.
- Structural colons in outline labels and definition lists were kept.
- One front-matter title and matching H1 in `openshell-gateway-podman-troubleshooting.md` were changed to remove an em dash.

## Verification

- Normal Hugo build: 45 pages, no errors.
- Draft Hugo build: 70 pages, no errors.
- No files under `content/blog/p/` changed.
