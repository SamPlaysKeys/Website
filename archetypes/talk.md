---
title: "{{ replace .Name "-" " " | title }}"
description: "One-sentence summary of the talk for cards and SEO."
date: {{ .Date }}
weight: 100
area: security # security | development | infrastructure | ai
level: "Intermediate" # e.g. Introductory | Intermediate | All levels
duration_min: 30
duration_max: 45
audience: "Who this talk is designed for"
# co_presenters:                # plain string or {name, url, role} object
#   - "Co-Presenter Name, Role"
#   - name: "Co-Presenter Name"
#     url: "https://github.com/handle"
#     role: "Title at Organization"
sessionize: ""
slides: ""
slides_label: "Slides / outline"
slides_available: false
video: ""

# Delivery history (single source of truth; also feeds the /speaking/ timeline)
events: []
  # - name: "Conference or Meetup Name"
  #   date: "2026-06-12"            # YYYY-MM-DD, YYYY-MM ("March 2026"), or YYYY
  #   display_date: "June 12–14, 2026" # optional human-readable override
  #   location: "City, State"       # optional
  #   url: "https://example.com"    # optional
  #   note: "Delivered to ~120 attendees" # optional
  #   slides: "https://..."         # optional per-delivery slides link
  #   video: "https://..."          # optional per-delivery recording link
  #   photos: "event-*"             # optional glob matching images in this bundle

# Companion resources (post, ai-workspace, repo, slides, video, article, tool, other)
related: []
  # - type: post
  #   ref: "blog-post-slug"         # resolves /blog/p/<slug>, auto-filling title/desc/url
  # - type: ai-workspace
  #   title: "Workspace notes title" # required unless `ref` is set
  #   url: ""                       # optional (omit for a non-link card)
  #   description: "Short summary"  # optional
  #   note: "Context note"          # optional
  #   hidden: false                 # set true to keep WIP/TODO entries out of builds
---

Write the full talk abstract in Markdown here.
