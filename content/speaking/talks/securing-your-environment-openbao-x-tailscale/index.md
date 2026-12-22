---
title: "Securing Your Environment: OpenBao x Tailscale"
description: "A hands-on session on pairing OpenBao's dynamic secrets with Tailscale's identity-aware network to lock down lab and homelab environments without scattering credentials."
date: 2026-07-22 # TODO: update date to exact delivery date when confirmed
weight: 20
area: security
# TODO: verify level, duration range, and audience against your session notes
level: "Intermediate"
duration_min: 45 # TODO: Sam to set a range
duration_max: 45 # TODO: Sam to set a range
audience: "Homelab builders, self-hosters, and infrastructure engineers running containerized services"
slides: ""
slides_available: false
video: ""
events:
  # TODO: confirm exact event date / whether delivered live at SELF 2026
  - name: "SouthEast Linux Fest 2026"
    date: "2026"
    note: "Presentation prepared for SouthEast Linux Fest 2026 (per companion blog post)"
related:
  - type: post
    ref: "openbao-and-tailscale"
  - type: repo
    title: "openbao-plugin-secrets-tailscale"
    url: "https://github.com/SamPlaysKeys/openbao-plugin-secrets-tailscale"
    description: "OpenBao Secrets Engine plugin written in Go for Tailscale."
# -----------------------------------------------------------------------------
# Talk page front matter reference (see also archetypes/talk.md & README.md):
# - duration_min / duration_max: integer minutes (e.g. 30 and 45 -> "30–45 min";
#   if equal or only one set -> "45 min").
# - events: list of deliveries, sorted newest first; feeds /speaking/ timeline:
#   - name: "Event Name"
#     date: "YYYY-MM-DD" # or "YYYY-MM" (renders "March 2026") or "YYYY"
#     location: "City, State" # optional
#     url: "https://..."      # optional
#     note: "..."             # optional
#     slides: "https://..."   # optional per-delivery slides link
#     video: "https://..."    # optional per-delivery recording link
#     photos: "event-*"       # optional glob matching images in this talk bundle
# - related: list of companion resources (post, ai-workspace, repo, slides,
#   video, article, tool, other):
#   - type: post
#     ref: "blog-post-slug"   # resolves /blog/p/<slug>, auto-filling title/desc/url
#   - type: ai-workspace
#     title: "Note title"     # required unless `ref` is set
#     url: ""                 # optional; omit for non-link card
#     description: "..."      # optional
#     note: "..."             # optional
#     hidden: true            # optional; hides WIP/TODO entries from output
# -----------------------------------------------------------------------------
---

A hands-on session on pairing OpenBao's dynamic secrets with Tailscale's identity-aware network to lock down lab and homelab environments without scattering credentials.
