---
title: Run code safely
description: Let the AI write and run small Python programs for sums, tables and charts in a locked box, with no internet, and with your approval every time.
audience: user
category: guide
product_area: onyx-studio
status: early-access
---

:::note[Early access]
This feature is new in Onyx Studio 0.6. Expect rough edges, and please report anything that goes wrong on the project's issues page.
:::

The **Run Python code** tool lets the AI write a small program and run it for you, for sums, tables and charts. The program runs in a locked box inside the app, and you decide every time.

## Turn it on

1. Open **Settings › Tools** and turn on **Run Python code**. It is off until you do.
2. In a chat, open **Tools ▾** and choose **On**.

## Approve each run

When the AI wants to run code, a card shows the **full code**. Read it, then choose **Allow once** or **Don't allow**. There is no "Always allow" for code: you are asked every time.

If the code contains hidden characters that could make it look different from what actually runs, the card warns you: "This code contains hidden characters that can make it look different from what runs."

## What the code can and can't do

- **No internet.** It can't send or fetch anything.
- **No files, unless you choose.** On the card, **Let it read a folder** gives the code a read-only copy of one folder. It can't change your originals. **Stop sharing the folder** removes it.
- **Limits.** A run stops after **30 seconds** and can use up to **1 GB** of memory.
- **Packages.** numpy, pandas and matplotlib come with it. Nothing else can be installed.

## Results

The output appears on the card. Charts show as pictures, and any files the code made appear as **Download** buttons, so nothing is saved to your PC unless you click one.

## On a phone

A paired phone shows the same card and you answer on the phone. The code runs on the phone, not on the PC. Only the PC can choose the folder the code reads.

## Next steps

- [Let the AI use tools](tools.md)
- [Chats](chats.md)
