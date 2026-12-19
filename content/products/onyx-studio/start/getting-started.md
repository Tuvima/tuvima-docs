---
title: Get started
description: Install Onyx Studio, follow the short three-step setup, and get to your first chat in a few minutes plus the model download.
audience: user
category: tutorial
product_area: onyx-studio
status: early-access
---

:::note[Early access]
Onyx Studio is new. Expect rough edges, and please report anything that goes wrong on the project's issues page.
:::

The first time you open Onyx Studio on a PC that can run models, a short three-step setup helps you choose where to keep things and pick a first model. Every step can be skipped, and the AI engine gets ready in the background. The first run takes a few minutes plus the model download, which depends on your internet speed (a 34 GB model takes about 6 minutes at 100 MB/s).

## Before you start

- To run models on this PC: a PC that meets the [host requirements](../reference/requirements.md#what-a-host-needs), especially an NVIDIA RTX 50-series graphics card. Any other computer can still use Onyx Studio as a client.
- About 60 GB of free disk space, ideally on a fast SSD

## Install Onyx Studio

1. Download the installer for your computer from the [releases page](https://github.com/Tuvima/onyx-studio/releases): the `-setup.exe` for Windows, `.AppImage` or `.deb` for Linux, `.dmg` for a Mac (client only).
2. Run it. It installs for you only, so it never asks for an admin password. On Windows you choose the install folder, and Onyx Studio keeps its engine, models, settings and chats inside it.
3. The Windows and Linux installers are not code-signed yet. On Windows, if SmartScreen says "Windows protected your PC", choose **More info**, then **Run anyway**.

## First launch

1. **This PC is checked quietly.** If it can run models, Onyx Studio opens the setup. If it can't, it opens on **Connect**: see [Use Onyx Studio on another computer](#use-onyx-studio-on-another-computer).
2. **Step 1: Where should Onyx keep things?** Models are big, so Onyx suggests the drive with the most free space. If it finds a Basalt you set up yourself, or model files already on your disk, it offers **Use them** so you don't download them again. They stay where they are, and Onyx Studio never moves, copies or deletes them by itself. A tick box installs the Basalt engine (about 400 MB, checked against its official signature) in the folder you chose.
3. **Step 2: Pick your first model.** Three good picks for this PC are shown, with the best one marked **Recommended**. Each shows its size and how well it fits: green fits on your graphics card, amber runs with help from RAM. Select **Download**, or **Skip for now** to choose later. A pick that's already on this PC (one Onyx found in step 1, say) says **On this PC**, and the button becomes **Start chatting with** it instead.
4. **Step 3: Downloading. You can start using Onyx now.** Select **Open Onyx Studio**. The download keeps going in the background, even if you close the window, and resumes after a restart. Progress also shows at the bottom of the sidebar, and a message says when the model is ready, with **Start chat**.

Every step has a skip button (**Skip setup**, then **Close setup** on the last step), and **Back** returns to the step before. Skipping or finishing is remembered, so setup never appears by itself again. If something goes wrong with the engine, the app says what happened and offers **Try again**.

To go through it again, open **Settings › Engine and folders** and choose **Run setup again**. Nothing you already have is changed.

## Day to day

- **Projects** keep related chats together, with instructions every chat in the project starts with and files the AI can read.
- The **model pill** in the chat box switches between models on this PC and cloud models (ChatGPT, Claude and others) if you add a key. Switching keeps the whole conversation. See [Chats](../guides/chats.md#choose-the-model-in-the-chat-box).
- **Settings › Engine and folders** shows where everything is kept, lets you change the engine or models folder, and shows the Basalt engine version.
- **Settings › When it runs** chooses whether Onyx Studio starts with your computer and how soon it frees your graphics card when nobody is using it.
- Settings lists its sections down the left, in three groups: **This app**, **Models** and **This computer**. **Settings › General** has a **Simple** and an **Advanced** view, your own saved presets, and a check that a change will fit your PC before it's saved.
- **Dashboard** shows live speed and memory, and **Test my speed** measures this PC. You can also [share your speed](../guides/share-your-speed.md) with the Basalt community.
- Each model's page shows [what it can do and which version fits](../guides/choose-a-model.md). In a chat you can [edit messages, search and export](../guides/chats.md), and pick [saved instructions](../guides/saved-instructions.md).
- Let the AI [use tools](../guides/tools.md) and [connections](../guides/connections.md), [connect a coding app](../guides/connect-a-coding-app.md), and [compare models or ask for exact answer formats](../guides/compare-and-formats.md).
- [Search Hugging Face and update models](../guides/search-hugging-face.md), [free up space and keep more than one model ready](../guides/keep-models-tidy.md), and [get more speed](../guides/more-speed.md) with several graphics cards, several requests at once and Auto-tune.
- Share this PC without a window with [server mode](../guides/server-mode.md), control it from a terminal with [the onyx command](../guides/onyx-command.md), choose which devices can [manage this PC](../guides/manage-this-pc.md), and let the AI [run code safely](../guides/run-code-safely.md).
- [Speak instead of typing and read replies aloud](../guides/voice.md), and [make a picture](../guides/pictures.md) with a cloud model.
- Links that leave the app [ask first](../guides/links-leaving-the-app.md).

## Updates

- **Onyx Studio** checks for updates each day. When one is ready, the sidebar says **Restart to update**; it never restarts while a reply or a download is running.
- **Basalt** updates appear in Settings › Engine and folders. The new version installs beside the old one, is tested, and the old one comes back on its own if the test fails. **Go back** is always there.

## Uninstall

On Windows, uninstall from **Settings › Apps**. You can choose to also remove downloaded models and the Basalt engine (both ticked) and your chats and settings (unticked). Only files Onyx Studio downloaded itself are removed; anything else in those folders stays.

## Use Onyx Studio on another computer

A Mac, a laptop or a PC without an RTX 50-series card installs Onyx Studio as a client:

1. On the PC that runs your models, open **Settings › Devices** and turn on sharing. It shows a 6-digit code, a QR code and a security fingerprint.
2. Install and open Onyx Studio on the other computer. It lists the host PCs it finds on your home network. Pick yours, or type its address.
3. Type the 6-digit code, and check that the fingerprint matches the one on the host. The code only works with your host. After three wrong tries, make a new code on the host.
4. Chat, browse and download models as if you were on the host. Paired devices use only the models on your PC unless you turn on **Let paired devices use my cloud models** (cloud models are paid). Remove a device at any time in **Settings › Devices**. A device can also change settings or delete models only if you turn on [Can manage this PC](../guides/manage-this-pc.md) for it.

Prefer not to use a host? Choose **Use a cloud AI** and add an API key from OpenAI, Anthropic or another provider instead.

## Phone apps

Android and iPhone apps are in testing and work the same way as another computer: they find your PC on your home Wi-Fi and pair by **scanning the QR code** in Settings › Devices, or by typing the code. Away from home, the phone says to connect to your home Wi-Fi.

## Next steps

- [Requirements](../reference/requirements.md)
- [What is Onyx Studio?](what-is-onyx-studio.md)
