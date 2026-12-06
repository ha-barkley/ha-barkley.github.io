---
title: "Projects that went quiet keep their old problems"
weight: 7
finding: 7
navLabel: "7. Projects that went quiet"
group: "Findings"
toc: true
aliases: ["/marketplace/2026/apps-that-went-quiet/"]
summary: "289 of 6,753 projects haven't changed in over two years. Compared with projects changed in the last six months, they have more stars, more libraries with known vulnerabilities and fewer security habits."
lede: "Most projects are busy, and 5,728 of 6,753 (84.8%) changed in the last six months. The 289 that haven't changed in over two years are still popular, with a median of 19 GitHub stars against 3 for recently changed projects. They're more likely to use a library version with a known vulnerability, and less likely to run anything that would catch it."
todo:
  - title: "Dependencies"
    url: "/security/controls/dependencies/"
    text: "[Dependencies](/security/controls/dependencies/) covers pinning versions and letting a bot propose updates, and [Repository basics](/security/controls/repository/) covers closing what you fix and handing a project over."
---

## How projects compare by when they last changed {#by-last-push}

{{< chart id="quietvuln" >}}

{{< chart id="quietscanner" >}}

## Old build tools in cards {#build-tools}

Cards show the same pattern with their build tools. 94 of 1,212 cards (7.8%) build with a tool that has a known vulnerability. Among cards changed in the last six months it's 35 of 930 (3.8%), and among cards unchanged for over two years it's 30 of 121 (24.8%). A build tool runs on the developer's machine rather than in your home, but it can change what ships.

## Whether issues get closed {#issues}

Of the 2,612 projects with open issues that are old enough to judge, 1,931 (73.9%) closed at least one in the last year, and 306 (11.7%) have never closed one. When nothing gets closed, users can't tell what's been fixed. To find the last close, the scan read the five most recently updated closed issues, so an older close nobody touched again can be missed.
