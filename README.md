# samplayskeys.com

One Hugo site for the main pages, the blog, and the CTF calendar. Deployed to GitHub Pages at <https://samplayskeys.com>.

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
| `content/` | The writing: `content/_index.md` (homepage), `content/current-work/_index.md` and `content/current-work/<slug>/index.md` (projects), `content/blog/p/<slug>/index.md` (posts), `content/blog/wip/` (drafts), `content/ctf/_index.md`. |
| `data/` | Structured lists read by templates: `data/projects.yml` (Current Work sidebar), `data/speaking.yml` (Speaker bio, talks, topics, contact). |
| `layouts/` | HTML templates — presentation, not copy. |
| `static/` | CSS, JS, and icons. |

Two gotchas:

- Speaking copy lives in `data/speaking.yml`; `content/speaking/_index.md` only sets the page title.
- The homepage banner is hardcoded in `layouts/index.html`; its four cards use the summaries from each section's `_index.md`.

Other structural notes:

- `content/blog/p/<slug>/index.md` — migrated Hugo posts; keep the slug to preserve `/blog/p/<slug>/`.
- `content/ctf/` — build-time list of `ctf`-labelled GitHub issues.
- `layouts/ctf/list.html` — fetches issues from the GitHub API, parses `Start:`/`End:` lines, sorts by end date.
- `static/CNAME` — GitHub Pages custom domain.

## Adding a CTF

Open a new issue with the **CTF event** template. Give it a `Start` and `End` date in `YYYY-MM-DD` format on their own lines, and keep the `ctf` label. The `/ctf` page refreshes on the next build.

## Content workflow

Write pages and posts as Markdown commits. Pushing to `main` rebuilds and deploys via `.github/workflows/deploy.yml`.

The old `blog.samplayskeys.com` host is intentionally left alone for now; its 301 redirect to `/blog` is planned for after the migrated content is live.
