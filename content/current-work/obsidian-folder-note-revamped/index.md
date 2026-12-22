---
title: "Folder Note Revamped (Obsidian Plugin)"
description: "Plugin to add description note to a folder for Obsidian, revamped for Obsidian 1.15+."
date: 2026-01-01 # TODO: verify project start/release date
weight: 20
status: active
repo: "https://github.com/SamPlaysKeys/obsidian-folder-note-revamped-plugin"
homepage: "https://community.obsidian.md/plugins/folder-note-revamped"
language: "JavaScript"
license: "MIT"
image: "listing.png"
image_alt: "Obsidian Community Plugins page for Folder Note Revamped by samplayskeys showing 704 downloads, an Add to Obsidian button, Health: Excellent and Review: Satisfactory ratings, and the plugin overview banner."
image_caption: "Folder Note Revamped on the [Obsidian community plugins listing](https://community.obsidian.md/plugins/folder-note-revamped) · Screenshot taken December 22, 2026"
tags:
  - Obsidian
  - Plugin
  - JavaScript
upstream:
  name: "xpgo/obsidian-folder-note-plugin"
  url: "https://github.com/xpgo/obsidian-folder-note-plugin"
  note: "Forked from xpgo's original Obsidian Folder Note plugin and updated to compile to ES2018 so it loads cleanly in Obsidian 1.15+."
links:
  - title: "Obsidian Community Plugin Listing"
    url: "https://community.obsidian.md/plugins/folder-note-revamped"
    type: website
---

A maintained revamp of [xpgo's Obsidian Folder Note plugin](https://github.com/xpgo/obsidian-folder-note-plugin) that attaches folder-specific notes for descriptions, linking, and card-style `ccard` folder overviews inside Obsidian vaults.

## Why this revamp exists

The original plugin had not been updated since 2021 and compiled to ES5, causing Obsidian 1.15+ (where `Plugin` is a native ES6 class) to fail on load. This fork compiles to ES2018, fixes the Rollup build configuration, and updates editor API usage (`view.editor`) so existing folder notes continue working on modern Obsidian.

## Highlights

- **Three folder note methods:** Inside-Folder (`myFolder/myFolder.md`), Outside-Folder (`myFolder.md`), or Index-File (`_about_.md`).
- **Card & strip overviews (`ccard`):** Generate folder content card grids or strips inside notes.
- **Community plugin availability:** Published under the `folder-note-revamped` ID so it installs cleanly alongside or in place of the original plugin.
