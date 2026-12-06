---
title: "Few projects have the security basics, and fewer let a check block"
weight: 4
finding: 4
navLabel: "4. Security basics"
group: "Findings"
toc: true
summary: "222 of 6,753 projects have a security policy, an update bot and a security scanner in CI. Of the 909 projects that run a security check, 86 (9.5%) stop a change when it finds something."
lede: "222 of 6,753 projects (3.3%) have a security policy, an update bot and a security scanner in CI, the three level 1 markers that can be checked from outside a project. Of the 909 projects that run a security check, 86 (9.5%) let it stop a change."
todo:
  - title: "Start here"
    url: "/security/"
    text: "[Start here](/security/) explains the three levels. [Checks in CI](/security/controls/ci/) and [Security policy](/security/controls/security-policy/) cover level 1, and [Checks that block](/security/controls/blocking-checks/) covers level 2."
---

## How many projects have each level 1 marker {#level-1}

An update bot is the most common of the three, in 1,602 of 6,753 projects (23.7%). Far fewer have all three.

{{< chart id="level1" >}}

## Security checks that can block a change {#blocking}

A scanner only keeps a problem out of main when main requires it to pass. Otherwise its findings are warnings, and the code can still be merged.

{{< chart id="gating" >}}

## How many projects meet each level's markers {#levels}

{{< chart id="levels" >}}

Another 40 projects require a blocking check but don't meet the level 1 markers, and 38 of them have no security policy.
