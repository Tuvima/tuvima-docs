---
title: Add connections to other programs
description: Give the AI more tools by connecting a program or online service you trust, review the full command before saving, and choose which tools ask every time.
audience: user
category: guide
product_area: onyx-studio
status: early-access
---

:::note[Early access]
This feature is new in Onyx Studio 0.4. Expect rough edges, and please report anything that goes wrong on the project's issues page.
:::

A connection gives the AI extra tools from another program or an online service, such as looking inside a notes app. Connections use the open MCP standard (a common way for AI apps to talk to tools). Add them in **Settings › Tools › Connections**. They work only on the PC that runs your models; phones use them through chats.

:::warning[Only add programs you trust]
A connection can be a program that runs on your PC, or an address Onyx Studio sends requests to. It can do whatever that program or service can do. Add only ones you trust, and read what Onyx Studio shows you before you save.
:::

## Add a connection

1. Choose **Add a connection**, then **A program on this PC** or **An online address**.
2. Give it a **Name**.
3. For a program, type the **Command** (for example `npx -y @modelcontextprotocol/server-filesystem D:\Notes`). Any **Secret settings** go one per line as `NAME=value`. For an address, type the **Address** and, if needed, an **Access token**.
4. Choose **Review before adding**. Onyx Studio shows the full command, or the address, exactly as it will run. Secret values stay hidden; only their names show.
5. If it looks right, choose **Add this connection**.

Settings that can change which programs run or load, such as `PATH` or `NODE_OPTIONS`, are refused unless you tick that you typed them yourself and understand the risk. An address that carries a key in it also gets a warning, because that would be saved in a plain file; use the access token box instead.

Secret settings and access tokens are kept in your computer's secure store, never in a file.

## Import what you already have

Choose **Import from an mcp.json file**, paste the file, and choose **Look at it**. It works with the files Claude Desktop and LM Studio use. Nothing is added or started until you choose **Add** on each connection. Entries that can't be added say why.

## Check it, and stay in control

- **Check connection** starts the program once, lists what it can do, then stops it. Otherwise a program starts only when a chat uses it.
- Each tool has **When the AI wants to use it**: **Ask every time** (the default) or **Allow without asking**. Even then, the approval card names the connection a tool comes from. See [Let the AI use tools](tools.md#approve-each-use).
- The **On** switch turns a connection off without removing it. **Remove** deletes it.

## If a connection changed outside Onyx Studio

If its saved details are altered by something other than Onyx Studio, the connection shows **Changed outside Onyx Studio** and stays off. It shows what it would now run. Check that, then choose **I checked it. Turn it on**.

## Next steps

- [Let the AI use tools](tools.md)
