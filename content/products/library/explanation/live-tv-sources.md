---
title: "Live TV sources: tuners, playlists and guides"
description: "A plain explanation of how Tuvima Library gets live channels from a network tuner or an IPTV playlist, where the guide comes from, and what stays on your own network."
audience: user
category: explanation
product_area: libraries
status: early-access
tags:
  - "live-tv"
  - "privacy"
  - "tuners"
---

# Live TV sources: tuners, playlists and guides

Live TV is early access. It is free, needs no account, and stays out of sight until you add a source. Until then Watch shows no Live TV at all.

## What a source is

A source is where your channels come from. Library knows two kinds.

- **A network tuner.** A box on your home network, such as an HDHomeRun, that picks up broadcast channels. Library looks for tuners on your home network only. It shows you what it found, and nothing is added until you confirm the one you recognise. Library then reads the channel list from the box and uses the box's own program guide where it has one.
- **An IPTV playlist.** A playlist file (an M3U list) from a provider you already use, given as a web address or as a file on this computer. You can add a guide file (XMLTV) the same way.

Library does not sell, host or recommend channels or providers. It presents the ones you already have.

## What stays private

- Looking for tuners never leaves your home network.
- Nothing contacts a guide service unless you add one. If you give Library a guide address, only that address is asked.
- A provider's playlist and guide addresses often contain a password. Library keeps them encrypted, the same way it keeps plugin keys, shows them nowhere, and never writes them to its logs. A backup does not carry a channel's stream address either; the next refresh fills it again.

## Your channel list

- Rename a channel, put channels in your order, or hide the ones you never watch. Your names and choices survive every refresh.
- On a big playlist (500 channels or more by default) every group starts hidden, so you are not buried in thousands of channels. Tick the groups you want and only those channels, and their guide, appear.
- If a refresh no longer lists a channel, it is hidden at once and only removed after 30 days, so a hiccup at your provider never loses a name you typed.
- Each source has a "streams at once" limit, because most providers allow only a few viewers at a time. A tuner starts at its number of tuners, a provider at one.

## The guide

The guide keeps a rolling window: a few hours back and two weeks ahead. "Now and next" is read from it for each channel.

- A tuner's own guide is used first. A guide file fills in channels the tuner has nothing for.
- A guide file is matched to channels by the playlist's channel id first, then by the channel's name. Channels it could not match are listed so you can see what is missing.
- A channel with no guide data simply shows no program.

## Keeping up to date

A source refreshes on the schedule you choose (hourly, every night, weekly, or only when you ask). If a refresh fails, because the provider is down or the file is not a playlist, Library keeps the last good list and tells you what happened in plain words. It tries again sooner than the next schedule.

## Watching live and recording

A channel plays through the same decision every other video does, so a phone away from home gets a smaller picture and a television gets what it can play. A live channel is cut into short pieces, so you can pause and rewind back to the moment you tuned in (up to two hours by default) and jump back to live. A stream nobody is watching ends by itself and frees its tuner.

A source allows only as many streams at once as its tuners (or your provider) allow. When none is left, Library says so in a plain sentence naming what is using them, for example "Both tuners are busy: Alex is watching KABC and News is recording on KNBC. Stop one to continue." You choose which to stop; you can stop your own, and an administrator can stop any.

Recording works with no screen open. You can record one showing, every new episode, or every episode of a show, start early or end late, and keep only the last few. Library never records two things on a tuner that cannot do both: a booking that does not fit is shown as a conflict with the reason, never dropped quietly. A recording from an IPTV source counts against that source's streams at once, like a tuner.

- **Where recordings go.** An administrator picks one folder inside a TV library that Library manages. Each recording is saved there as an ordinary file and is then taken in as TV, so it is matched, named and shown like any other episode. There is no separate recordings store.
- **Who may record.** An administrator can allow or stop each profile. A Kids profile cannot record unless an administrator allows it, and nobody can record or watch a program rated above their profile's limit.
- **Disk space.** When the recordings drive is nearly full, new recordings pause with a plain note, and a running one stops keeping what it has. Library never deletes a recording to make room, and "keep the last" only adds a note: it does not delete files.
- **Restarts.** If the Engine restarts or the computer sleeps during a recording, the recording resumes, or it is marked as ended early with an honest note. The part already recorded is kept.

Live TV has its own pages in Watch (a guide, Recordings and Schedule; see [Presentation and product rules](../product/presentation-rules.md)) and a page in Settings under Library for tuners, IPTV sources and recording. The same actions are also reached through the [Engine actions](../reference/api-endpoints.md). The limits are in [config/live_tv.json](../reference/configuration.md#configlive_tvjson).

## What is not here yet

The apps for phones and televisions arrive in a later release of early access (the Dashboard pages work on a phone's browser now). A VPN per source and the optional Tuvima guide are not built yet. USB tuners will be offered only for models Library lists as supported for your operating system; that list is empty for now.

## Related

- [Live TV in the configuration reference](../reference/configuration.md#configlive_tvjson)
- [Privacy and local-first](privacy-local-first.md)
- [Backup and restore](../architecture/backup-and-restore.md)
