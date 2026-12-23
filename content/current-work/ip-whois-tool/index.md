---
title: "IP WHOIS Lookup Tool"
description: "A python command-line tool for looking up WHOIS information"
date: 2025-01-01 # TODO: verify project start/release date
draft: true # Drafted/hidden from published site for now
weight: 30
status: active
status_note: "Being revamped"
repo: "https://github.com/SamPlaysKeys/ip_whois_tool"
language: "Python"
license: "MIT"
tags:
  - Python
  - CLI
  - WHOIS
  - Networking
links: []
---

A Python command-line tool (`ip-whois` / `ip-lookup`) for looking up WHOIS information for IP addresses using multiple resolver methods.

**Current status:** Being revamped.

## Features in the repository

- **Multiple resolver methods with fallback:** Supports IPWhois (RDAP), Python-WHOIS, and the system `whois` command.
- **Batch & parallel lookups:** Accepts single IPs, multiple `-i` flags, or an input file (`-f`), with configurable worker threads and rate limiting.
- **Caching & export formats:** Built-in query cache plus CSV, JSON, and formatted text output.
