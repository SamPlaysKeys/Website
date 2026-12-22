---
title: "UMA OS (Umamusume Multi-Agent Orchestration System)"
description: "A high-speed, Umamusume-themed agent coordination architecture engineered for OpenCode."
date: 2026-01-01 # TODO: verify project start/release date
weight: 10
status: active
repo: "https://github.com/SamPlaysKeys/Uma-Multi-Agent-Orchestration-System"
language: "Python"
license: "MIT"
image: "banner.png"
image_alt: "UMA OS banner showing four neon-outlined Umamusume runners in silhouette framing glowing 'UMA OS — Umamusume Multi-Agent Orchestration System' text over a dark cyberpunk terminal grid."
image_caption: "Banner from the UMA OS repository. Umamusume: Pretty Derby and its characters are the property of Cygames, Inc.; this is an unofficial, non-commercial fan project."
# -----------------------------------------------------------------------------
# Project image front matter reference (see also README.md):
# - image: bundle-relative image filename (processed to responsive WebP;
#   falls back to a themed 16:9 header on cards when omitted)
# - image_alt: descriptive alt text for the project page hero image
# - image_caption: optional caption/credit below the hero image (supports Markdown)
# -----------------------------------------------------------------------------
tags:
  - OpenCode
  - Multi-Agent
  - AI
  - Python
links:
  - title: "Horse-girl Harness: Proofs For AI Development, Inspired By Comedy"
    url: "/speaking/talks/horse-girl-harness-proofs-for-ai-development/"
    type: talk
---

A high-speed, Umamusume-themed agent coordination architecture engineered for [OpenCode](https://opencode.ai) — the multi-agent setup I use for my own AI-assisted engineering workflows.

## What’s in the project

- **Seven specialized OpenCode agents:** Primary orchestrators (`symboli`, `tracen-lounge`) and five specialists (`spe-chan`, `super-creek`, `tachyon`, `biwa`, `golshi`) with explicit tool permissions and delegation boundaries.
- **Capability-tiered model config (`uma-config.yaml`):** Decouples agent personas from provider presets (`configure.py` writes local overrides to `~/.config/opencode/opencode.jsonc`).
- **Live model & local decision-server discovery (`model-roster`):** Queries active models and local LM Studio / StartLux decision endpoints via Python scripts.
- **Native OpenCode V2 plugin (`opencode-uma-os`):** Injects context hooks, exposes `set_uma_model`, and renders a Solid JSX status ticker in the TUI.
- **Symlink or copy installer (`./install.sh`):** Deploys agents, skills, slash commands (`/help-uma-os`, `/uma-model`), and the compiled plugin into `~/.config/opencode/`.
