---
title: "What you install isn't always what's in the repository"
weight: 5
finding: 5
navLabel: "5. Releases"
group: "Findings"
toc: true
summary: "84 projects publish releases whose code differs from their repository, and in 9 the release adds code the repository doesn't have."
lede: "When you install an integration or card from the Marketplace, you usually get a release, often a zip or a built file. Reviewers and scanners mostly read the repository. In 84 projects the release's code differs from the repository at its tag, and in 9 the release adds code the repository doesn't have at all."
todo:
  - title: "Releases"
    url: "/security/controls/releases/"
    text: "[Releases](/security/controls/releases/) builds the release in CI from a tag on main, so the release matches the code and anyone can check where it came from."
---

## Releases that differ from the repository {#mismatch}

{{< chart id="releases" >}}

## How commits are signed {#signing}

A signature records which account made a commit. GitHub signs commits made on github.com itself, which accounts for most of the signed ones here.

{{< chart id="signing" >}}

## Repositories that changed hands {#ownership}

70 repositories changed hands. 53 moved to a new owner, and 17 had a recent release from a new maintainer. A new owner can publish a release to every home that runs the project.
