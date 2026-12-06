---
title: "About the scan"
weight: 100
navEnd: true
toc: true
lede: "The Marketplace's list had 5,545 integrations and 1,214 cards on November 22, 2026, 6,759 projects in all. Barkley scanned 6,753 of them. Three repositories were gone, and three downloads were over 256 MB. In five more, some checks timed out on a big file."
---

## How it was done {#how}

Barkley reads a project's code without running it. For each one it downloaded what the Marketplace would install and ran its rules over the code. Facts about the projects come from GitHub's public data for the same repositories, read during the scan and in the two days after it. Install counts come from Home Assistant's opt-in analytics, which only count installations that share them.

## Where AI was used {#ai}

I build Barkley with AI help (Claude), and the numbers on these pages come from Barkley's rules and GitHub's data, not from AI. AI was used twice. It read the code of the 92 projects Barkley flagged and said what that code does, and I spot-checked its verdicts. It also helped sort the 58 keys by the code around them, without seeing the keys.

## What the numbers can't show {#limits}

Each chart's limits are written under it. A few apply to all of them. Only projects still in the list on November 22 are counted. A scan sees what's in the code and the public repository, not what developers do by hand or on their own machines. Any project can change the day after.

## The data {#data}

These pages show aggregates only. No project, repository or developer is named, and every percentage is shown with the two counts it comes from.

The scan also turned up false alarms in Barkley itself. Barkley 0.15 changes several of the rules behind them.
