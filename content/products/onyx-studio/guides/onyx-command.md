---
title: Use the onyx command
description: Manage Onyx Studio from a terminal with the onyx command, to check status, start models, chat, pair devices and update the engine.
audience: user
category: guide
product_area: onyx-studio
status: early-access
---

:::note[Early access]
This feature is new in Onyx Studio 0.6. Expect rough edges, and please report anything that goes wrong on the project's issues page.
:::

The `onyx` command lets you do common jobs from a terminal, without opening the window. It talks to Onyx Studio while it runs, either as the app or in [server mode](server-mode.md). Most commands need one of them running.

## Add the onyx command

- **Windows:** open **Settings › General › Advanced** and turn on **Add the onyx command**. It adds Onyx Studio's folder to your own list of places the terminal looks (the PATH). Open a new terminal window to use it. It is only for you and only if you turn it on.
- **Linux:** the `.deb` package already has it. There is nothing to turn on, and Settings says it's available. The AppImage doesn't offer this switch.

## Commands

| Command | What it does |
|---|---|
| `onyx status` | Says whether the AI is running, and which model |
| `onyx start` / `onyx stop` | Starts or stops the AI |
| `onyx models list` | Lists the models on this PC |
| `onyx models download <id>` | Downloads a model (add `--pack <file>` for a specific version) |
| `onyx models delete <id>` | Deletes a downloaded model (add `--yes` to skip the question) |
| `onyx models use <id>` | Starts the AI with this model |
| `onyx chat "question"` | Asks the AI; the answer streams in |
| `onyx bench --name <your name>` | Measures speed (stops the AI for a while) |
| `onyx devices list` | Lists paired phones and computers |
| `onyx devices remove <id>` | Unpairs a device |
| `onyx devices manage <id> on` or `off` | Lets a device [manage this PC](manage-this-pc.md) |
| `onyx update check` / `onyx update apply` | Looks for, or installs, a newer Basalt |
| `onyx pair` | Shows a pairing code, fingerprint and QR code |
| `onyx help` | Shows this list |

Add `--json` to any command for output a script can read.

## Uninstall

Uninstalling Onyx Studio removes what it added: the start-at-sign-in entry, the Windows PATH entry and the Linux link for the command. Your other files stay.

## Next steps

- [Run Onyx Studio without a window](server-mode.md)
- [Let the AI use tools](tools.md)
