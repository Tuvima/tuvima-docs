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

## What is not here yet

Recording and the Live TV screens in Watch arrive in later releases of early access. USB tuners will be offered only for models Library lists as supported for your operating system; that list is empty for now.

## Related

- [Live TV in the configuration reference](../reference/configuration.md#configlive_tvjson)
- [Privacy and local-first](privacy-local-first.md)
- [Backup and restore](../architecture/backup-and-restore.md)
