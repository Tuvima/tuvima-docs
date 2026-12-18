---
title: Run Onyx Studio without a window
description: Use server mode so a PC shares its models with your phone and other computers, with no window open, and decide which paired devices may manage it.
audience: user
category: guide
product_area: onyx-studio
status: early-access
---

:::note[Early access]
This feature is new in Onyx Studio 0.6. Expect rough edges, and please report anything that goes wrong on the project's issues page.
:::

Server mode runs Onyx Studio in the background, with no window and no tray icon. The PC still shares its models with your paired phones and computers. It suits a PC in a cupboard or a desk you rarely sit at.

## Start server mode

1. Open a terminal on the PC that runs your models.
2. Type `onyx-studio --server`.
3. Onyx Studio starts sharing. Nothing else appears on screen.

To pair a new device at the same time, type `onyx-studio --server --pair`. The terminal prints a 6-digit code, the security fingerprint and a QR code. They are shown once and are never written to the log. For a new code later, run `onyx pair` (see [the onyx command](onyx-command.md)).

Only one copy of Onyx Studio can host at a time. If the app or server mode is already running, a second one says so and doesn't start. While server mode runs, open **Settings › Devices** in a normal window and it tells you that sharing and pairing are managed by the copy with no window. Use the onyx command, or stop server mode first.

## Start at sign-in without a window

To have this happen by itself, open **Settings › General › Advanced** and turn on **Start at sign-in without a window**. Onyx Studio then starts in the background each time you sign in to the computer. No administrator rights are needed.

This switch and **Start with the computer** (in the Power settings) are two ways to start at sign-in, so turning one on turns the other off.

## Linux needs a screen

On Linux, server mode still needs a desktop session or a virtual display. If there is neither, it says so and doesn't start. A virtual display works, for example `xvfb-run onyx-studio --server`.

## Where the log is

Server mode keeps a short log in Onyx Studio's data folder, at `logs/server.log`. It records that sharing started and when a pairing code was shown. It never holds the code.

## Manage it from a paired device

A paired device always works as a client: it can chat, start or stop the AI and download models. To let a device do more, see [Let a device manage this PC](manage-this-pc.md).

## Next steps

- [Use the onyx command](onyx-command.md)
- [Get started: use Onyx Studio on another computer](../start/getting-started.md#use-onyx-studio-on-another-computer)
