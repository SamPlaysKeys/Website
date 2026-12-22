---
title: "Open CFPs"
description: "Open calls for papers and presentations I'm tracking, with deadlines and submission status."
layout: cfp
aliases:
  - /cfp/
draft: false
---

A **CFP** — a *Call For Papers* or *Call For Presentations* — is an invitation from a conference, meetup, or community to propose a talk. Each one has a submission deadline, a target event, and usually a page describing the themes the organisers want to hear about.

The hard part isn't finding CFPs; it's keeping track of them. Deadlines arrive at different times of year, submission links live in different places, and it's easy to lose the difference between "I meant to submit this" and "I already submitted this". This page is my single queue for what's open, when it closes, where to submit, and what still needs doing.

### How this tracker works

Each entry comes from a `cfp`-labelled GitHub issue authored by me (`creator=SamPlaysKeys`) in this repository, which captures the event name, submission deadline, event date, submission link, and current status. The page is generated at build time — there's no client-side script or separate spreadsheet to keep in sync.

Upcoming opportunities are sorted by **deadline, soonest first** (with undated entries at the bottom), and past or closed items are tucked into the **Past / closed** section below. The status values are deliberately small:

- `todo` — the CFP is open and I still need to submit a proposal.
- `submitted` — the proposal is in and I'm waiting to hear back.
- `accepted` — the organiser has accepted the proposal.
- Closing an issue moves it out of the active queue once the opportunity is no longer relevant.

This is intentionally a lightweight tracker rather than a full CRM — just enough structure to keep good speaking opportunities from slipping past a deadline.
