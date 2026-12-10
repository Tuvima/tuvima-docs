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
  - "chat"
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

An invited person gets a notification with **Join**. Joining opens the title already in the session. The Android phone and tablet, Android TV, iPhone, iPad, Apple TV and TV web apps check for invitations every couple of seconds while you browse and show a card with **Join** and **Not now**; they never interrupt a film that is already playing. Inside a session an app follows pause, play, seek and the room's choice of episode, and reports its own position about every two seconds. On a TV you follow the room's choices and cannot change episode yourself; **Leave Watch together** is in the player's tool row. Closing the video leaves the session. Roku does not join sessions. A strip of avatars with a **Together** badge shows who is here. When someone leaves, the session carries on. It ends when nobody is left, or when the host leaves a host-only room.

## At home and away

Friends on your home network and friends away from home use the same feature.

- **At home.** Everyone streams from your computer as they normally would.
- **Away.** A friend who is away can join only if they are already set up for Remote access with a password, a passkey or a Tuvima ID. If they are not, the window says **Set up Remote access to invite them**, with a link for administrators. Library never opens outside access just because of Watch Together. See [Remote access](../guides/remote-access.md).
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

Announcements say what happened and who did it. They never carry anything anyone typed in chat, and no outside service can send anything into a session.

## Chat

Chat and reactions are part of Tuvima's own subscription service, not a general connection for other apps, so no tool can post messages into a session. Watch Together never depends on chat: if chat is off, unavailable or paused, the film plays and stays in step exactly the same.

- **Chat goes through Tuvima, not through your Library.** Your Library never carries or keeps what anyone types. It only opens a chat room for the session, gives each person a short-lived pass to take a seat, and closes the room when the session ends. The film and your Library's details are never sent.
- **Who can chat.** Chat needs two things: a Trove plan on your server, and a person who is signed in with Tuvima ID. Anyone who has access to the title and meets both gets a seat. Anyone else, including friends you set up with a password, still watches together exactly the same and simply sees no chat: no Chat button, no panel, no card and no message about Tuvima ID. The first time, Tuvima ID asks once: "Chat in Watch Together rooms through Tuvima". Chat is never switched on silently.
- **The card says it once.** The first time a profile opens chat it sees **Before you chat**, a short card (six lines) with **Chat** and **Not now**. Library keeps the answer once for each profile, so agreeing on your phone means your TV and your browser do not ask again. **Settings > Playback > Watch together** shows **Chat card seen** with **Show it again**, which takes your yes back on every device. Library keeps only that yes or no, never any chat.
- **Apps.** Chat works in the Android, iPhone and iPad apps and in the browser. An app that is signed in with Tuvima ID but holds no chat pass shows a short code to approve at Tuvima ID (large enough to read from the sofa on a TV); the pass lasts six hours, lives only in the app's memory, and when it ends a quiet line says "Sign in again to keep chatting" while the film carries on. An app that is not signed in with Tuvima ID shows nothing about chat at all. On a TV it is read-only, and only when the TV app was paired by someone signed in with Tuvima ID: you can read the room and send reactions, and write from your phone. Roku has no chat. An app counts as signed in with Tuvima ID when the person who approved its pairing was.
- **Passes last 6 hours.** If a pass ends in the middle of a film, chat shows one quiet line, **Sign in again to keep chatting**, and the film carries on.
- **One seat per profile, under its own name.** Two profiles in one household share a Tuvima ID but each takes its own seat and shows under its own profile name. There are no separate seats for kids: a Kids profile chats like any other profile that can watch the title.
- **The room's heading is your server's name,** as the owner set it on Tuvima ID, for example "Faruqi Library".
- **Limits.** Each server can have 3 chat rooms open, each room holds 25 seats, and a message is at most 500 characters. Library shows these as quiet notes when a limit is reached.
- **No history.** Someone who joins late sees an empty room, not what was said before.
- **Kept only while the session lasts.** Chat is kept only while the session lasts and is deleted within 10 minutes after it ends. While it is kept, Tuvima can read it: it is **not end-to-end encrypted**.
- **Turning chat on or off.** Any member can turn chat on or off for a session with **Chat for this session**. Off closes the room and leaves playback alone.
- **Mute and block.** Anyone can mute a person (only on their own screen, and nobody is told) or block them (you hide each other, in every room on this server). There is no Report button: the server's administrators look after their own chat, and Tuvima staff don't review it.
- **Removing someone.** An administrator can choose **Remove from chat** for a person. This removes the Tuvima ID they sit under, so every profile under it loses its seat in every room, now and later. **Undo** lets them back.
- **If chat cannot be reached,** the player says "Chat is unavailable" and carries on. If the plan that covers chat ends, Library shows "Chat is paused" and watching together carries on as before.
- **Server setting.** Chat needs the Tuvima Social address in `config/tuvima-id.json` (`social_url`, see [Configuration](../reference/configuration.md#configtuvima-idjson)). While it is empty, chat stays off and nothing is sent to Tuvima Social.

The actions behind chat are in the [Engine API reference](../reference/api-endpoints.md#watch-together-chat).

## Related

- [Play, listen, and read](../guides/playback-and-reading.md)
- [Get alerts on your phone](../guides/phone-alerts.md)
- [Understand privacy and network access](privacy-local-first.md)
