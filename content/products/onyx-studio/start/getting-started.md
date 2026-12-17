---
title: Get started
description: How the planned one-click install of Onyx Studio will check your PC, set up Basalt and get you to your first chat.
audience: user
category: tutorial
product_area: onyx-studio
status: target-state
---

:::note[Planned]
Onyx Studio is not available yet. This page describes the planned first run so you can check whether your PC is ready.
:::

The first run is planned to take about 10 minutes plus the model download, which depends on your internet speed (a 34 GB model takes about 6 minutes at 100 MB/s). You don't need any technical knowledge.

## Before you start

- To run models on this PC: a PC that meets the [host requirements](../reference/requirements.md#what-a-host-needs), especially an NVIDIA RTX 50-series graphics card. Any other computer can still use Onyx Studio as a client.
- About 60 GB of free disk space on a fast drive

## Install Onyx Studio

1. Download the installer for Windows or Linux from the project's releases page.
2. Run it. No admin rights are needed.
3. Open Onyx Studio. A short setup guide starts on its own. You can close it at any point and carry on later.

## Follow the setup guide

Each screen asks one question in everyday words and recommends an answer.

1. **Welcome.** Onyx Studio explains what it will do, how long it takes and how much it will download.
2. **Check this PC.** It checks your graphics card, driver, processor, memory and disk, and tells you the result in plain words. If something needs fixing, such as an old NVIDIA driver, it says what to do and gives you a button to start, then **Check again**. If this computer can't run models itself, Onyx Studio sets it up as a client instead: see [Use Onyx Studio on another computer](#use-onyx-studio-on-another-computer).
3. **Choose where to keep your models.** It lists your drives with their free space and speed, and suggests the fastest one with enough room. Each model is one large file of 25 to 35 GB, about the size of a big video game.
4. **Choose what you want to do.** Tick one or more: *Chat and write*, *Help with code*, *Understand pictures and screenshots*, *Understand videos*, *Read long documents and PDFs*.
5. **Get your recommended model.** Onyx Studio suggests the model that does everything you ticked and fits your PC best, with its size and download time. Select **Download and set up**.
6. **Wait for setup to finish.** One progress bar covers Basalt, the tools it needs and the model. Onyx Studio chooses all the technical settings for you.

## Check the result

When the model has loaded, the status dot turns orange and the Chat screen opens with a few suggested first messages, such as asking about a photo you drag in. Type a message; the reply streams in, with its speed shown underneath.

## Change settings later

You never have to change a setting. If you want to, **Settings** has a **Simple** view with three everyday choices (how much of a conversation the AI remembers, how hard it thinks, and a memory saver) and an **Advanced** view with every Basalt option. Onyx Studio checks that a change will fit your PC before saving it, and **Use recommended settings** puts everything back.

## Use Onyx Studio on another computer

A Mac, a laptop or a PC without an RTX 50-series card installs Onyx Studio as a client:

1. Install and open Onyx Studio. It explains that this computer can't run models itself, but can use them.
2. Select **Connect to a host PC on my network**. Onyx Studio lists the host PCs it finds; pick yours, or type its address.
3. On the host PC, Onyx Studio shows a 6-digit code. Type it on the client.
4. Chat, browse models and change settings as if you were on the host.

Prefer not to use a host? Select **Use a cloud AI** and add an API key from OpenAI, Anthropic or another provider instead.

## Next steps

- [Requirements](../reference/requirements.md)
- [What is Onyx Studio?](what-is-onyx-studio.md)
