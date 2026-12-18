---
title: "Open the door: Library's own secure connection"
description: "Let Library open one port in your router by itself and serve its own secure connection, with what you will see, what to do when the router says no, and what is never backed up."
audience: administrator
category: guide
product_area: networking
status: early-access
---

# Open the door: Library's own secure connection

Library can open one door in your router by itself and answer on it with its own secure (HTTPS) connection, so your phone can reach your Library from anywhere without Tailscale, a tunnel or a proxy. Nothing is opened until you press **Open the door** on Settings > Network & Remote Access > Remote access. No video ever passes through Tuvima: your phone connects straight to your home.

> **Early Access.** If the certificate source is unavailable, Library will not ask your router to open a port. The secure address and certificate require Tuvima ID in a production build.

## What you will see

Press **Open the door**. Three steps tick off one by one:

1. **Router answered.** Library asked your router (using UPnP, NAT-PMP or PCP, whichever it speaks).
2. **Port opened.** The router agreed. Library says "Library opened port 29443 on your router".
3. **Secure connection ready.** Library's own secure connection answers with its certificate. After the first time you may be asked to restart Library once so the secure connection can start.

The default port is 29443. Use the Remote access guide to choose an available port. Opening the port, choosing another port and retrying a mapping all require an enabled server administrator with a password or passkey. Library checks these requirements again at startup and before renewing the mapping. If your router reports a shared internet address, Library warns you. If it learns this only after opening the port, it asks the router to remove the mapping.

## Your Tuvima address and the outside check

Once the secure connection answers, Library asks Tuvima ID for your server's address, an unlisted name that looks like `<random letters>.library.tuvima.app`, and asks Tuvima to check from outside that your door really answers. The card then says **Reachable from anywhere** and shows the address with a copy button and a QR code, or it gives the one likeliest reason and one next step:

| Reason | What to do |
|---|---|
| Port closed | Forward the port on your router to this computer, then press **Check again**. |
| Firewall or a second router | Allow Library through this computer's firewall, and check that no other router sits in front of yours. |
| Certificate | Wait for the certificate to finish, or restart Library if it asks you to. |
| Shared address | Use Tailscale or a tunnel instead. |

**Away from home, you sign in with Tuvima ID.** While your Tuvima address is in use and your server is linked to Tuvima ID, a visit from outside signs in with Tuvima ID only. There is no password to guess from the internet, and a local password or passkey is not accepted on that address. At home and on this computer nothing changes: your passwords, passkeys and no-password profiles work as before. If you open your own port, or use your own tunnel, proxy or Tailscale, or your server is not linked to Tuvima ID, each person signs in with a sign-in name and a password or passkey instead, with the sign-in limiter on.

Tuvima only helps your friends find your server. It sees when your server is online and the result of the outside check, never what is in your Library, and it never carries video. Roku and similar apps use the plain address only when the check says **Reachable from anywhere**.

Certificate status shows on the card as **Secure connection ready**, **Renews on** a date, or **Expires soon** (amber, ten days before the end). Library looks daily, retries after 1 hour, 6 hours and 24 hours, and keeps the old certificate until it runs out. If it does run out the card says "Not reachable: certificate expired" and home use is untouched.

If your Tuvima+ plan ends, nothing changes during the seven days of grace. After that Tuvima stops publishing the address and refuses new certificates, and the name stays reserved: renewing the plan brings back the same address.

If Tuvima's address service is not answering, the card says so and that home use is unaffected.

## When it does not work

| What you see | What it means and what to do |
|---|---|
| A warning about a shared address, before anything is changed | Your internet provider shares one public address between many homes, so a door in your router cannot work. Use [Tailscale](tailscale.md) or a [Cloudflare Tunnel](cloudflare-tunnel.md). |
| Steps to forward by hand, with the address and port ready to copy | Your router would not open the door itself. Open its settings page, forward the port (TCP) to this computer, then press **Check again**. |
| "Another program is already using port ..." with a button for the next free port | Another program holds the port. Press the button to use the next free one. |
| "Waiting for your secure address and certificate" | The door is open and Library is waiting for its certificate. |

If your router refuses the outside port, Library tries the next few ports before it shows the by-hand steps.

## Unlisted, not secret

The address is **unlisted, not secret**. Browsers require every certificate to appear in public certificate logs, so anyone who looks in those logs can see that the address exists. What protects your Library is sign-in on every route: people connecting this way are always treated as outside visitors, so a profile without a password cannot sign in, and sign-in attempts are rate limited.

## Your certificate and its key

- The secret key is made on your computer and never leaves it. Only a signing request goes to Tuvima, which orders the certificate.
- The key and the certificate are **never put in any backup**. After a restore, Library asks for a new certificate, which takes about a minute.
- The certificate renews by itself when about a third of its life is left. A replaced certificate is used straight away, with no restart.
- The certificate covers the outside address only. HTTPS for your home network stays your own choice (your own proxy, tunnel or Tailscale).

## Turning it off

Use the off switch on the Remote access page (**Allow connections from outside**). Library closes the router door and the secure connection stops at the next restart. Home use is never touched.
