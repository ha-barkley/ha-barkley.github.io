---
title: "Docs"
weight: 0
navLabel: "Overview"
imported: "Imported from docs/ in Barkley's repository at v0.15.1 (b670615) by tools/import_docs.py. Edit Barkley's docs, not this file."
sideTitle: "Docs"
---

Barkley reads the code of Home Assistant Marketplace (formerly HACS) custom integrations and frontend cards before they run in your home. It runs as an app (add-on) in your Home Assistant sidebar. It downloads the code and reads it, and never runs, builds or installs it.

**Before you rely on it**

- **A clean result doesn't make an integration or card safe.** Barkley only catches what its rules describe, so a clean sniff means none of them matched. It reports what it finds and never blocks, moves or removes anything.
- **Barkley was built with AI assistance** (Claude, via Claude Code) under human direction
  and review. Most of the code and these pages are AI-generated. If that is a dealbreaker
  for you, this project isn't for you. The source and the checks that run on every change are public, and [Permissions and how Barkley is secured](/docs/permissions-and-security/) describes them.
- **The readings come from fixed rules.** Each integration or card gets two, Threat (signs of malicious behavior) and Exposure (what it opens up to someone who isn't an administrator). The optional AI features can explain what a scan found. They can't change a reading, and they're only as good as the model you pick.

## Pages

**Getting started**
- [Installing and updating](/docs/installing-and-updating/)
- [Standalone (no Supervisor)](/docs/standalone/): Home Assistant Container, or Barkley on
  another machine
- [The list](/docs/the-list/): what you see when you open Barkley
- [The page for each integration and card](/docs/an-apps-page/): the sniff report, with the two readings and everything
  under them

**What Barkley does**
- [What gets checked and how the readings work](/docs/checks-and-scoring/)
- [Sniff before you install](/docs/sniff-before-you-install/)
- [What an update would change](/docs/update-comparison/)
- [Auto-sniff and notifications](/docs/auto-sniff-and-notifications/)
- [Advisory re-checks](/docs/advisory-re-checks/)
- [AI explanations](/docs/ai-explanations/)

**Reference**
- [Options](/docs/options/)
- [Diagnostics and troubleshooting](/docs/diagnostics-and-troubleshooting/)
- [Permissions and how Barkley is secured](/docs/permissions-and-security/)
- [FAQ](/docs/faq/)

Found a security problem in Barkley itself? Please report it privately through the repository's Security tab → "Report a vulnerability".
