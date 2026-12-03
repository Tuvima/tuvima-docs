---
title: "Sign in to your server with Tuvima ID"
description: "Link your server to Tuvima ID so the people you invite sign in with their own Tuvima ID, and see what is shared, what is not, and what happens when the plan ends."
audience: "administrator"
category: "guide"
product_area: "security"
tags:
  - "tuvima-id"
  - "sign-in"
  - "accounts"
status: early-access
---

# Sign in to your server with Tuvima ID

Link your server to Tuvima ID, and the people you invite can sign in to it with their own Tuvima ID instead of a password you set up for them. Library keeps working exactly as before for everyone who signs in the usual way.

> **Early Access.** Tuvima ID is arriving step by step. Until it is ready for Library, **Settings → Security → Tuvima ID** says **Coming soon** and your server sends nothing to Tuvima. Some of what follows may not be switched on for you yet.

## What it is

Tuvima ID is the account people use across Tuvima. [What Tuvima ID is](/products/id/start/what-is-tuvima-id.md) explains it from the person's side. For your server it means:

- **People use their own Tuvima ID to sign in here.** You do not invent a password for them, and they do not need a new one for your server.
- **It needs a Tuvima plan.** Linking a server is part of a Tuvima Trove plan. The people you invite do not need one: yours covers everyone on your server.
- **Your server still works offline and on its own.** Local accounts, passwords, passkeys and invitations all stay. If Tuvima ID cannot be reached, or the plan ends, everyone signs in with their Library sign-in as before. Linking never turns on away-from-home access either; that is a separate switch (see [Secure remote access](remote-access.md)).

## Link your server

Only a server administrator can link the server, and only in person at the Dashboard (never from a paired app).

1. Open **Settings → Security** and find the **Tuvima ID** card. Only administrators see it. If settings are locked with an administrator PIN, unlock them first.
2. Choose **Link with Tuvima ID**. The card says plainly what is sent: this server's name and a random installation code, and nothing about your library, titles, files or photos.
3. The card shows a short code. Choose **Open Tuvima ID** (or scan the QR code with your phone), check that the code matches and approve the server, as you would when pairing a TV.
4. The card changes to **Linked to Tuvima ID** and shows the server name, the date and your plan. Library keeps checking while the code lasts, so you do not need to press anything.

If the code runs out, or the request is declined on Tuvima ID, nothing is linked: choose **Start again**. If your Tuvima ID already has the most servers its plan allows, unlink one on Tuvima ID first.

After a restore from a backup that did not include keys, the card says **This server needs to be linked again**. The server's private key is not in normal backups; see [Backup and restore](../architecture/backup-and-restore.md). Link again, then remove the old entry from **Your servers** on Tuvima ID.

## Invite people

Add people as you do today (see [Accounts, profiles, and recovery](account-security.md#give-someone-access)). The invitation link and code stay the default.

While Tuvima ID sign-in is on, **Add a sign-in** also offers **Also email this invitation through Tuvima ID**. If you tick it, the card tells you that Tuvima ID uses the address only to send the email and deletes it when the invitation is used, cancelled or expires. Library does not keep the address after sending. If the email cannot be sent, the link and code still work.

## How a person links their Tuvima ID

Linking never creates an account and never creates an administrator. The person's profile already exists; linking connects their Tuvima ID to it. Library sends Tuvima ID the email it holds for the profile, and Tuvima ID answers only yes or no: does this match your verified email? There are three ways in.

- **From an invitation.** The person opens the invitation, chooses **Sign in with Tuvima ID**, and approves on Tuvima ID. If the invitation's email matches their Tuvima ID email, the invitation is used up and they are in. If Tuvima ID cannot confirm it, nothing is linked and the invitation is kept so they can use it with a password instead.
- **From their Security page.** A signed-in person opens **Settings → Security**, chooses **Tuvima ID** under their account details and approves. Linking asks for a recent sign-in first.
- **From the sign-in page.** A person who already has a password or passkey on this server can choose **Sign in with Tuvima ID** and type **What's your email on this server?** once, for the comparison. If Tuvima ID says it is their own verified email, the two are linked and they are signed in.

If the profile has no email, or Tuvima ID says there is no match, the person links from their **Security** page after signing in once with their Library password or passkey (or from this computer). Tuvima asks for that one-time local sign-in so that nobody can link a Tuvima ID to someone else's profile.

After that, **Sign in with Tuvima ID** on the sign-in page goes straight through.

## What Tuvima ID gets, and what it does not

Tuvima ID receives:

- This server's name and a random installation code, when you link.
- The name of each profile, so Tuvima ID can show it, and its updates when the profile is renamed.
- For the email comparison only, the email address Library holds for a profile. Tuvima ID answers match or no match and does not give the address back.
- This server's home-network addresses, so its sign-in return address works, and the fact that someone signed in to this server, and when. It does not learn anything about what they do afterwards.

Tuvima ID never receives titles, file paths, what anyone watches, reads or listens to, photos, or anything else from your library. The server never receives a person's Tuvima ID email; it holds only a private number that is different on every server, so servers cannot tell that two profiles are the same person. The server's private key stays on your computer and never leaves it. To see what the person sees, read [Sign in to a server and Connected apps](/products/id/guides/sign-in-to-a-server.md).

## Administrators and two-step

Linking never makes anyone an administrator. A profile that is already an administrator gets administrator powers from a Tuvima ID sign-in only when that sign-in used two-step on Tuvima ID (an authenticator app or a passkey). Without it they are refused with a plain message and can sign in with their Library password or passkey instead, or turn on [two-step sign-in](/products/id/guides/two-step-sign-in.md) on their Tuvima ID and try again. Administrators should also keep a local password or passkey for the times Tuvima ID cannot be reached.

## Signing in from outside your home

A person with a Tuvima ID can sign in from outside the home without a local password, as long as away-from-home access is on for the server. People who sign in the usual way still need a password or passkey away from home. Administrators still need two-step, as above. Away-from-home access is set up separately; see [Away from home](away-from-home/overview.md).

## When the plan ends

Tuvima ID sign-in keeps working for 7 days after the plan ends while the server keeps trying to reach Tuvima, then pauses. Nothing is deleted.

- The **Tuvima ID** card shows an amber line: **Premium ended on (date). ID sign-in pauses on (date).** After the grace period it says it is paused. Renewing brings Tuvima ID sign-in back.
- Each person who signs in only with Tuvima ID is told once, on their own **Security** page, that it is ending, with an offer to **Add a password** so they can keep signing in. They can choose **Got it** instead. The card tells you how many people are in this position.
- Everyone with a Library password or passkey carries on as normal.

If Tuvima ID cannot be reached, the **Sign in with Tuvima ID** button is shown switched off with a sentence saying so, and existing sessions stay signed in.

## Removing people

Remove a person here as you do today (**Settings → Users & Households → Users**, then **Delete sign-in** on their row); see [Accounts, profiles, and recovery](account-security.md). If someone removes your server from **Connected apps** on Tuvima ID, or their Tuvima ID account is closed, Library hears about it from Tuvima ID's list of changes and ends that Tuvima ID link. Library asks for that list every 15 minutes, so a removed person can keep access for up to 15 minutes. A removed person's profile and everything in it stay unless you delete them.

## Unlink

On the **Tuvima ID** card choose **Unlink** (on a phone, in the card's "..." menu) and confirm. This removes only the link and the server's key here. Local accounts keep working and nothing in your library is deleted. People who signed in only with Tuvima ID need a Library password or passkey before they can sign in again; offer them a new invitation or set a temporary password. If Tuvima ID itself lets go of the server, the card says **Unlinked from Tuvima ID** and Library signs in locally until you link again.

## Next steps

- [Accounts, profiles, and recovery](account-security.md)
- [Configure External Authentication](external-authentication.md), for Google, Microsoft and other providers
- [Tuvima ID](/products/id/index.mdx), for the account side
