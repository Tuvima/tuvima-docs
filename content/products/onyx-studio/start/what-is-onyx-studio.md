---
title: What is Onyx Studio?
description: Onyx Studio is a planned desktop app that makes the Basalt AI engine as easy to use as LM Studio, on NVIDIA RTX 50-series PCs.
audience: user
category: explanation
product_area: onyx-studio
status: target-state
---

Onyx Studio is a planned app that lets anyone run powerful AI models on their own PC, without needing to know about AI or computers. It installs and runs [Basalt](https://github.com/jesdga95/basalt), a fast engine for running AI models, and makes every technical choice for you. It is not available yet.

## Why Basalt needs an app

Basalt is built only for NVIDIA RTX 50-series graphics cards, and that focus makes it fast: in testing, the Qwen4-35B-A3B model answered at about 200 tokens per second on a single RTX 5080. Setting Basalt up today means downloading releases, installing Python tools and NVIDIA's math libraries, and writing settings files by hand. Onyx Studio is planned to do all of that for you.

## What it will do

- **Guide you step by step.** Setup asks plain questions, such as where to keep your models and what you want to do, and recommends an answer each time.
- **Install Basalt for you.** It checks your graphics card, driver, memory and disk, downloads the official Basalt release, checks that the download is genuine, and sets up everything Basalt needs. You won't need a terminal, admin rights or NVIDIA's full CUDA toolkit.
- **Show models that fit.** Each model gets a plain label: *Fits on GPU*, *Runs with RAM help* or *Won't run*. The label comes from Basalt's own memory planner, so it reflects your actual hardware.
- **Download reliably.** Models are 25 to 35 GB. Downloads show progress and pick up where they left off if interrupted.
- **Choose the settings for you.** Onyx Studio picks fast, safe settings for your PC and your goals. Power users can open an **Advanced** view and change any Basalt setting, with a check that the change will fit before it is saved.
- **Chat about text, pictures, videos and documents.** Streaming replies, saved conversations, and a choice of how hard the model thinks.
- **Show what's happening.** A dashboard shows speed and where the model sits across your graphics card, memory and SSD.
- **Connect your other apps.** Basalt speaks the same language as OpenAI's and Anthropic's services, so coding tools and your own apps can use the models on your PC.

## Which devices it works on

Only a Windows or Linux PC with an NVIDIA RTX 50-series card can run the models. A Mac app and phone apps are planned later: they will use a Basalt PC on your home network after you pair them with a code.

## How it relates to Basalt

Onyx Studio is an independent project. It uses Basalt exactly as published, without changing it. If you stop using Onyx Studio, Basalt and your downloaded models keep working on their own.

## Privacy

Onyx Studio is planned to run entirely on your PC. It sends no usage data. It contacts only GitHub (for Basalt releases), Hugging Face (for models) and the Python package index (for Basalt's own tools), and only when it is installing or downloading.

## Next steps

- [Get started](getting-started.md)
- [Check the requirements](../reference/requirements.md)
