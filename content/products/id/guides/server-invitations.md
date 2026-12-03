---
title: Invitations to a home server
description: How email invitations to a home server work, what Tuvima ID keeps, how to accept one, and how to stop them.
audience: user
category: guide
product_area: tuvima-id
status: early-access
---

The owner of a home server can invite you by email. The server asks Tuvima ID to send the invitation, so the owner only needs your email address. Owners can also invite you with a QR code or a link from the server itself; those never pass through Tuvima ID.

> **Early Access.** Invitation emails are being switched on step by step. Some of what follows may not be switched on for you yet.

## Accept an invitation

1. Open the email that says **… invited you to …** and choose **Open the invitation**.
2. Tuvima ID shows the server's name, the kind of server and who owns it (or "the owner of" the server, if the owner keeps their name private).
3. Choose **Continue with Tuvima ID**. Sign in, or make a free Tuvima ID. Use the email address the invitation was sent to.
4. Choose **Continue to** the server. The server asks you to sign in with Tuvima ID, and you're in.

The first time, Tuvima ID also asks whether to sign in to the server. See [Sign in to a server](sign-in-to-a-server.md) for what the server gets.

An invitation works only for the Tuvima ID that uses the invited email address. If someone forwards it to you, it won't work for your account: ask the owner to invite your own address. If you're signed in with a different Tuvima ID, the invitation page says so and offers **Sign out and switch**.

An invitation lasts up to 14 days and works once. If it has expired, been cancelled or already been used, ask the owner for a new one.

## What the server learns

- Sending an invitation tells the server nothing about you. It gets the same answer whether or not your address has a Tuvima ID, and whether or not you have asked for no invitations.
- When you accept, the server learns only that the person signing in is the one it invited. It never gets your email from Tuvima ID.

## What Tuvima ID keeps

- Your email address only until the invitation email has gone, normally about a minute.
- After that, a scrambled code made from the address that can't be turned back into it. It lets Tuvima ID check, when you sign in, that the invitation is yours, and keeps a server from inviting the same address more than once a month. It is deleted 30 days after the invitation was sent.

## Stop invitations

Every invitation email has two links at the bottom:

- **Don't send me invitations from this server**: that server can't send you another invitation through Tuvima ID.
- **Don't send me invitations from any server**: no home server can send you an invitation through Tuvima ID.

Each link asks you to confirm. The server is never told. Owners can still invite you with a QR code or a link from the server.

## Limits for owners

Each server can send up to 20 invitations a day and have up to 100 open at once. Each address can be invited by the same server once every 30 days, even if the invitation was cancelled. See [Link your servers](link-your-servers.md).

[Back to Tuvima ID](../index.mdx)
