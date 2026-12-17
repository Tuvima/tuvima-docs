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

The first run is planned to take about 10 minutes plus the model download, which depends on your internet speed (a 34 GB model takes about 6 minutes at 100 MB/s).

## Before you start

- A PC that meets the [requirements](../reference/requirements.md), especially an NVIDIA RTX 50-series graphics card
- About 60 GB of free disk space on a fast drive

## Install Onyx Studio

1. Download the installer for Windows or Linux from the project's releases page.
2. Run it. No admin rights are needed.
3. Open Onyx Studio. The setup screen starts on its own.

## Let setup check your PC

Setup runs each check in turn and shows a green tick or a clear fix:

1. **Graphics card.** It looks for an RTX 50-series card. With any other card, setup stops and explains that Basalt can't run on it.
2. **Driver.** It needs NVIDIA driver 580 or newer. If yours is older, setup links to NVIDIA's driver page; update, then select **Re-check**.
3. **Linux only: system libraries.** Basalt needs a recent Linux (for example Ubuntu 24.04). On older systems, setup explains the options.
4. **Basalt.** It downloads the latest Basalt release and checks its signature, so a tampered file is refused.
5. **Supporting tools.** It sets up Python and NVIDIA's cuBLAS math library, which Basalt needs.
6. **Health check.** It runs Basalt's own checks and shows the results as a checklist.

## Download your first model

When the checks pass, Onyx Studio suggests a model that fits your PC. For a 16 GB card, that is Qwen4-35B-A3B. Select **Download and start**. You can pause the download, close the app, and resume later.

## Check the result

When the model has loaded, the status dot turns green and the Chat screen opens. Type a message; the reply streams in, with its speed shown underneath.

## Next steps

- [Requirements](../reference/requirements.md)
- [What is Onyx Studio?](what-is-onyx-studio.md)
