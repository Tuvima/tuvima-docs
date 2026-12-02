---
title: "Watch Together: how it works and what it shares"
description: "A plain explanation of Watch Together, where people on your Library watch the same film or episode in step, at home or away, and what is and is not shared."
audience: user
category: explanation
product_area: playback
status: early-access
tags:
  - "watch-together"
  - "privacy"
  - "playback"
  - "notifications"
---

# Watch Together: how it works and what it shares

Watch Together lets two or more people on the same Library watch the same film or episode at the same moment. Pause, play, skip and speed are shared, so everyone stays within about a second and a half of each other. It works at home and away. This page explains how it works and what stays private. The Engine actions behind it are in the [Engine API reference](../reference/api-endpoints.md#watch-together). Which apps show the button depends on the app's version; the Dashboard and any app that follows the Engine's actions can use it.

## Who can join

Only people who already have a profile on your Library, with access to that title. There are no guests and no public sessions.

- **Invitations.** Each person can turn invitations off in their own profile settings (**Allow invitations**).
- **Kids profiles.** A Kids profile joins only when a parent has turned on **Can join Watch together** for it.
- **Access to the title.** Someone who may not watch the title is never invited and cannot join. If the title changes mid-session to one a person may not watch, that person leaves the room and never sees it.
- **Subtitles and audio.** Each person keeps their own choices.

## Start one

Open a film or episode, choose **Watch together** from the title page or the player menu, pick the people to invite, and press **Start**. The window lists the people who could join, and shows who is online. Choose **Only I can pause and skip** if you want to be the only one in control; otherwise anyone in the room may pause, play or skip, and everyone sees who did it for a few seconds.

An invited person gets a notification with **Join**. Joining opens the title already in the session. Apps with no live connection, such as TVs, show invitations when they start. A strip of avatars with a **Together** badge shows who is here. When someone leaves, the session carries on. It ends when nobody is left, or when the host leaves a host-only room.

## At home and away

Friends on your home network and friends away from home use the same feature.

- **At home.** Everyone streams from your computer as they normally would.
- **Away.** A friend who is away can join only if they are already set up for Remote access with a password or passkey. If they are not, the window says **Set up Remote access to invite them**, with a link for administrators. Library never opens outside access just because of Watch Together. See [Remote access](../guides/remote-access.md).
- **Your upload speed.** Away friends stream from your internet connection, so the window shows a plain estimate first, such as "About 4 Mbps per person at 1080p".
- **Slow connections.** If one person's connection cannot keep up, the room waits for them for at most 10 seconds. After that they are told, get a lower quality, and no longer hold anyone back. Someone who falls more than 3 seconds behind sees **Catching up**.

## Direct connections, nothing relayed through Tuvima

The film never passes through anyone else's computer or any Tuvima server. Each person streams directly from your Library, at the quality their own device and connection need, using the ordinary playback. Library keeps the room only in the computer's memory: the title, the position, whether it is playing and who is in. It is not saved, and it is gone when the last person leaves. The only thing saved is each person's own settings (whether they allow invitations, and for a Kids profile whether a parent said yes).

Watch Together is not casting. A friend never gets a cast link; they play in their own app.

## Tell other places what is happening

Administrators can have Library announce sessions to a chat or phone channel, or to a tool. Open **Settings > Playback > Watch together** (administrators only). It has these cards.

- **Announcements.** Tick where each kind of announcement goes, using the destinations you already set up in [Notifications](../guides/phone-alerts.md). The five announcements are: a session started, someone joined, someone left, someone played, paused or skipped, and a session ended. Nothing is sent anywhere until you tick a destination.
- **Applications and webhooks.** Tools you connect under Integrations can receive the same five events as signed messages. The card shows how many do. The fields are in the [event reference](../reference/api-endpoints.md#watch-together-announcement-events).
- **Include what is being watched.** Off by default. Announcements name only the people in the session (by display name), never the film or episode. If you turn this on, Library first shows you in plain words what it adds and who will see it, and asks you to confirm. The next announcement then names the title. Anyone who can read those destinations will see what your household is watching, so turn it on only for places you trust.
- **Turn all off.** One switch. While it is on, nothing about Watch Together leaves your computer: no notifications and no webhooks. Sessions between people on your Library still work.

A parent can also keep a Kids profile's sessions out of announcements: on that profile's Watch together settings, turn off **Announce this profile's sessions**. They are announced unless a parent turns it off.

Announcements say what happened and who did it. They never carry anything anyone typed, and no outside service can send anything into a session.

## Chat is part of Tuvima and is not built yet

Watch Together has no chat or reactions today. Chat and reactions are planned as part of Tuvima's own subscription service, not as a general connection for other apps, so no tool can post messages into a session. Settings > Playback > Watch together shows a **Chat** card with only the line "Chat is part of Tuvima." Watch Together never depends on chat: sessions work the same with it absent.

## Related

- [Play, listen, and read](../guides/playback-and-reading.md)
- [Get alerts on your phone](../guides/phone-alerts.md)
- [Understand privacy and network access](privacy-local-first.md)
