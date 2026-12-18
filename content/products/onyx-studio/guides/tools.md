---
title: Let the AI use tools
description: Turn on small helpers such as reading a file or doing sums, share folders on purpose, and approve each use with Allow once, Always allow for this chat or Don't allow.
audience: user
category: guide
product_area: onyx-studio
status: early-access
---

:::note[Early access]
This feature is new in Onyx Studio 0.4. Expect rough edges, and please report anything that goes wrong on the project's issues page.
:::

Tools let the AI do small jobs for you, like reading a file you shared or doing exact sums. Everything is off until you turn it on, and every time the AI wants to use a tool you see a card and decide first.

## Choose what the AI may ask to use

1. Open **Settings › Tools**.
2. Turn on the tools you want:
   - **Read files**: read a text file, a PDF or a picture, only from the folders you share.
   - **See what is in a folder**: list the names of files in those folders.
   - **Calculator**: exact sums, so the AI doesn't guess at numbers.
   - **Date and time**: today's date and your time zone.
   - **Run Python code**: small programs for sums, tables and charts, in a locked box. You see the code and approve every run. See [Run code safely](run-code-safely.md).
   - **Pictures from a cloud model**: appears when OpenAI, Gemini or OpenRouter is connected. Paid, and every picture asks first. See [Make a picture](pictures.md).
3. Under **Folders the AI may look in**, choose **Add a folder**. No folder is shared by default, and the AI can't go outside the folders you add, even by following a shortcut. Reading files and listing a folder need at least one folder.
4. Remove a folder at any time with the **×** beside it.

The first four tools can't write or delete a file, reach the internet, or run a command. Python is the exception that runs code, so it has its own rules: no internet, no "always allow", and limits on time and memory. To give the AI more, add a [connection](connections.md).

## Turn tools on for a chat

Settings only make tools available. In a chat, open **Tools ▾** next to the message box and choose **On: the AI may ask to use your tools**. Choose **Off** to stop. The menu appears only when at least one tool is turned on in Settings.

## Approve each use

When the AI wants to use a tool, a card says what it wants to do, in plain words. Choose:

- **Allow once**: this one time.
- **Always allow for this chat**: it won't ask again in this chat for that tool.
- **Don't allow**: the AI is told no and carries on without it.

**Show details** on the card shows the tool's name, what the AI sent it and what came back. A card that has been answered says **Done**, **You said no** or **Didn't run**.

Two limits keep things safe:

- A request that waits **5 minutes** without an answer counts as no.
- The AI can use tools at most **8 times** for one answer.

## On a phone

A paired phone shows the same card and you answer on the phone, but the tool itself (except Python, which runs on the phone) runs on the PC that hosts your models, using that PC's folders. The phone never gets direct access to your files.

## Next steps

- [Add connections to other programs](connections.md)
- [Chats](chats.md)
