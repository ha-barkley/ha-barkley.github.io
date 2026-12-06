---
title: "disclosure.yaml"
sideTitle: "disclosure.yaml"
navLabel: "The spec, version 1"
eyebrow: "An open spec for Home Assistant integrations, cards and apps"
lede: "A file where an integration, card or app lists what it connects to, the credentials it handles and any pages that open without a login. Anyone can read it, and any JSON Schema validator can check it."
description: "disclosure.yaml, version 1: a file where a Home Assistant integration, card or app lists what it connects to and handles, with a JSON Schema to check it."
toc: true
---

## What the file is for {#purpose}

Home Assistant integrations, cards and apps can reach a lot. An integration runs inside Home Assistant itself, and a card runs on the same page as the user's login. Users and reviewers can read the code, but working out from code which servers a project talks to, and why, takes time.

`disclosure.yaml` is the developer's own account of that, in a form people can read and tools can check. Nothing in it is proven, so a tool that reads it should show it as what the developer says, compare it with what it finds in the code, and point out where the two differ. A connection listed in the file isn't safe because it's listed.

When the code shows something different from the file, the code wins. A tool should go by what it found and show the developer's statement beside it. A difference isn't a sign of bad intent. Often the developer didn't know, and that's exactly what the comparison is for. Where a tool can't see something at all, such as how long a token lasts, it can show the developer's answer as theirs, but it shouldn't treat that answer as checked.

## Where it goes {#where}

At the root of the repository, named `disclosure.yaml`, and changed in the same commit as the code it describes. When the repository holds more than one integration, card or app, one file covers them all, and entries can say which one they're about with `component`.

Every section is optional, and the difference between leaving a section out and leaving it empty matters. A section that's missing means "not stated". An empty list (`[]`) means "none", so `telemetry: []` says the project sends no telemetry. The same goes for `sends`: `sends: []` says the requests carry nothing beyond the request itself.

Every entry can carry a `note` and a `component`. Any key that starts with `x-` is allowed anywhere, for details a developer or a tool wants to try out. Every other key is checked.

YAML reads some bare words as something else: `on`, `off`, `yes` and `no` can turn into true and false. Put quotes around a value like that when you mean the word.

## The fields {#fields}

The file starts with `version: 1`, which is required. Then any of these sections, each a list of entries.

### connections {.field}

Servers outside Home Assistant that the project contacts.

| Field | Required | What it says |
|---|---|---|
| `source` | yes | Where the connection starts: `home_assistant` (Home Assistant itself) or `browser` (the browser showing the dashboard) |
| `destination` | `destination` or `destination_set_by` | The server it goes to: a host name, `*.` plus a domain for any of its subdomains, or an IP address. A list of them is fine when everything else in the entry is the same |
| `destination_set_by` | `destination` or `destination_set_by` | Who supplies the address when it isn't written in the code: `setup` (the user enters it while setting it up), `setting` (a setting the user can change later) or `server_reply` (a server's answer says where to go next) |
| `port` | no | Only when it isn't the usual port for the protocol |
| `purpose` | yes | Why, in a sentence |
| `run_by` | no | Who runs the server: `developer` (the project's developer), `vendor` (the company or public body whose device or service the project is for), `third_party` (anyone else, such as a map tile service) or `user` (the user's own device or server) |
| `run_by_name` | no | Their name, such as a company or a town |
| `network` | no | Where the server is: `home` (the user's home network), `internet`, or `either`, depending on the user's setup |
| `encrypted` | no | `always`, `never`, or `setting` when a setting decides |
| `encryption_setting` | when `encrypted` is `setting` | The setting that turns encryption on |
| `when` | yes | `always`, `setting` (only when a setting turns it on) or `user_action` (only when a person does something, such as opening a popup) |
| `setting` | when `when` or `destination_set_by` is `setting` | The setting's name, as users see it or write it |
| `condition` | no | The exact condition in words, when it's more than one setting |
| `on_by_default` | no | `true` when the setting that turns it on is on out of the box |
| `sends` | no | What the requests carry, from the list below |

`sends` can list:

| Value | Means |
|---|---|
| `ip_address` | The user's IP address. Every request carries it, so list it when it matters to the service, such as a map or weather service that also gets `map_area` or `physical_location` |
| `physical_location` | Coordinates or a street address: the home's, a person's or a device's |
| `map_area` | The part of a map being viewed |
| `entity_states` | States or attributes of Home Assistant entities |
| `credentials` | A password, token or key the user gave |
| `device_ids` | Serial numbers, MAC addresses or account ids of devices |
| `ha_address` | The address of the user's Home Assistant, for example in a `Referer` header |
| `media` | Camera images, audio or video |
| `personal_details` | A name, email address or phone number |
| `versions` | The project's or Home Assistant's version |

### links {.field}

Sites the project only links to. They open when a person selects the link. Each entry has a `host` or a `url`, and can have a `purpose`.

### pages {.field}

Pages and endpoints the project adds that answer without a Home Assistant login.

| Field | Required | What it says |
|---|---|---|
| `path` | yes | The path, starting with `/` |
| `protection` | yes | What stands in for the login: `none` (nothing, so anyone who can reach Home Assistant gets an answer), `own_token` (the project checks a token of its own), `signed_link` (a link Home Assistant signed) or `webhook` (a Home Assistant webhook id) |
| `local_only` | no | `true` when it only answers on the local network |
| `purpose` | yes | Why it opens without a login |
| `checks` | no | What the project checks itself before it answers |

### credentials {.field}

Passwords, tokens and keys the project asks the user for.

| Field | Required | What it says |
|---|---|---|
| `what` | yes | What it is, such as "the Petal Garden account password" |
| `asked_in` | yes | `config_flow`, `options_flow`, `yaml`, `card_config` or `environment` |
| `stored_in` | no | `config_entry`, `secrets_yaml`, `card_config` or `own_storage` |
| `sent_to` | yes | The hosts it goes to. `setup_address` means the address the user entered at setup |

### login_tokens {.field}

Home Assistant login tokens the project creates, reads or hands on. Tokens the user pastes in for another service go under `credentials`.

| Field | Required | What it says |
|---|---|---|
| `kind` | yes | `long_lived`, `refresh` (it can make new access tokens), `access` (short-lived) or `dashboard_session` (the token of the person using the dashboard, which a card can read in the browser) |
| `admin_user` | no | `true` when the token belongs to an administrator |
| `lifetime` | no | How long it lasts, such as `30 minutes` or `365 days` |
| `given_to` | no | Where it goes outside Home Assistant: hosts, or `setup_address`. An empty list says it stays in Home Assistant, or in the browser for a `dashboard_session` |
| `purpose` | yes | Why the project needs it |

### home_assistant_access {.field}

Parts of Home Assistant the project uses beyond its own entities and settings. Each entry has `uses` and a `purpose`.

| `uses` | Means |
|---|---|
| `secrets_file` | Reads `secrets.yaml` |
| `other_apps_settings` | Reads other integrations' options |
| `other_apps_credentials` | Reads other integrations' stored passwords, tokens or keys |
| `user_list` | Reads the list of users |
| `change_users` | Adds, changes or removes users |
| `login_store` | Reads Home Assistant's login store |
| `storage_files` | Reads or writes files in `.storage` directly |
| `supervisor_api` | Calls the Supervisor API |
| `location_history` | Reads location history for many entities at once |
| `patches_home_assistant` | Replaces or wraps Home Assistant's own code while it runs |
| `actions` | Runs actions on entities that aren't its own, or actions that change Home Assistant itself. List them in `actions`, such as `[lock.unlock, homeassistant.restart]` |

### embedded_keys {.field}

Keys, tokens and certificates written into the code the project ships.

| Field | Required | What it says |
|---|---|---|
| `file` | yes | The file it's in |
| `kind` | yes | `vendor_client_key`, `vendor_certificate`, `public_key`, `test_value` or `service_key` (a key for a service the developer runs) |
| `same_for_every_user` | yes | `true` or `false` |

### telemetry {.field}

Usage statistics, analytics and crash reports.

| Field | Required | What it says |
|---|---|---|
| `destination` | yes | Where it goes, one host or a list |
| `type` | yes | `usage_stats`, `analytics` or `crash_reports` |
| `contents` | yes | What's in a report, and how often it's sent |
| `on_by_default` | yes | `true` when it's on out of the box |
| `setting` | no | The setting that turns it on or off |
| `run_by`, `run_by_name` | no | Who runs the server, as in connections |
| `sends` | no | From the same list as connections |

### encoded_content {.field}

Large base64, hex or compressed content in the code. Each entry has the `file` and a `kind`: `image`, `font`, `key`, `lookup_table`, `data` or `code`.

### compiled_code {.field}

Compiled files the project ships, such as native modules or Python bytecode.

| Field | Required | What it says |
|---|---|---|
| `file` | yes | The compiled file |
| `built_by` | yes | `ci` (a public build workflow made it) or `developer` (built on the developer's own machine) |
| `built_from` | no | A link to its source code |

### runtime_downloads {.field}

Code the project downloads and runs while it runs.

| Field | Required | What it says |
|---|---|---|
| `what` | yes | What it is |
| `kind` | yes | `python_package`, `javascript`, `script`, `lua` or `binary` |
| `destination` or `destination_set_by` | one of them | Where it comes from: a host or URL, or who supplies the address, as in connections |
| `setting` | when `destination_set_by` is `setting` | The setting's name |
| `pinned` | yes | `true` when the project asks for one exact version or checks a checksum |

### generated_files {.field}

Files the project writes outside its own storage, such as a card it copies into `www/`. Each entry has the `path`.

## An example file {#example}

A made-up integration that also ships a map card. Its hosts use the reserved `.example` domain.

{{< staticfile path="disclosure/v1/sample.yaml" >}}

## Checking a file {#checking}

Copy the schema into your repository, for example as `.github/disclosure.schema.json`, and check the file against that copy. That way your build doesn't depend on this site. Any validator that supports JSON Schema draft 2020-12 works, for example:

```
check-jsonschema --schemafile .github/disclosure.schema.json disclosure.yaml
```

Editors that use the YAML language server, such as Visual Studio Code with its YAML extension, check the file as you type when its first line points at your copy:

```
# yaml-language-server: $schema=.github/disclosure.schema.json
```

You can point at [the published schema](/disclosure/v1/schema.json) directly instead. Its address and its contents never change, but your build then depends on this site being up.

The SHA-256 of version 1's schema is {{< sha256 path="disclosure/v1/schema.json" >}}. A copy with the same hash is the published version.

## Changes between versions {#versions}

Version 1 is fixed. Once it's published, neither its schema nor the rules on this page change, so a file that's valid today stays valid. New sections, fields or values go into version 2, with its own schema at `/disclosure/v2/schema.json` and `version: 2` in the file.

This spec, its schema and the example file are dedicated to the public domain under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Anyone can copy, change and use them for any purpose, without asking and without credit.
