---
title: "The Marketplace grew 30‑fold as AI coding tools arrived"
weight: 1
finding: 1
navLabel: "1. Growth and AI tools"
group: "Findings"
toc: true
summary: "4,456 integrations and cards joined the list in 2026, against 148 in 2024. 2,223 of the 2026 projects already showed signs of an AI coding tool when they joined."
lede: "4,456 integrations and cards joined the Marketplace's list in 2026, up to November 22, against 148 in all of 2024. Half of the 2026 projects (2,223 of 4,456) already showed signs of an AI coding tool on the day they joined. The timing lines up, but these numbers can't say whether one caused the other."
todo:
  - title: "Where to start"
    url: "/security/#where-to-start"
    text: "If you started a project this year, [Where to start](/security/#where-to-start) in the security controls lists the first habits worth setting up, in order. They're the same whether or not you use an AI coding tool."
---

{{< note title="What counts as AI-assisted" >}}
A project's history has a commit co-authored or made by an AI coding tool, or a file such a tool uses, like CLAUDE.md, AGENTS.md or a .cursor folder. That shows a tool was used at some point. It doesn't show how much of the code the tool wrote. Commits by update bots don't count.
{{< /note >}}

## When projects joined the list {#growth}

{{< chart-joined-ai >}}

{{< limits shows="When projects first appeared in the list, and whether an AI coding tool had left a sign in their history by that day." cant="AI use that leaves no trace, so the magenta part is a lower bound: some tools leave nothing, and squash merges drop co-author lines. Whether AI tools caused the growth. Only projects still listed are counted, and 6,716 of the 6,753 have a join date." >}}

Older projects took the tools up too. In 2026's last quarter (up to November 22), 2,312 of the 4,663 projects with any commit (49.6%) had at least one AI-assisted commit. Two years earlier it was 2 of 1,004.

## Are AI-assisted projects different? {#compare}

Newer projects differ from older ones anyway, so this compares projects started in the same year. Among 2026 projects, AI-assisted ones more often run a security scanner and an update bot. Pages that open without a login are about as common in both, and the other differences are small.

{{< chart-ai-compare year="2026" >}}

{{< limits shows="Whether habits a scan can see differ between AI-assisted projects and others started the same year." cant="Whether AI tools make code better or worse, or which causes which. Here a project counts as AI-assisted when its last 100 commits or its files today show a sign, which is a slightly narrower test than in the chart above." >}}

In 2025 projects, the scanner gap is wider. 126 of 504 AI-assisted ones (25.0%) run a security scanner, against 32 of 517 others (6.2%).
