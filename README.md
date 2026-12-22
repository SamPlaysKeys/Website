# samplayskeys.com

One Hugo site for the main pages, the blog, speaking talks/photos, and the Open CFPs tracker. Deployed to GitHub Pages at <https://samplayskeys.com>.

## Local build

Hugo extended 0.154.2 is used in CI; any recent Hugo extended should work locally.

```sh
hugo server -D     # draft server at http://localhost:1313
hugo --gc --minify # production build into public/
```

PatternFly CSS is committed under `static/css/` (copied from `@patternfly/patternfly`); the npm install is only needed when upgrading PatternFly, not to build the site.

## Where to edit what

| Folder | Purpose |
| --- | --- |
| `content/` | The writing: `content/_index.md` (homepage), `content/current-work/_index.md` and `content/current-work/<slug>/index.md` (projects), `content/blog/p/<slug>/index.md` (posts), `content/blog/wip/` (drafts), `content/speaking/_index.md` (speaker bio & topics), `content/speaking/talks/<slug>/index.md` (talk pages), `content/speaking/photos/` (stage photos), `content/speaking/cfp/_index.md` (Open CFPs page). |
| `data/` | Structured lists read by templates: `data/site.yml` (author, contact, social links, tagline, speaking banner), `data/projects.yml` (Current Work sidebar), `data/events.yml` (Speaking appearances timeline), `data/speaking_photos.yml` (Speaking gallery metadata). |
| `assets/` | Processed site-wide media (`assets/img/GoldShip404.png` for the 404 page, `assets/img/sam-icon.png` for the header brand mark). |
| `layouts/` | HTML templates — presentation, not copy. |
| `static/` | CSS, JS, and icons (including the cropped head-and-shoulders favicon / touch-icon set in `static/`). |

Two gotchas:

- Speaking bio and topics live in `content/speaking/_index.md`, talks live as page bundles under `content/speaking/talks/<slug>/index.md`, and site-wide contact/social links and the speaking banner blurb live in `data/site.yml`.
- The homepage pulls its tagline and contact links from `data/site.yml`, intro copy from `content/_index.md`, latest posts from `content/blog/p/`, featured talk from `content/speaking/talks/`, and section cards from each section's `_index.md` (`description` or summary).

## Adding speaking photos / events / talks

- **Talks:** Add a leaf bundle at `content/speaking/talks/<slug>/index.md` (see `archetypes/talk.md` and the **Talk page front matter reference** below), and put the abstract in the Markdown body. Drop any talk-specific photos into that talk's bundle folder to show them on its page.
- **Appearances (events):** Talk deliveries belong under `events:` in each talk's front matter (the single source of truth that automatically feeds the `/speaking/` timeline). Use `data/events.yml` only for standalone appearances not tied to a talk page (panels, workshops, podcasts, etc.). Any entry with `placeholder: true` is hidden; when no real events exist, the Speaking page shows an invitation card.
- **Stage photos:** Drop images into `content/speaking/photos/` and list them in `data/speaking_photos.yml` (`file`, `alt`, `caption`, `event`, `date`). Hugo processes them to WebP thumbnails and wires them into the `<dialog>` lightbox. When fewer than 6 photos are present, remaining slots display placeholder tiles.

### Talk page front matter reference

```yaml
---
title: "Talk Title"
description: "One-sentence summary for cards and SEO."
date: 2026-06-12
weight: 20
area: security                 # security | development | infrastructure | ai
level: "Intermediate"
duration_min: 30               # integer minutes; omit duration_max (or match it) for "30 min"
duration_max: 45               # renders "30–45 min" when different from duration_min
audience: "Target audience"
co_presenters:                 # optional; plain strings or {name, url, role} objects
  - "Name, Role"
  - name: "Co-Presenter Name"
    url: "https://github.com/handle"
    role: "Title at Organization"
sessionize: ""                 # optional Sessionize URL
slides: ""                     # optional default slides URL
slides_label: "Slides / outline"
slides_available: false
video: ""                      # optional default recording URL

events:                        # sorted newest first; also drives /speaking/ timeline
  - name: "ExampleConf 2026"
    date: "2026-06-12"         # YYYY-MM-DD, YYYY-MM ("March 2026"), or YYYY
    display_date: ""           # optional override
    location: "Raleigh, NC"    # optional
    url: "https://example.org" # optional
    note: "Delivered in Room B" # optional
    slides: ""                 # optional per-delivery slides URL
    video: ""                  # optional per-delivery recording URL
    photos: "exampleconf-*"    # optional glob matching bundle images

related:                       # type: post | ai-workspace | repo | slides | video | article | tool | other
  - type: post
    ref: "blog-post-slug"      # resolves /blog/p/<slug>; warns at build time if missing
  - type: ai-workspace
    title: "Companion note"    # required unless `ref` is set
    url: ""                    # optional; cards without url render as non-link cards
    description: "Short note"  # optional
    note: "Extra context"      # optional
    hidden: false              # optional; hidden: true omits the item from built output
---
```

## Adding a Current Work project

Projects live as leaf bundles at `content/current-work/<slug>/index.md` and are listed in `data/projects.yml` (`name`, `slug`, `status` — one of `active`, `planning`, or `researching`) for the sidebar sub-nav.

Each project bundle supports front matter keys: `title`, `description`, `date`, `weight`, `status`, optional `status_note`, `repo`, optional `homepage`, `language`, `license`, `tags`, optional `image` / `image_alt` / `image_caption` (bundle-relative filename; raster images are processed to responsive WebP, SVG covers are served as-is, and omitting it falls back to a themed 16:9 card header), optional `upstream` (`name`, `url`, `note` for forks), and `links` (`title`, `url`, `type`). Set `draft: true` on a project page to hide it from production builds.

Other structural notes:

- `content/blog/p/<slug>/index.md` — migrated Hugo posts; keep the slug to preserve `/blog/p/<slug>/`.
- `content/speaking/cfp/` — build-time list of `cfp`-labelled GitHub issues (redirecting legacy `/cfp/` and `/ctf/` URLs).
- `layouts/speaking/cfp.html` — fetches `cfp` issues authored by `SamPlaysKeys` (`creator=SamPlaysKeys`) from the GitHub API, parses `Deadline`, `Event date`, `Submission link`, and `Status`, filters out `declined` items before any counting or splitting so declined CFPs are never published, and splits remaining items into **Upcoming** (sorted soonest first, undated last) and **Past / closed** (collapsed, newest first).
- `static/CNAME` — GitHub Pages custom domain.

## Adding a CFP

Open a new issue with the **CFP opportunity** template (as `SamPlaysKeys`; only issues authored by `SamPlaysKeys` with the `cfp` label are published). Give it a submission `Deadline` in `YYYY-MM-DD` format on its own line, pick a status, and keep the `cfp` label. Use `todo` for anything that still needs a submission; issues marked `declined` are kept in the repository for your own records and automatically excluded from the published `/speaking/cfp/` page. The `/speaking/cfp/` page refreshes on issue events, hourly schedules (subject to GitHub Actions' 60-day inactivity pause), and pushes to `main`.

## Content workflow

Write pages and posts as Markdown commits. Pushing to `main` rebuilds and deploys via `.github/workflows/deploy.yml`.

The old `blog.samplayskeys.com` host is intentionally left alone for now; its 301 redirect to `/blog` is planned for after the migrated content is live.

## Shared files (`static/shared/`)

Files placed in `static/shared/<year>/` are served at `/shared/<year>/<file>`.

Known expected files:

- `/shared/2025/hack_font_demo.html` — linked from `content/blog/p/faster-hack-fonts/index.md`.
- `/shared/2025/Reframing_MFA.pdf` — referenced in `content/speaking/talks/reframing-mfa-in-contemporary-cybersecurity/index.md` front matter (`slides_available: false`). After adding the PDF, set `slides_available: true` on that talk page.
