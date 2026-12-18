---
title: Get started
description: Install Onyx Studio, let it check your PC and set up Basalt, and get to your first chat in about 10 minutes plus the model download.
audience: user
category: tutorial
product_area: onyx-studio
status: early-access
---

:::note[Early access]
Onyx Studio is new. Expect rough edges, and please report anything that goes wrong on the project's issues page.
:::

The first run takes about 10 minutes plus the model download, which depends on your internet speed (a 34 GB model takes about 6 minutes at 100 MB/s). You don't need any technical knowledge.

## Before you start

- To run models on this PC: a PC that meets the [host requirements](../reference/requirements.md#what-a-host-needs), especially an NVIDIA RTX 50-series graphics card. Any other computer can still use Onyx Studio as a client.
- About 60 GB of free disk space, ideally on a fast SSD

## Install Onyx Studio

1. Download the installer for your computer from the [releases page](https://github.com/Tuvima/onyx-studio/releases): `.exe` or `.msi` for Windows, `.AppImage` or `.deb` for Linux, `.dmg` for a Mac (client only).
2. Run it. It installs for you only, so it never asks for an admin password.
3. The installers are not code-signed yet. On Windows, if SmartScreen says "Windows protected your PC", choose **More info**, then **Run anyway**. On a Mac, right-click the app, choose **Open**, then **Open** again.
4. Open Onyx Studio. A short setup guide starts on its own. You can close it at any step and carry on later.

## Follow the setup guide

Each screen asks one question in everyday words and recommends an answer.

1. **Welcome.** Onyx Studio explains what it will do. Nothing is downloaded until you say so.
2. **Check this PC.** It checks your graphics card, driver, processor, memory and disk, and tells you the result in plain words. If something needs fixing, such as an old NVIDIA driver, it says what to do and offers **Check again**. If this computer can't run models itself, it is set up as a client instead: see [Use Onyx Studio on another computer](#use-onyx-studio-on-another-computer).
3. **Where things go.** Onyx Studio shows where the app keeps your settings and chats, and suggests a folder for the Basalt engine and one for your models. Models are large (25 to 35 GB each) and part of each model is read from the drive while it answers, so it suggests your fastest drive with the most room and warns you if a drive is slow or nearly full. You can also choose to **start Onyx Studio with Windows**, so it waits in the system tray ready for your phone or other computers.
4. **What would you like to do?** Tick one or more: *Chat and write*, *Help with code*, *Understand pictures*, *Understand videos*, *Read long documents*.
5. **Your model.** Onyx Studio recommends the model that does everything you ticked and fits your PC best, with a fit label: *Fits on GPU* or *Runs with RAM help*. Select **Download and set up**.
6. **Setting things up.** One screen shows each step: installing Basalt (checked against its official signature), video support if you asked for it, downloading your model (checked when it finishes, and resumed if interrupted) and starting the AI.

## Check the result

When setup finishes, select **Start chatting**, or pick one of the suggested first messages. The reply streams in, with its speed shown underneath.

## Day to day

- **Projects** keep related chats together, with instructions every chat in the project starts with and files the AI can read.
- The **model picker** at the top of a chat has three tabs: models on this PC, **Get models** to find and download more (or paste a Hugging Face link), and **Cloud** for ChatGPT, Claude and others if you add a key. Switching model keeps the whole conversation.
- **Settings › When it runs** chooses whether Onyx Studio starts with your computer and how soon it frees your graphics card when nobody is using it. On Windows, the first question after a rest can take up to about 40 seconds while the model loads.
- **Settings › General** has a **Simple** view and an **Advanced** view with every Basalt option. Onyx Studio checks that a change will fit your PC before saving it, and **Use recommended settings** puts everything back.

## Use Onyx Studio on another computer

A Mac, a laptop or a PC without an RTX 50-series card installs Onyx Studio as a client:

1. On the PC that runs your models, open **Settings › Devices** and turn on sharing. It shows a 6-digit code and a security fingerprint.
2. Install and open Onyx Studio on the other computer. It explains that this computer can't run models itself, then lists the host PCs it finds on your home network. Pick yours, or type its address.
3. Type the 6-digit code, and check that the fingerprint matches the one on the host. The code only works with your host, so another computer on the network can't use it. After three wrong tries, make a new code on the host.
4. Chat, browse and download models as if you were on the host. Paired devices use only the models on your PC unless you turn on **Let paired devices use my cloud models** (cloud models are paid). Remove a device at any time in **Settings › Devices**; it is cut off within a few seconds.

Prefer not to use a host? Choose **Use a cloud AI** and add an API key from OpenAI, Anthropic or another provider instead.

## Next steps

- [Requirements](../reference/requirements.md)
- [What is Onyx Studio?](what-is-onyx-studio.md)
