---
title: Requirements
description: The graphics card, driver, operating system, memory and disk that Onyx Studio and the Basalt engine need.
audience: user
category: reference
product_area: onyx-studio
status: target-state
---

Onyx Studio runs the Basalt engine, so its requirements are Basalt's. They are planned requirements until the first release.

## Hardware and system

| Item | Required | Notes |
| --- | --- | --- |
| Graphics card | NVIDIA RTX 50-series (Blackwell) | Basalt runs only on these cards. Other NVIDIA, AMD and Intel cards are not supported. |
| Graphics memory | 16 GB recommended | 35B-class models run on 16 GB cards by keeping part of the model in system memory. |
| Driver | NVIDIA 580 or newer | Use a current driver on Windows. |
| Windows | Windows 10 version 1903 or later, or Windows 11, 64-bit (x64) | Windows on Arm is planned later. |
| Linux | 64-bit (x64) with glibc 2.38 or newer, for example Ubuntu 24.04 | Ubuntu 22.04 is too old for Basalt's ready-made builds. Arm64 is planned later. |
| macOS | Planned as a remote app | A Mac can't run Basalt models, but a planned Mac app will use a Basalt PC on your home network. |
| Phones and tablets | Planned as remote apps | iPhone, iPad and Android apps are planned later, also using a Basalt PC on your home network. |
| System memory | 32 GB recommended | Onyx Studio adjusts Basalt's settings when memory is short. |
| Disk | 60 GB free or more | Each model is 25 to 35 GB. A fast NVMe SSD is recommended, because Basalt reads part of some models from disk. |
| Internet | Needed for setup and model downloads | After that, models on your PC run offline. Cloud models need internet and an API key from their provider. |

## What you don't need

- NVIDIA's full CUDA toolkit: Onyx Studio installs only the cuBLAS library Basalt uses.
- Python: Onyx Studio sets it up on its own.
- Admin rights.

## Models

### On your PC

Onyx Studio lists the models published in Basalt's format, including Qwen4-35B-A3B, Qwen3.8-27B, Gemma 4, DeepSeek-V4.1-Flash and others. Each model's own page on Hugging Face shows its licence. Models in other formats, such as GGUF files used by LM Studio, do not run in Basalt.

### Cloud models (optional)

You can also connect OpenAI (ChatGPT models), Anthropic (Claude), Google (Gemini), OpenRouter, or any server that works like OpenAI's, such as LM Studio. Each needs an API key from that provider, which is usually billed per use and separate from a ChatGPT Plus or Claude Pro subscription.
