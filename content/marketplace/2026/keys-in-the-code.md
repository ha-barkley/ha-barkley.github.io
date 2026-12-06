---
title: "Some projects ship keys in their code"
weight: 6
finding: 6
navLabel: "6. Keys in the code"
group: "Findings"
toc: true
summary: "58 projects have something that looks like a key in the code they ship. Most (41 of 58) are a vendor's own client key or certificate, the same for every user."
lede: "A key inside an integration or card can mean your install connects to something the developer controls, so I looked for them. 58 projects have something that looks like a key in the code they ship. Most of them (41 of 58) are a vendor's own client key or certificate, copied from the vendor's app and the same for every user."
todo:
  - title: "Secrets"
    url: "/security/controls/secrets/"
    text: "[Secrets](/security/controls/secrets/) covers asking users for their own credentials instead of shipping yours, and [Security policy](/security/controls/security-policy/) gives people a private way to tell you when they find one."
---

## How many matches turned out to be keys {#funnel}

In most of the 907 projects with a match, it's in tests or documentation, which never get installed.

{{< chart id="keyfunnel" >}}

## What the keys are {#kinds}

{{< chart id="keykinds" >}}

If any of them turns out to be an important exposure, I'll tell the repository's owner privately.

Only 13 of the 58 projects have GitHub's private vulnerability reporting turned on.
