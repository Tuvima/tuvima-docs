---
title: Let a device manage this PC
description: Choose which paired phones and computers may change settings, delete models, update the engine and measure speed on your PC. It is off by default.
audience: user
category: guide
product_area: onyx-studio
status: early-access
---

:::note[Early access]
This feature is new in Onyx Studio 0.6. Expect rough edges, and please report anything that goes wrong on the project's issues page.
:::

A paired phone or computer can always chat with your models. **Can manage this PC** is a separate permission for the few things that change the PC itself. It is off for every new device, and you set it per device.

## What every paired device can always do

- Chat, and use projects, saved instructions and search.
- Start or stop the AI.
- Start, pause or cancel model downloads.
- See the models, the speed and the settings.

## What needs "Can manage this PC"

- Change the PC's settings.
- Delete models.
- Check for, install or go back from a Basalt update.
- See the list of paired devices, and remove one.
- Measure speed.

## What no other device can do

Some things only work on the PC itself, even for a device that can manage it. These include turning **Can manage this PC** on or off, turning sharing and pairing on, changing which folders the AI may read, and adding connections.

## Turn it on for a device

1. On the PC, open **Settings › Devices**.
2. Find the device under **Paired devices**.
3. Turn on the switch beside **Can manage this PC**.

Turn it off the same way. You can also use `onyx devices manage <id> on` or `off` in a terminal. It can't be changed from the phone.

## On the device that manages

A device with permission gets a **Manage this PC** tab in Settings. It has buttons to check for Basalt updates and update or go back, the list of devices with **Remove**, **Measure speed**, and links to Settings and Models, which work on the PC.

A device without permission sees: "Ask the owner to turn on 'Can manage this PC' for this device on the PC."

## Next steps

- [Run Onyx Studio without a window](server-mode.md)
- [Use the onyx command](onyx-command.md)
