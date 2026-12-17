---
title: Requirements
description: The graphics card, driver, operating system, memory and disk that Onyx Studio and the Basalt engine need.
audience: user
category: reference
product_area: onyx-studio
status: target-state
---

Onyx Studio runs the Basalt engine, so its requirements are Basalt's. They are planned requirements until the first release.

## Host or client

Onyx Studio checks your computer the first time it opens and sets it up in one of two roles:

- **Host:** runs the AI models itself. Needs the hardware below.
- **Client:** any other Windows, Mac or Linux computer. It uses a host PC on your home network, after you pair it with a 6-digit code shown on the host, or cloud AI with your own key.

You can re-run the check after upgrading your hardware, or switch roles, in **Settings > This computer**.

## What a host needs

| Item | Minimum | Recommended | Notes |
| --- | --- | --- | --- |
| Graphics card | NVIDIA RTX 50-series (Blackwell) | RTX 5070 Ti or better | Basalt runs only on these cards. Other NVIDIA, AMD and Intel cards can't host. |
| Graphics memory | 8 GB (smaller models only) | 16 GB or more | 35B-class models run on 16 GB cards by keeping part of the model in system memory. |
| Driver | NVIDIA 580 or newer | Latest | Onyx Studio links to NVIDIA's download page if yours is older. |
| Windows | Windows 10 version 1903 or later, or Windows 11, 64-bit (x64) | Windows 11 | Windows on Arm is planned later. |
| Linux | 64-bit (x64) with glibc 2.38 or newer | Ubuntu 24.04 or newer | Ubuntu 22.04 is too old for Basalt's ready-made builds. Arm64 is planned later. |
| Processor | x64 with AVX2 support | 8 cores or more | Almost every desktop processor from the last ten years has AVX2. |
| System memory | 16 GB | 32 GB or more | Onyx Studio adjusts Basalt's settings when memory is short. |
| Disk | 40 GB free on one drive | 100 GB on a fast NVMe SSD | Each model is 25 to 35 GB. Basalt reads part of some models from disk, so an SSD helps. |
| Internet | Needed for setup and model downloads | | After that, models on your PC run offline. Cloud models need internet and an API key from their provider. |

## What a client needs

| Item | Needed |
| --- | --- |
| Computer | Windows 10 or 11, macOS, or Linux |
| Connection | The same home network as a host PC, or internet for cloud AI |
| Phones and tablets | iPhone, iPad and Android apps are planned later, as clients |

## What you don't need

- NVIDIA's full CUDA toolkit: Onyx Studio installs only the cuBLAS library Basalt uses.
- Python: Onyx Studio sets it up on its own.
- Admin rights.

## Models

### On your PC

Onyx Studio lists the models published in Basalt's format, including Qwen4-35B-A3B, Qwen3.8-27B, Gemma 4, DeepSeek-V4.1-Flash and others. Each model's own page on Hugging Face shows its licence. Models in other formats, such as GGUF files used by LM Studio, do not run in Basalt.

### Cloud models (optional)

You can also connect OpenAI (ChatGPT models), Anthropic (Claude), Google (Gemini), OpenRouter, or any server that works like OpenAI's, such as LM Studio. Each needs an API key from that provider, which is usually billed per use and separate from a ChatGPT Plus or Claude Pro subscription.
