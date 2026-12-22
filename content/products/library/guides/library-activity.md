---
title: "Library activity"
description: "Use Server Activity to inspect playback, monitor performance, review local usage and check library jobs."
audience: "user"
category: "guide"
product_area: "library"
status: early-access
---

# Library activity

Open **Settings > Server > Activity** as a server administrator. Use **Now** for active players, **History** to inspect sessions, **Usage** to compare days, **Performance** for server load and **Library jobs** to follow imports.

Choose **Library jobs** or use the top-bar activity indicator during an import. The Activity tab inside a single library shows just its own jobs.

With all libraries selected, **Reading & Listening Sync** appears when the server has paired EPUBs and audiobook files. Check how many samples matched, see why work is waiting, or pause and resume checks for everyone. **Manage sync** opens the [speech, scheduling and cache controls](playback-and-reading.md#set-up-new-matches-as-an-administrator).

## Working now

While work is running, the top of the page shows one slim progress card for the whole Library, not one bar per library. It has the same animated sync icon as the top bar, the title "Updating your library", an "In progress" label, one line such as "427 of 538 files processed · 16 min elapsed", and a thin bar with the percent at its right end. When the total is not known yet, the card says how many files it has found and the bar moves without a percent. The percent is the same number as the top bar's, never shows 100 while work continues, and counts files only.

If something needs a person, one amber pill, for example "2 need review", opens Needs Review. It shows the same number as the Needs Review tab and the banner, because all three read one count from the Engine. The pill shows the whole number even when you have picked a filter chip, so it always matches the tab. It is hidden at zero.

Under the card, Working now shows small covers of the titles being added, identified or having their details fetched, as many as fit in one row with no scroll bar, with the total in its heading ("Working now · 34 titles"). When more titles are in progress than fit, the row rotates through them. A title that only waits for you in Needs Review is not "working", and neither is follow-up work after a title is usable. Follow-up work, such as making preview pictures for scrubbing, appears on a quiet Background line instead. When the card says "Everything is up to date", Working now is gone.

When nothing is running, the card says "Everything is up to date" and when the last scan completed. The Libraries page keeps a one-line status whose first word opens this page.

## Filters

The chips at the top (All libraries, Watch, Listen, Read) narrow the whole page together: the card, Working now and the History timeline. With Watch picked, a batch with nothing for Watch is hidden, and a batch that holds several kinds shows only its Watch counts, covers and items. A library's own Activity tab narrows the same way to that library. The History row (search, type, date range and sort) is separate and stays as it is.

## History

Below it, History is a vertical timeline of past imports, newest first, grouped by month ("November 2026 · 2 batches"). A running batch has a purple edge, a title such as "Adding audiobooks", a line such as "2 added so far", up to two small covers and an Active label. A finished batch has a title such as "250 items added" (or "updated", "fixed", "removed"), one line of counts by kind, three small covers with a "+N", and a green Completed check.

One import is one batch. A batch stays open for as long as Library is busy with that import, and the five quiet minutes that close it only start counting once Library goes idle. If Library is stopped part way and starts again, the titles join the batch that was cut off. Files added after Library has been idle for five minutes make a new batch.

Open an entry to see its items in place. Episodes are stacked into one tile per show, tracks into one tile per album, and videos from one folder into one tile per folder, so a hundred new episodes do not become a hundred tiles.

Months and years collapse. The current month is open; older years are folded away until you open them. Use the search box to find a title: it appears once, with its own list of the dates it was added. You can also narrow History by type, date range and sort order.

Everything on this page works the same on a phone; only the layout changes to fit.

Photos and documents never appear in Activity. They have their own place in View.

## What counts as New

A tile is marked New for 14 days after a later import added it. Nothing is marked New after a library's first import, because everything would be New at once. Anything you have already started is not New.

## Each library's own Activity tab

Every library on the Libraries page has an Activity tab. It is the same timeline filtered to that library.

## Playing now

**Now** separates playing, paused and starting sessions from preparation work. Two players can share one conversion. A download or offline copy uses resources without adding a viewer. Narrow the list by person, device or delivery method. Expand a row to compare its source, conversion target and confirmed delivery. Unavailable measurements are left unknown.

**Stop** cancels one conversion. Check the affected players before confirming. If the viewers change, refresh and review them again. Direct playback has no conversion to cancel. Clear all filters before using **Stop all unwatched**. Set the paused allowance and automatic stop delay in **Settings > Playback > Streaming**.

## History and usage

Select Watch or Listen, the number of days and an optional end date. Usage counts a play when the player first confirms forward motion. Viewer time excludes pauses, seeks and long reporting gaps. Two people playing for ten minutes together contribute twenty viewer-minutes and a peak of two. Days follow the server clock. A play that spans midnight starts once. Select a day or delivery method to see matching sessions.

History separates the last position from the time actually played. A session can use several delivery methods. Usage counts it under the highest confirmed conversion cost in the period. Some clients, offline playback and live TV can leave gaps.

The server stores up to **30 days** of new diagnostic intervals locally. Under **History > Local diagnostic history**, select 1 day, 7 days, 30 days or Off and apply the change. Shortening the period deletes expired intervals immediately. Off clears all intervals. Personal activity has separate controls. Deleting an entry there also removes its diagnostic intervals. Vault and personal-space items are excluded from reports.

## Performance

Choose a one-, five- or fifteen-minute window and a measurement. Compare Engine CPU and memory with conversion CPU, workers, occupied slots and queue length. Outgoing traffic is estimated from completed responses, so a large request can appear as a burst. Samples live in memory and start over after a restart. Expand **Recent samples** for exact values.
