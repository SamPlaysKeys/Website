---
title: "IP WHOIS Lookup Tool"
description: "A Python command-line tool for looking up WHOIS information"
date: 2025-01-01 # TODO: verify project start/release date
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

A Python command-line tool (`ip-whois` or `ip-lookup`) for looking up WHOIS information for IP addresses using multiple resolver methods.

The tool is being revamped.

## Features in the repository

- **Multiple resolver methods with fallback.** Uses IPWhois (RDAP), Python-WHOIS, and the system `whois` command, with automatic fallback between them.
- **Batch and parallel lookups.** Handles single IPs, multiple `-i` flags, or an input file `-f`, with configurable worker threads and rate limiting.
- **Caching and export formats.** Includes a built-in query cache and writes CSV, JSON, and formatted text output.
