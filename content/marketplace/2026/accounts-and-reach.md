---
title: "A handful of accounts reach a large share of homes"
weight: 2
finding: 2
navLabel: "2. Accounts and reach"
group: "Findings"
toc: true
summary: "Ten accounts publish the integrations behind 30.5% of integration installs (541,535 of 1,772,632). Whoever holds one of those logins can ship an update to all of them."
lede: "4,424 GitHub accounts publish the Marketplace's 6,753 integrations and cards, and 3,398 of them (76.8%) publish just one. Installs are spread far less evenly. Ten accounts publish the integrations behind 30.5% of integration installs (541,535 of 1,772,632)."
todo:
  - title: "Your GitHub account"
    url: "/security/controls/account/"
    text: "[Your GitHub account](/security/controls/account/) covers two-factor login, tokens and a second maintainer, and [Branch and tag protection](/security/controls/branches-and-tags/) keeps a stolen token from rewriting what users install."
---

Each of those accounts can offer an update to every home that runs its projects, and so can anyone who gets into the account.

## Where the installs are {#installs}

{{< chart id="concentration" >}}

An account doesn't need many projects to reach that many homes. Of the 31 accounts with 10,000 or more installs, 16 publish a single project.

## Accounts that publish five or more projects {#one-login}

137 accounts publish five or more projects, 1,192 projects in all (17.7% of the Marketplace). For 72 of the 137 (52.6%), every release so far came from the same single account.

Organizations are more common among them. 17 of the 137 (12.4%) publish from a GitHub organization, against 307 of all 4,424 accounts (6.9%). An organization lets several people share a project and can require two-factor login for everyone in it, but whether it does isn't visible from outside.
