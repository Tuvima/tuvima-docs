---
title: Cloud backups
description: "How apps such as Tuvima Library keep locked backups of their settings in your Tuvima ID: what Tuvima can see, the limits, and what happens if your Tuvima+ ends."
audience: user
category: guide
product_area: tuvima-id
status: early-access
---

An app you run yourself, starting with Tuvima Library, can keep a few backups of its settings in your Tuvima ID. If your computer's disk fails or you set the app up again, you sign in with Tuvima ID, pick a backup and type your passphrase, and your setup comes back.

> **Early Access.** Cloud backups are being switched on step by step, starting with Tuvima's own apps. Some of what follows may not be switched on for you yet.

Both Tuvima+ plans include cloud backups for supported apps. Turn backups on in the app to use them.

## Locked before it leaves your computer

The app locks each backup on your own computer with a passphrase you choose, before it sends it. Tuvima never gets the passphrase, so:

- **Tuvima can't open your backups.** Not our staff, not anyone who got hold of our storage.
- **Tuvima can't recover a lost passphrase.** If you lose it, those backups can't be opened by anyone. Keep it somewhere safe. Your app may also offer a recovery key that you print and keep.
- **Wrong passphrases are checked on your computer.** Tuvima never sees them.

What Tuvima can see is only each backup's **date**, **size** and a **short label**, such as "Living room PC", so you can tell your backups apart. Backups hold settings only, never your films, music, books or photos.

## Allow an app to keep backups

1. In the app, choose to back up with Tuvima ID. The app shows a short code that looks like `KQ7M-4TXD`.
2. Open **Link a server** in Tuvima ID and enter the code. Codes last 10 minutes.
3. Tuvima ID shows **Allow cloud backups** and what the app can do: keep, list, download and delete its own backups, and nothing else.
4. Choose **Allow backups**, then go back to the app.

This works before you link a server, and it doesn't use one of your 3 server places. Only allow an app you are setting up yourself. If someone else gave you the code, choose **Don't allow**.

## Limits

- Up to **5 backups** for each app. When the app makes a sixth, the oldest is replaced.
- Up to **10 MB** for each backup, and **50 MB** for all your backups together.

## See, stop and delete your backups

**Your servers** in Tuvima ID has a **Cloud backups** section showing each app you've allowed, how many backups it keeps and how much space they use.

**Stop backups from this app** takes back the app's permission straight away. It can't make, list or download backups any more. Your backups stay, so you can still restore them if you allow the app again later. Use this if you sell or give away a computer.

**Delete all cloud backups** removes every backup from your Tuvima ID straight away. An app you haven't stopped makes a new one at its next backup. You can also delete single backups from the app.

To keep things running smoothly, each account can make about 30 backup requests an hour. Apps normally use two or three each time they back up.

Deleting your Tuvima ID account deletes all your cloud backups too.

## If your Tuvima+ ends

1. **Your Tuvima+ ends.** You have 7 days of grace, and backups carry on as before.
2. **After the 7 days.** New backups stop. You can still **restore** (download) and delete your backups for **90 days**. Your Tuvima ID and the app show the date.
3. **After the 90 days.** The backups are deleted.

If you renew Tuvima+ before then, new backups start again and your saved ones are still there.

## What Tuvima keeps and logs

- The locked backup, its date, size and label, for as long as the rules above allow.
- A record that a backup was uploaded or downloaded, with its size. Never the label or anything inside.

Tuvima's community side never learns that your backups exist. Everything stays in Tuvima ID.

[Back to Tuvima ID](../index.mdx)
