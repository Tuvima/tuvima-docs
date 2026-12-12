---
title: Set up chat channels
description: Add live chat channels beside your forums, choose who can read and post, set slow mode and automatic clearing, and start a community that opens on chat.
audience: user
category: guide
product_area: tuvima
status: early-access
---

**Chat channels** are live chat rooms for your members, beside your forums. Use forums for conversations worth keeping and channels for quick, everyday talk. [Chat channels](../guides/chat-channels.md) explains how members use them.

<figure class="tv-screens">
<img class="tv-desktop tv-light" src="../assets/screens/owner-chat-channels-desktop-light.jpg" alt="A community&#x27;s chat channels as the owner sees them." width="1600" height="1000" loading="lazy" decoding="async">
<img class="tv-desktop tv-dark" src="../assets/screens/owner-chat-channels-desktop-dark.jpg" alt="A community&#x27;s chat channels as the owner sees them." width="1600" height="1000" loading="lazy" decoding="async">
<img class="tv-phone tv-light" src="../assets/screens/owner-chat-channels-phone-light.jpg" alt="The same screen on a phone." width="585" height="1266" loading="lazy" decoding="async">
<img class="tv-phone tv-dark" src="../assets/screens/owner-chat-channels-phone-dark.jpg" alt="The same screen on a phone." width="585" height="1266" loading="lazy" decoding="async">
<figcaption>On a computer and on a phone; select a picture to see it full size. Everyone shown is a made-up sample person.</figcaption>
</figure>

Channels are always for members only. Visitors never see them, even in a public community, and nothing from a channel shows on the Tuvima front page, the Home feed or search engines.

Owners and admins set up channels.

## The Chat channels add-on

Chat channels are one of Tuvima's built-in [add-ons](add-ons.md), and the add-on is **on** by default.

To switch it off, open **Manage**, then **Features**, choose the **Add-ons** tab, and untick **Chat channels**.

- Switching it off hides the **Chat** tab and every channel from everyone.
- **Nothing is deleted.** Switch it on again and the channels and their messages are back.

A community only shows the **Chat** tab once it has at least one channel a member can read.

## Three ways to start a community

When you [start a community](start-a-community.md), the **Forums** step asks **How will people talk?**

- **Forum community.** Lasting conversations in forums, with no channels to begin with. You can add chat at any time.
- **Chat community.** Tuvima sets up three starter channels, and the community **opens on chat**. You still get a forum for things worth keeping.
- **Both.** Forums on the home page, with the same three starter channels beside them.

The three starter channels are:

- **general**, for talking about anything;
- **introductions**, for new members to say hello;
- **announcements**, a read-only channel where only moderators and up can post.

You can rename, change or delete them afterwards.

### What "opens on chat" means

In a chat community, a member who opens the community's address lands on the **Chat** tab instead of the home page. The **Home** tab is still there and shows the home page as usual.

Visitors, and people who have not joined, always see the home page. They never see chat.

## Add a channel

1. Open **Manage**, then **Forums and channels** under **Community**. The **All places** tab lists every forum and chat channel.
2. In the category you want, choose **Add a chat channel**, next to **Add a forum**.
3. Fill in:
   - **Name**, up to 50 characters. Each channel in a community needs its own name.
   - **What it is for** (optional), a short description shown under the channel's name.
   - **Category**.
   - **Who can post**: **Everyone who can read**, or **Only moderators and up**, which makes an announcements channel.
   - **Slow mode**, if you want it.
4. Choose **Add channel**.

A new channel can be read by every member who can open its category. A community can have up to 50 channels.

Each channel is listed under its category's forums with a **Chat channel** badge. Drag its grip, or use **···** then **Move up**, **Move down** or **Move to…**, to change the order; **Open settings** opens its settings and **Delete** removes it. See [change the order](categories-and-forums.md#change-the-order). These only show while the Chat channels add-on is on.

Someone who holds only **Manage chat channels** sees a **Chat channels** page in **Manage**. It shows each category's channels, with **Add a chat channel**, ordering and **Open settings**, and no category or forum controls.

People who can manage channels also see **Manage channels** at the top of the channel list in **Chat**.

## Channel settings

Choose the channel in the tree, or **Open settings** in its **···** menu. A channel has two tabs, **Basics** and **Access**, and they share the page's one save bar.

### Basics

Change the **Name**, **What it is for** and the **Category**. Moving a channel puts it last in its new category. Then choose **Save changes**.

### Who can read and post

Choose **Who can see and post** to open the same choices a forum has; see [choose who can see and post in each area](area-access.md). Two things are different for a channel:

- A channel can never be opened to visitors. The widest choice is all members.
- A channel can only narrow what its category allows.

**Only some members** lets you pick who can read, or who can post, by level, role or member tier.

### Role exceptions

Under **Role exceptions here** on the **Access** tab, you set what a role can or can't do in this channel: write messages, react, add links and more, and staff actions such as removing messages. See [set permissions for a place](place-permissions.md). **Who can see and post** still decides who is in the channel at all.

### Read-only channels

A read-only channel is one where only some members can post, for example **announcements**. Everyone else who can read it sees "Only some members can post here" in place of the message box. They can still read and react.

For finer control, use **Role exceptions here**: set **Post messages in chat** to **Deny** for Everyone and **Allow** for a role such as Announcer. See [a read-only announcements channel](place-permissions.md#a-read-only-announcements-channel).

### Slow mode

**Slow mode** sets how long each member waits between their own messages: 30 seconds, 1 minute, 5 minutes, 15 minutes or 1 hour. It keeps a busy channel readable. Members see a line under the message box telling them when they can write again.

### Clear old messages

By default a channel keeps its history: **Never: keep the history**. Under **Clear old messages** you can have messages cleared automatically **After 30 days**, **After 90 days** or **After a year**.

:::caution
Cleared messages are gone for good. When you switch clearing on, or choose a shorter time, every message already older than that is deleted within the hour, and nobody can bring it back. You tick a box to confirm before it is saved.
:::

After that, each message is deleted as it reaches that age. Forum conversations that members made from chat messages stay in their forums. Members can see in the channel's info that its messages are cleared.

## Delete a channel

Choose **Delete** next to the channel, or **Delete channel** at the bottom of its settings. Tick the box to confirm, then choose **Delete channel**.

:::caution
Deleting a channel deletes every message in it for good, along with any reports about those messages. This can't be undone. Forum conversations made from its messages stay in their forums.
:::

To hide chat without deleting anything, switch off the Chat channels add-on instead.

A category that still holds channels can't be deleted. Move or delete its channels first.

## Moderating chat

The rules you already have apply in chat: suspensions, bans and [newcomer limits](warnings-and-filters.md#newcomers) work as they do for posts. Only word filters set for every forum apply in chat: see [word filters in chat channels](warnings-and-filters.md#word-filters-in-chat-channels). A newcomer's hourly limit counts chat messages and forum posts together.

- **Removing messages.** Moderators can open **Message options** on any message and choose **Remove message**. A line saying "This message was removed" stays in its place. The removal is written in your community's moderation log as "Removed a message in a chat channel", **without the message's text**.
- **Reports.** When a member reports a channel message, it goes to your community's moderators, with the message and up to 5 messages before and after it. A moderator only receives reports about channels they can read. If the reported message is a voice message, the report keeps a copy of that one recording, so moderators can play it even after the message is deleted. They can play only the reported recording, never other voice messages around it. The recording is deleted a year after the report is handled; the report and its written copy of the conversation stay. (Voice messages are not available yet.)
- **Keeping good chat.** Anyone can turn their own messages into a forum conversation with **Turn into a conversation**. Turning other people's messages needs the **Turn anyone's chat messages into a conversation** permission, which the ready-made Owner, Admin and Moderator roles have. You can switch it on or off for a role on the [Roles](roles.md) screen. Every writer is credited, and a link is left in the channel.
- **Moderator tag.** In a channel, messages from people who hold a moderation permission carry a **Moderator** tag. Moderators write to members privately as the community instead; see [moderator messages](moderator-messages.md). Private messages are never reported to moderators: members report threats in them to Tuvima staff instead.

## What to tell your members about privacy

- Channels are not end-to-end encrypted, the kind of protection where even the company running a service cannot read them.
- You and your moderators can read every channel you have access to. Unlike [private messages](../guides/messages.md), a channel is a shared room, not a private conversation.
- Like everything else stored on Tuvima, channel messages can be read by the Tuvima team.

## Next steps

- [Categories, forums and the front page](categories-and-forums.md)
- [Set permissions for a place](place-permissions.md)
- [Add-ons](add-ons.md)
- [Moderator tools](moderator-tools.md)
