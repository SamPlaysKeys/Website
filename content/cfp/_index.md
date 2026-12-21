---
title: "CFP tracker"
description: "Open Calls For Papers and Calls For Presentations, tracked in one place."
aliases: ["/ctf/"]
draft: false
---

A **CFP** — a *Call For Papers* or *Call For Presentations* — is an invitation from a conference, meetup, or community to propose a talk. Each one has a submission deadline, a target event, and usually a page describing the themes the organisers want to hear about.

The hard part isn't finding CFPs; it's keeping track of them. Deadlines arrive at different times of year, the submission links live in different places, and it's easy to lose the difference between "I meant to submit this" and "I already submitted this". This page is the single queue for that: what's open, when it closes, where to submit, and what still needs doing.

## How this tracker works

Each CFP is a GitHub issue in this repository with the `cfp` label. Adding one opens the **CFP opportunity** issue form, which captures the event name, the submission deadline, the event date, the submission link, and the current status. The page you're reading is generated from those issues when the site builds — there's no client-side script or separate spreadsheet to keep in sync.

Issues are sorted by **deadline, soonest first**, so the next thing to act on is always at the top. The status values are deliberately small:

- `todo` — the CFP is open and the talk still needs submitting.
- `submitted` — the proposal is in and we're waiting to hear back.
- `accepted` / `declined` — the organiser has responded.
- Closing the issue removes it from the active queue once the opportunity is no longer relevant.

## Adding and updating a CFP

Use the **Add a CFP** link to open a new issue. Give it a real deadline in `YYYY-MM-DD` format, because that's what the sorting uses. To change a status, edit the issue's status field; to record a result, edit the issue and close it when the CFP has passed. The site rebuilds and deploys on every push to `main`, so issue changes are reflected on the next build.

This is intentionally a lightweight tracker rather than a full CRM. The goal is just to make sure no good speaking opportunity slips past because nobody noticed the deadline.
