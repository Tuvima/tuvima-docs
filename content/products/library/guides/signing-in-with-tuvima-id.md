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

Link your server to Tuvima ID, and your household can sign in to it away from home with one Tuvima ID, like a streaming account, instead of a password for each person. Library keeps working exactly as before for everyone who signs in the usual way.

> **Early Access.** Tuvima ID is arriving step by step. Until it is ready for Library, **Settings → Security → Tuvima ID** says **Coming soon** and your server sends nothing to Tuvima. Some of what follows may not be switched on for you yet.

## What it is

Tuvima ID is the account people use across Tuvima. [What Tuvima ID is](/products/id/start/what-is-tuvima-id.md) explains it from the person's side. For your server it means:

- **One Tuvima ID covers a household.** Anyone in the household signs in with it away from home, then picks who is watching from the household's own profiles. You do not invent a password for each person.
- **It needs a Tuvima plan.** Linking a server is part of a Tuvima Trove plan. The people you invite do not need one: yours covers everyone on your server.
- **Your server still works offline and on its own.** Local accounts, passwords, passkeys and invitations all stay. If Tuvima ID cannot be reached, or the plan ends, everyone signs in with their Library sign-in as before. Linking never turns on away-from-home access either; that is a separate switch (see [Secure remote access](remote-access.md)).

## Link your server

Only a server administrator can link the server, and only in person at the Dashboard (never from a paired app).

1. Open **Settings → Security** and find the **Tuvima ID** card. Only administrators see it. If settings are locked with an administrator PIN, unlock them first.
2. Choose **Link with Tuvima ID**. The card says plainly what is sent: this server's name and a random installation code, and nothing about your library, titles, files or photos.
3. The card shows a short code. Choose **Open Tuvima ID** (or scan the QR code with your phone), check that the code matches and approve the server, as you would when pairing a TV.
4. The card changes to **Linked to Tuvima ID** and shows the server name, the date, a plan line (for example **Plan: Tuvima ID sign-in is on.**) and how many households use a Tuvima ID (**Nobody has joined with Tuvima ID yet.** until the first one does). The count is a number only, never who they are. Library keeps checking while the code lasts, so you do not need to press anything.

If the code runs out, or the request is declined on Tuvima ID, nothing is linked: choose **Start again**. If your Tuvima ID already has the most servers its plan allows, unlink one on Tuvima ID first.

After a restore from a backup that did not include keys, the card says **This server needs to be linked again**. The server's private key is not in normal backups; see [Backup and restore](../architecture/backup-and-restore.md). Link again, then remove the old entry from **Your servers** on Tuvima ID.

## Invite people

Add people as you do today (see [Accounts, profiles, and recovery](account-security.md#give-someone-access)). The invitation link, code and QR code stay the default, and you can hand them over yourself: Library never sends an email.

While Tuvima ID sign-in is on, **Add a sign-in** also offers **Also email this invitation through Tuvima ID** with a **Their email address** box (only for the invitation method, not a temporary password). This is the one place an email address is typed, and it is not a sign-in: Tuvima ID, not your server, sends the email and uses the address only to send it, then keeps only a scrambled fingerprint for 30 days to limit repeat invitations. Library does not keep the address, and shows it only masked (for example `s***@example.com`). Tuvima ID's copy of the invitation lasts at most 14 days, so when yours lasts longer the card says so. If the email cannot be sent, or Tuvima ID has sent enough invitations to that address for now, the link and code still work.

The person opens the emailed link (it ends in `/invite/` and the code), chooses **Sign in with Tuvima ID** on the invitation page and signs in on Tuvima ID. The invitation is used up only once that sign-in has been linked to the invited profile: if anything fails, the link and code still work, and if the same invitation is accepted twice at once (two tabs), the first stands and the second is refused. When an invitation was emailed, Tuvima ID also checks that the Tuvima ID signing in is the one whose email received it; a different one is turned away and nothing is used up.

## Link a Tuvima ID to your household

A Tuvima ID links to a **household**, not to one profile, and a household keeps one link. Linking never creates an account and never creates an administrator.

> **Not in the Dashboard yet.** The server enforces the rules below, but there is no button for a person to start a link from their own Security page yet. The invitation route above is how a person gets a Tuvima ID onto their profile today.

1. A person in the household signs in once the usual way (a password, a passkey, or from this computer). Linking asks for a recent sign-in first, so nobody can link a Tuvima ID to someone else's profile.
2. They approve on Tuvima ID.
3. The Tuvima ID now belongs to the household. The person who linked it is the profile it opens on first, and everyone else in the home picks their own profile from the household's profile choice, with the same Kids and PIN rules as at home.

Linking never sends Tuvima ID an email address or asks for one, and there is no email comparison. If the Tuvima ID is already linked to a different household on this server, the link is refused with the "already linked" message. Linking the same Tuvima ID again from another profile of the same household moves it to that profile. A Kid's profile cannot make the link.

After that, **Sign in with Tuvima ID** on the sign-in page goes straight to the household's profile choice, and never shows another household's profiles. A Tuvima ID that is not linked yet gets the plain "not linked" answer; nothing is created.

## What Tuvima ID gets, and what it does not

Tuvima ID receives:

- This server's name and a random installation code, when you link.
- The name of the profile that linked the household, so Tuvima ID can show it, and its updates when the profile is renamed (sent in the background, so a slow Tuvima ID never holds up saving; the next Tuvima ID sign-in sends it again if it was missed).
- This server's home-network addresses, so its sign-in return address works, and the fact that someone signed in to this server, and when. It does not learn anything about what they do afterwards.

Library sends Tuvima ID no email address for any person, except the one you type for an emailed invitation, which goes only to be mailed and is never kept here. Tuvima ID never receives titles, file paths, what anyone watches, reads or listens to, photos, or anything else from your library. The server never receives a person's Tuvima ID email; it holds only a private number that is different on every server, so servers cannot tell that two profiles are the same person. The server's private key stays on your computer and never leaves it. To see what the person sees, read [Sign in to a server and Connected apps](/products/id/guides/sign-in-to-a-server.md).

## Administrators and two-step

Linking never makes anyone an administrator. A profile that is already an administrator gets administrator powers from a Tuvima ID sign-in only when that sign-in used two-step on Tuvima ID (an authenticator app or a passkey). Without it they are refused with a plain message and can sign in with their Library password or passkey instead, or turn on [two-step sign-in](/products/id/guides/two-step-sign-in.md) on their Tuvima ID and try again. Administrator powers from a Tuvima ID sign-in go only to the profile that linked the Tuvima ID, never to another profile you pick afterwards, even an administrator profile with a PIN: to act as that administrator, sign in with that person's own Library password or passkey. Administrators should also keep a local password or passkey for the times Tuvima ID cannot be reached. When your Tuvima plan is ending, Library offers a local password or passkey each time you sign in with Tuvima ID, so you are not locked out later.

## Signing in from outside your home

A household with a linked Tuvima ID can sign in from outside the home without a local password for each person, as long as away-from-home access is on for the server. For someone who is not an administrator, a Tuvima ID sign-in counts as secure by itself: a profile with no password or passkey is not turned away from outside the home when it signs in, or accepts an invitation, with Tuvima ID. It never counts for an administrator or for an account that works only on this computer. People who sign in the usual way (on a port you opened yourself, a reverse proxy or Tailscale) need their own sign-in name and a password or passkey away from home, and the sign-in limiter slows repeated wrong tries from one address. Administrators still need two-step, as above. Away-from-home access is set up separately; see [Away from home](away-from-home/overview.md).

## Chat in Watch Together

When someone signs in with Tuvima ID, the server also asks Tuvima ID for a 6-hour **chat pass**, which Tuvima ID offers the person to agree to once ("Chat in Watch Together rooms through Tuvima"). The server hands the pass to that person's browser or app and does not keep it. Chat needs the Tuvima Social address, `social_url` in `config/tuvima-id.json`; while it is empty, chat stays off and nothing is sent to Tuvima Social. Each profile takes one chat seat under its own profile name; the chat itself goes through Tuvima, not through your server, and is kept only while the session lasts. To remove a person from chat, use **Remove from chat** in the session's chat panel (it removes the whole Tuvima ID, so every profile under it), and **Undo** to let them back. See [Watch Together](../explanation/watch-together.md#chat).

## When the plan ends

Tuvima ID sign-in keeps working for 7 days after the plan ends while the server keeps trying to reach Tuvima, then pauses. Nothing is deleted.

- The **Tuvima ID** card shows an amber line: **Your plan ended on (date). Tuvima ID sign-in pauses on (date).** After the grace period it says sign-in is paused. Renewing brings Tuvima ID sign-in back with the same people.
- Each time someone who has no password or passkey signs in with Tuvima ID while the plan is ending, a banner under the top bar says **Tuvima ID sign-in is ending. Add a password or passkey of your own so you can keep signing in.** with a **Secure account** button. It comes back at every Tuvima ID sign-in until they have set one. The card tells you how many people are in this position.
- Everyone with a Library password or passkey carries on as normal.

If Tuvima ID cannot be reached, the **Sign in with Tuvima ID** button is shown switched off with a sentence saying so, and existing sessions stay signed in.

## Removing people

Remove a person here as you do today (**Settings → Users & Households → Users**, then **Delete sign-in** on their row); see [Accounts, profiles, and recovery](account-security.md). If someone removes your server from **Connected apps** on Tuvima ID, or their Tuvima ID account is closed, Library hears about it from Tuvima ID's list of changes and ends that Tuvima ID link. Library asks for that list every 15 minutes, so a removed person can keep access for up to 15 minutes. A removed person's profile and everything in it stay unless you delete them.

## Unlink

On the **Tuvima ID** card choose **Unlink** (on a phone, in the card's "..." menu) and confirm. This removes only the link and the server's key here. Local accounts keep working and nothing in your library is deleted. People who signed in only with Tuvima ID need a Library password or passkey before they can sign in again; offer them a new invitation or reset their password. If Tuvima ID itself lets go of the server, the card says **Unlinked from Tuvima ID** and Library signs in locally until you link again.

## Next steps

- [Accounts, profiles, and recovery](account-security.md)
- [Configure External Authentication](external-authentication.md), for Google, Microsoft and other providers
- [Tuvima ID](/products/id/index.mdx), for the account side
