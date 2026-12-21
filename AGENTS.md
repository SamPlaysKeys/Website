# AGENTS.md — Website

Static site for samplayskeys.com.

- **Stack:** Hugo extended 0.154.2, PatternFly 6 HTML/CSS, GitHub Pages.
- **Build:** `hugo --gc --minify`; `hugo server -D` for local preview. No JS build step.
- **Content:** Markdown only. Blog posts are leaf bundles at `content/blog/p/<slug>/index.md`; keep the slug stable because `/blog/p/<slug>/` mirrors the old `/p/<slug>/` URLs.
- **Style:** Use PatternFly classes and design tokens. The orange brand accent is set in `static/css/site.css` for light and dark (`pf-v6-theme-dark` on `<html>`); don't hard-code colors in templates.
- **CTF:** `layouts/ctf/list.html` reads `ctf`-labelled issues from the GitHub API at build time and sorts by the `End:` date in the issue body. Keep the issue form fields in `YYYY-MM-DD`.
- **Deploy:** push to `main` runs `.github/workflows/deploy.yml`. `static/CNAME` holds the custom domain.
- **DNS:** Hostinger DNS is managed by the Hostinger MCP. Do not change DNS records until the redirect plan is confirmed; the blog subdomain currently CNAMEs to `samplayskeys.github.io`.
