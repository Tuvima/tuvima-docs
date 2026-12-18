---
title: Connect a coding app
description: Use the AI on your PC from coding apps such as Codex CLI, Cursor, OpenCode and Continue, copy their settings, and see why Claude Code cannot use a local AI.
audience: user
category: guide
product_area: onyx-studio
status: early-access
---

:::note[Early access]
This feature is new in Onyx Studio 0.4. Expect rough edges, and please report anything that goes wrong on the project's issues page.
:::

Coding apps that can talk to an OpenAI-style server can use the AI on your PC, and nothing leaves your computer.

## Find your settings

1. Start your model from the **Models** screen. Until it runs, the address and model name are placeholders.
2. Open **Settings › Connect an app**. At the top you see **Address** and **Model name**.
3. Find your app's card. **Copy settings** copies what the app needs, and **Show details** shows the text, where it goes and where the information comes from.

If sharing with other devices is on, the engine asks for its key; Onyx Studio doesn't show that key.

## The apps

Each card has a badge: **Works**, **Not fully confirmed** or **Can't use your AI**.

- **Codex CLI**: has **Write it for me**. It keeps a backup of your existing file first and asks before replacing it. Codex only talks in one style the engine supports, but Onyx Studio hasn't tested it yet.
- **Cursor**: set it in Cursor's own settings screen, under "Override OpenAI Base URL". Cursor may send requests through its own servers, which can't reach an address on your PC. If it can't connect, that is why.
- **OpenCode**: settings are copied only, because its settings layout differs between versions.
- **Continue**: settings are copied only.
- **Claude Code**: it can't use a local AI. It works only with Claude models, and Anthropic says it doesn't support other models, even through a gateway.

## Write it for me

For Codex CLI, **Write it for me** saves the settings to its file. If a file is already there, a box explains that Onyx Studio will save a copy next to it first, then replace it; things only in your old file stay in that copy. Choose **Save a copy, then replace** or **Leave it alone**. The result says where the file and backup are.

## Next steps

- [Answer formats and Compare](compare-and-formats.md)
