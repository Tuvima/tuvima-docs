---
title: Saved instructions
description: Save instructions that tell the AI how to behave, pick one for a chat, and share them with others as small files.
audience: user
category: guide
product_area: onyx-studio
status: early-access
---

:::note[Early access]
This page describes Onyx Studio 0.3. Onyx Studio is new, so some details may change.
:::

An instruction tells the AI how to behave, for example "Explain things simply" or "Act as a careful code reviewer". You can save several and pick one per chat.

## Use an instruction in a chat

In a chat, open **⋯** at the top right and choose **Instructions** (it reads "Instructions: None" until you pick one), then choose an instruction, or **None**. It applies to the next messages in that chat, and the chat remembers its choice. A project's own instructions still come first. **Manage instructions…** opens the settings page.

## Make and change instructions

Open **Settings › Instructions**.

- **New instruction:** give it a **Name** and write **What the AI should do**. Optionally tick **Switch to a particular model when I pick this** and choose one, and set **Thinking** to **Off**, **Quick** or **Deep** (or **Leave as is**).
- Use the buttons on each instruction to edit, duplicate, share or delete it. After a delete, **Undo** is offered for a few seconds.

## Share instructions

Select **Share** on an instruction to save or share it as a `.onyx-instructions.json` file. To add one someone sent you, select **Import from a file**. An imported file only adds text: nothing in it is run.
