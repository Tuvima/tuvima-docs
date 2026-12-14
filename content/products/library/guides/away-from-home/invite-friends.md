---
title: "Invite friends to your Library"
description: "Create a one-time link or QR code, choose what a friend can see and help them accept an invitation in their browser."
audience: administrator
category: guide
product_area: networking
status: early-access
---

# Invite friends to your Library

Create an invitation so someone can sign in to your Library with their own account and use only the profiles you select. They can open a link or scan a QR code to finish in their browser. They can then pair a phone or TV app.

## What a friend needs

- Away-from-home access that works. Run the **Test** step first. See [Testing and troubleshooting](testing-and-troubleshooting.md).
- With **Tailscale**, the friend must also be able to reach your private address, so they need Tailscale too, and you must share your server with them or invite them to your Tailscale network. Then the invitation works as below. This is the extra effort Tailscale asks of every person. See [Tailscale](tailscale.md).
- With an **own address** (tunnel, Caddy, nginx or router door), the friend can accept the invitation in a browser.

## Create an invitation

The guided flow offers a **Share with friends** card in the **Choose** step, and the Test step offers it again once outside access works. You can also use **Settings → Users & Households → Users → Add a sign-in**, which shows the same invitation.

1. Choose **Share with friends** (or **Invite someone**).
2. Pick **A new person** and enter a name (and, if you like, a different sign-in name; it is a plain name, never an email address), or **A profile without a sign-in** to give an existing profile its own sign-in.
3. **Choose what they can see.** The same household and library pickers you use when adding anyone appear here:
   - **Household.** Which household they belong to, for example Friends.
   - **Libraries.** Which libraries they can open, for example Movies and TV.

   A friend never sees more than you choose here. You can change it later in **Settings → Household**. See [Households](../households.md).
4. Create the invitation. Library shows:
   - the **link** and a **QR code**,
   - a short code you can read out (for example `KQ7M4-XH2TA`),
   - **Copy** buttons,
   - when it expires.

Share the link or QR code privately. If your server offers delivery through Tuvima ID, you can also send an invitation by email.

## What the invitation can and cannot do

| | |
|---|---|
| Works how many times | **Once.** After your friend accepts, the same link no longer works. |
| Lasts | **7 days** by default. The lifetime comes from **Users & Households → Advanced**. After that a new invitation is needed. |
| Stored | Only a fingerprint of the code. It cannot be shown again, so copy it before you leave the screen. |
| Account type | Always a password or passkey. A guest never has a no-password account. |
| Access | Only the household and libraries you picked. |
| Wrong or old code | A plain "this invitation is not valid" answer, the same for both, and repeated wrong codes from outside are slowed down. |

Treat the link like a password until it is used. Send it privately, and do not post the QR where others can scan it.

## What your friend does

1. **Scan the QR code** with their phone's camera, or open the link.
2. **Finish in the browser.** Check the sign-in name and choose a password. If the invitation offers Tuvima ID, your friend can use that option instead.
3. Once signed in, they can use the profiles you selected. They can also pair the Library app or a TV using its device code.

The one-time invitation stays in the browser. Store links, when available, open the app listing without the invitation code. See [Native clients](../../product/native-clients.md) for supported devices.

## If it does not work

| What your friend sees | What to try |
|---|---|
| "This invitation is not valid" | It was already used or has passed 7 days. Make a new one. |
| The page does not load | Your outside address is not reachable from their network. Run the Test step. With Tailscale, they must be connected to Tailscale. |
| They can sign in but see nothing | Check the household and libraries in **Settings → Household**. |

## Taking it back

- **Not yet accepted:** the invitation stops working when it expires. If it went to the wrong person, delete that person's sign-in in **Settings → Users & Households → Users** (**Delete sign-in**), check that it is gone from the list, and make a new invitation for the right person.
- **Already accepted:** remove the sign-in from **Settings → Users & Households → Users** (**Delete sign-in**), and sign out their phone or browser in **Settings → Security & Devices → Devices**.

## Next steps

- [Passwords and who can sign in from outside](passwords-and-outside-sign-in.md)
- [Turn access off](turn-access-off.md)
- [Households](../households.md)
