---
title: "Reaching your Library from away"
description: "Let friends and family open your Library from anywhere through a private address from Tuvima, with a normal padlock, and see what it does and does not share."
audience: "administrator"
category: "guide"
product_area: "networking"
tags:
  - "tuvima-id"
  - "remote-access"
  - "certificates"
status: early-access
---

# Reaching your Library from away

Away access lets friends and family open your Library from anywhere, through a private address that Tuvima gives your server. The browser shows a normal padlock, so nobody sees a security warning. At home you do not need it, and your Library keeps working without it.

> **Early Access.** Tuvima ID is arriving step by step. Until away access is ready for your Library, its switch in **Settings** says **Coming soon** and nothing here is on. Away access is never on by itself.

## What you need

- **A Tuvima+ plan with away access.** Both Support 1 and Support 3 include away access. The people you invite do not need one: yours covers everyone on your server.
- **A server linked to Tuvima ID.** See [Sign in to your server with Tuvima ID](signing-in-with-tuvima-id.md).
- **A router you can open one port on.** A port is a numbered door on your router. Away access needs just one open, for secure web traffic.

## Turn it on

You switch it on yourself, in Library.

1. Open the Dashboard and go to the away access settings. Only an administrator sees them.
2. Choose **Turn on away access**.
3. Open one port on your router. Library can try to open it for you if your router allows that. If it cannot, it shows you what to set up by hand; [Router port forwarding](away-from-home/router-port-forwarding.md) walks through it.

Within about a minute Library shows that the secure connection is ready, along with the date it renews. Library also shows your private address. Use it in an invitation, as described in [Invite friends](away-from-home/invite-friends.md).

## How the padlock works

The padlock comes from a certificate: a small file that tells a browser "this address really is this server". Here is who does what.

- **Your server makes its own secret key, at home.** It then sends Tuvima only a request asking Tuvima to vouch for it.
- **Tuvima gets the certificate from Let's Encrypt.** Let's Encrypt is a free and widely trusted certificate authority, a group that browsers already trust to vouch for web addresses.
- **Tuvima renews it for you.** Renewals happen automatically, even while your server is asleep. Your server picks up the new certificate on its daily check.
- **The secret key never leaves your home.** It is not sent to Tuvima and it is never in a backup. If you restore on a new machine, Library simply asks for a new certificate.

## What Tuvima can and cannot see

- **Your videos and music never pass through Tuvima.** They go straight from your home to your friend's device.
- **Tuvima checks from outside, now and then, that the address really reaches your server.** That is the only time Tuvima contacts your home.
- **The address is unlisted, not secret.** Every certificate on the internet is written in public logs, so anyone could find that the address exists. Everything on it still needs a sign-in. Share invite links only with people you trust.

## If something goes wrong

- **Your home internet address changes.** The private address follows it within about 15 minutes. You do nothing.
- **The outside check fails three times in a row** (about 45 minutes). The address stops pointing at your home until the check works again. Nothing at home changes. Common causes are a router that has closed the port or an internet outage; see [Testing and troubleshooting](away-from-home/testing-and-troubleshooting.md).

## When your membership ends

- **For 7 days nothing changes.**
- **After that, the away address stops** and no new certificates are issued. The certificate your server already has runs out on its own.
- **Using Library at home keeps working.**
- **Renew your membership and the same address and invite links come back** within about a minute.

## What stays the same

Using Library at home never needs Tuvima. Local accounts, passwords, passkeys and invitations keep working, and so do the other ways of reaching Library from away.

## Next steps

- [Secure Remote Access](remote-access.md), for the other ways to reach Library from away
- [Passwords and who can sign in from outside](away-from-home/passwords-and-outside-sign-in.md)
- [Turn away access off](away-from-home/turn-access-off.md)
- [Sign in to your server with Tuvima ID](signing-in-with-tuvima-id.md)
