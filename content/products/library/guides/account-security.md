---
title: "Accounts, profiles, and recovery"
description: "Manage household accounts, profile access, optional administrator locks, and reliable account recovery."
audience: "administrator"
category: "guide"
product_area: "security"
status: current
---

# Accounts, profiles, and recovery

Give each person the right access to Tuvima Library and keep a way to recover the administrator account. Basic account setup takes a few minutes.

An account signs in. A profile holds personal history, preferences, and View Personal Space. Sharing a profile deliberately shares that experience and private space.

## Give someone access

1. Open **Settings → Users & Households → Users** (server administrators only).
2. Choose **Add a sign-in**. Pick **A profile without a sign-in** to give an existing profile its own sign-in, or **A new person** to make their profile as well (a name, their household or **A new household**, and **Kid's profile** if it should be one).
3. Enter the **sign-in name** the person will use (a plain name, not an email address; leave it blank to use the profile's name), then pick how they will sign in for the first time: **Send an invitation** (the default) or **Set a temporary password**.
4. Hand over what Tuvima shows you, through a trusted private channel. It is shown once.
5. Set what that person may see and do on their profile, under **Settings → Household**: the administrator roles, Read, Watch, Listen and View, and the libraries. A sign-in only opens a profile; the profile holds the access.

Only server administrators create sign-ins. There is no public sign-up, and Library never sends an email for this: you hand over the link, code or QR code yourself. While [Tuvima ID](signing-in-with-tuvima-id.md#invite-people) sign-in is on you can also ask Tuvima ID to email the invitation; that email address is used once to send it and is never kept. If Tuvima refuses (for example a second household while the server administrator has no password yet), it says why and nothing is created.

A sign-in can be changed later from its row's "..." menu: **Change sign-in name** keeps the profile and everything in it exactly as it was, **Reset password** (it opens *Set a temporary password*) and **Turn off two-step codes** help someone locked out, and **Delete sign-in** removes the sign-in only; the profile stays and a new sign-in can be added to it.

On a phone, **Settings → Users & Households** shows sign-ins and applications as read-only cards (sign-in name, the profile it opens and its household). Make changes on a computer or tablet.

### Invitation code

An invitation is a short code such as `KQ7M4-XH2TA` (ten letters and digits; the confusing ones, 0, O, 1, I and L, are left out). Tuvima shows the code, a link (`<address>/auth/invite?code=KQ7M4-XH2TA`), a QR code, a **Copy** button for the code and the link, and the expiry. The link uses the server's public address when one is set under **Settings → General** and **Network & Remote Access**, and otherwise the address you are using now. Only a fingerprint of the code is stored, so it cannot be shown again.

The person opens the link (or opens `/auth/invite` and types the code), sees the sign-in name made for them, and chooses a password. Each invitation works once. Its lifetime comes from **Users & Households → Advanced**; the default is seven days. A wrong or expired code gets the same plain answer, and repeated wrong codes from outside the home are slowed down.

This page sets a password only; passkeys can be added afterwards in **Settings → Security & Devices → Extra protection**.

### Temporary password

Choose **Set a temporary password** to type one yourself or press **Generate** for a random 16-character one. It is shown once, with a **Copy** button. The first time the person signs in with it, Tuvima asks them to choose their own password and nothing else works until they do. (On a person's own **Sign-in** sheet the **Must change it at first sign-in** switch is on by default; turning it off sets an ordinary password that does not expire.) Choosing a new one signs out every other device. A temporary password stops working after 7 days; after that the person sees "Ask your administrator for a new temporary password." and you can set another from the user's actions menu (**Reset password**), which also signs them out everywhere.

A sign-in is a name plus a password or passkey; no email address is ever asked for. A sign-in name is a plain name of up to 64 characters that no one else uses (capital letters and extra spaces do not count as a difference). The administrator you create at setup with **Start without a password** has only a name until you secure the account in **Settings → Security & Devices**. Someone who does not need their own sign-in is added as a profile in an existing household instead, and is opened by switching profiles.

## Add a person, and give them their own sign-in

A person is looked after from their own page under **Settings → Household**, which is for administrators only; press a person's row to open their page. What you see depends on who you are:

- A **household administrator** sees the people in their own household (up to 8), and, on **Security & Devices → Devices**, the paired devices and signed-in browsers of their household (every signed-in person sees that page, but a member sees only their own). Nothing from Users & Households is shown, and they cannot reach another household.
- A **server administrator** sees every household on the **Households** page under Users & Households (**Settings → Users & Households → Households**), which lists each household (name, how many people, how many sign-ins) and is the one place to create, rename or remove it. Household lists people and links there. A household can only be removed once it has no people, sign-ins or shared photos.
- Anyone else does not see Profiles. They change their own name, picture and details from **Edit profile** on their Overview, and look after their sign-in under **Settings → Security & Devices**.

On a person's page:

1. **Add profile** (on the Profiles list) adds someone to the household. Enter a name, switch on **Kid's profile** if it is for a child, and set an optional PIN that is asked before anyone switches into them. The household's sign-in can open them straight away; they do not have a sign-in of their own yet.
2. **Sign-in** shows the person's sign-in name, or *No sign-in*. It is read only on the profile page: a server administrator adds, changes and removes sign-ins in **Settings → Users & Households**. A sign-in opens its own profile, and the person can switch to others in their household.
3. **Roles** and **Access** are set on the profile: **Household administrator** (and, for a server administrator, **Server administrator**) switches, and **Access** for Read, Watch, Listen and View and the libraries they can open (all of them unless unticked, saved together with **Save changes**). A household administrator can give only what their own profile has, and cannot show a library the household lacks.
4. **Profile details** sets the PIN asked before anyone switches into that person (4 to 12 digits). A new PIN replaces the old one.
5. **Delete profile** removes the person and everything personal in it, and their sign-in too. You choose whether their photos **Move to Shared** (the default) or are deleted.

When the last sign-in that can look after a household (other than the Library's own) is deleted, the household goes with it: its profiles, and every photo and video of theirs and of the household's Shared Library, are deleted, never moved. The confirmation says so first.

If a household administrator turned on an administrator PIN, Tuvima asks for it the first time the Engine refuses a change.

## Connect a book reader

If your reader supports OPDS catalogs with a username and password, you can try browsing and downloading books and comics directly from your Library. Support varies by reader. This connection alone does not send progress or notes back.

1. Open Library over HTTPS, sign in and choose the profile whose books you want to read.
2. Under **Security & Devices → Devices**, find **Reading devices**. Name one reader and choose **Give reader access**. Confirm your sign-in if prompted.
3. Add an OPDS catalog on that reader. Copy the address, username and reader password shown by Library into their separate fields. Keep your personal sign-in password out of the reader. Save the catalog before closing the password display.
4. Look for a familiar title and try opening it. Library filters the list for the paired profile and excludes Vault titles. Downloading a book does not mark it read.

Use a separate pairing for each reader. Sign it out in **Devices** if it goes missing. This stops new requests, but files already on the device can still be read. When a password expires, create a new pairing and update the reader.

### Choose what appears on one reader

In **Devices**, open **Manage reader shelf** for the pairing. Choose individual books or curated collections. If you turn on next volumes, Library looks for the next accessible numbered volume after a finished one. A title appears once even when it matches multiple selections.

Add the shelf address as a separate OPDS catalog using that reader’s password. Refresh it on the reader to see the selection. Download the books you want. Removing a title from the shelf leaves existing downloads alone. The shelf helps organize books. It does not limit access to the full profile catalog.

The last catalog request and the last progress exchange are separate. Neither tells you that someone opened or finished a book.

### Transfer a file yourself

In **Devices**, search for a book and download its original EPUB or PDF. Transfer a compatible file by USB or use your own document delivery service. Library sends nothing to an outside address. A manual transfer does not connect the reader’s progress or notes to Library.

### Send a copy with Library details

Choose this option when pairing if you want compatible EPUB downloads to include Library’s title, author, publisher and preferred cover where available. The original stays in your Library unchanged. Signed, encrypted, oversized or incompatible files use the original. Download again to get a changed cover. The option is independent of progress sync.

### Try KOReader progress sync

Progress sync is experimental. Turn it on when you create the pairing. In KOReader’s **Progress sync**, enter the custom server address shown by Library and sign in with the same reader credentials. Choose binary matching. Download the complete file from this reader’s catalog. A file copied another way may look identical and still have no link to this pairing.

Start with a familiar page and check it in Library. Some EPUB passages, PDF pages and comic layouts cannot be matched. Notes do not travel through this connection.

### Choose between two positions

If two devices moved independently, open **Devices** in the profile that read or played the title. Compare the saved places and choose the one you want to resume from. You can keep an earlier place when rereading. If the file changed, Library may only offer to keep its current position. If another device moves while you decide, check the updated choices.

## Protect admin settings

Administrator rights belong to the profile: a profile is a server administrator or a household administrator, and the settings only open while that profile is the one in use. The optional PIN lock is a setting on the profile too.

1. Make sure the profile holds an administrator role (**Settings → Household**, the person's **Access & safety** tab) and has a PIN (**Profile details**). There is one PIN per profile; admin pages and Vault mode ask for that same PIN.
2. Open the person's page under **Settings → Household**. An **Administrator PIN** group appears there, on your own profile or, for a server administrator, on anyone's.
3. Turn on **Ask for a PIN to open administrator settings** (it is off until you do) and choose how long an unlock lasts.

For example, Mom is a household administrator and signs in as `Mom` into her own profile. If she also needs server settings, she switches to Shy's profile, which asks for Shy's PIN when he has turned this on.

The PIN lock protects settings after sign-in. It is separate from the sign-in password. Switching profiles clears the active admin unlock. With the switch off, admin pages open without a PIN.

## Manage your sign-in methods

Signing in shows your household's profiles with your own already selected; press **Continue** (or Enter) or click another person, with their PIN when they have one. Away from home, everyone signs in with their own sign-in name (or through one Tuvima ID for the household, see [Sign in to your server with Tuvima ID](signing-in-with-tuvima-id.md)), so people never need to share a password. At home, the profile picker opens a profile directly; a profile's PIN, if it has one, is asked before anyone switches into it.

Open **Settings → Security & Devices**. **Password** changes your password. Once you have a password, **Extra protection** opens one sheet for passkeys, two-step codes, accounts you sign in with and recovery codes. Everyone sees **Sign out everywhere else** under *Access*, which signs out your other sessions (for example a lost phone) and keeps the one you are using; administrators also see **Devices** there. Under *Your photos*, **Who viewed your photos** lists, read-only and newest first, each time a server administrator opened your photos (the household's own administrator also sees views of the household's Shared Library); the times are shown in UTC and nothing there can be deleted.

Password resets revoke existing sessions. Tuvima prevents removal of the final usable authenticator.

Passkeys need a secure browser origin. Development on `localhost` is allowed; other hostnames need HTTPS and the server's public address (`remote.public_hostname`, set under **Settings → General** and **Network & Remote Access**). **Users & Households → Advanced** reports readiness and explains unavailable methods.

## Secure a this-computer account

If you started Tuvima on your desktop without a password (**Use Tuvima on this computer**), that account has no password and no passkey. **Any device on your home network can use it, including a guest on your home Wi-Fi, and it has administrator rights.** From outside your home Tuvima refuses it: a profile with no password stays home only (see [Passwords and who can sign in from outside](away-from-home/passwords-and-outside-sign-in.md)). Add a password or passkey as soon as other people share your network, and before you set up away-from-home access, which needs the administrator to have a password.

To close it, open **Settings → Security & Devices → Password**, which shows **Secure your account**. Enter a password (at least 12 characters) and confirm it; the account keeps the sign-in name it was made with, and that is the name you use from other devices. You get a new set of recovery codes, and the account becomes a normal one that always asks for its password or passkey. You can add a passkey afterwards. Installs that start with a password are normal accounts from the first sign-in.

## Confirm it's you

Changing your password, adding or removing a passkey, linking or unlinking a provider, replacing recovery codes, signing out other sessions, and setting or removing a PIN need a sign-in from the last 10 minutes. If yours is older, a **Confirm it's you** window asks for your password or passkey, then finishes what you were doing. Accounts that work only on this computer have no password to ask for, so they are not asked. Tuvima still refuses to remove your last sign-in method, and there is no action to remove a password.

## Two-step codes (optional)

Two-step codes add a second check to password sign-in. You turn them on yourself in **Settings → Security & Devices → Extra protection → Two-step codes**: after confirming it's you, scan the picture with an authenticator app (or type the key it shows), enter the 6-digit code the app gives you, and save the new recovery codes that appear. From then on, signing in with your password also asks for **the 6-digit code from your authenticator app**. If your phone is lost, choose **Use a recovery code instead**; each recovery code works once.

- Passkey and **Sign in with…** sign-ins never ask for a code. They are already a second kind of proof.
- **Confirm it's you** also asks for the code while two-step is on.
- To turn it off, confirm it's you, then enter a fresh code (wait for the next one if you just used one) or a recovery code.
- If someone loses both their phone and their recovery codes, an administrator can turn their codes off from that person's page under **Settings → Household**, in **Household access** → **Two-step codes** (for a person with their own sign-in): a server administrator for anyone, a household administrator for their own household. This is recorded in the audit log. You can also run `tuvima-admin auth reset-two-step --name "Their sign-in name"` on the computer that hosts Tuvima.
- Codes are checked offline against a secret stored encrypted on your server. Nothing is sent to any service, and there are no text or email codes.

## Password rules

A password needs at least 12 characters, up to 128. It cannot be a common password (such as `iloveyou1234`) or match your sign-in name or display name, and capitals do not get around the list. These rules apply when a password is set or changed. Passwords created earlier keep working until they are changed.

## Recover a lost password

Tuvima never sends a reset email, and no sign-in uses one. There are three ways back in, from the simplest:

1. **A saved recovery code.** On the sign-in page choose **Forgot your password?** (it opens `/auth/recover`), type your sign-in name, one of your saved one-time recovery codes and a new password. Each code works once; Tuvima gives you a new set when you finish. Keep recovery codes outside the server.
2. **An administrator resets it.** A server administrator opens **Settings → Users & Households → Users**, chooses **Reset password** on the person's row, and types a temporary password. It signs the person out everywhere, works only to choose a new password, and stops working after 7 days. See [Temporary password](#temporary-password).
3. **The server reset command, for a locked-out administrator.** If every administrator has lost the password, the recovery codes and any passkey, use the command on the computer that hosts Tuvima. It needs administrator control of that computer or its container and has no Dashboard or Engine HTTP equivalent, so nobody can run it across the internet.

### The server reset command

```text
tuvima-admin auth reset-password --name <name>
```

`<name>` is the administrator's sign-in name (capital letters and extra spaces do not matter); put it in quotes if it has a space, for example `--name "Shy Admin"`. If you leave `--name` out, the command asks for it.

Run it on the computer that hosts Tuvima, as its administrator:

- **Windows or a host install that includes the console:** open an elevated terminal (Run as administrator) and run the command above.
- **Linux or macOS:** run it as root, for example `sudo tuvima-admin auth reset-password --name "<name>"`.
- **Docker:** run it inside the container. `-it` is needed so you can type the password, and `--user 0` runs it as root:

  ```bash
  docker exec -it --user 0 tuvima-library /app/admin/tuvima-admin auth reset-password --name "<name>"
  ```

- **A source checkout:**

  ```powershell
  dotnet run --project src/MediaEngine.Admin -- auth reset-password --name "<name>" --config-dir config
  ```

The command asks for the new password twice, at a hidden prompt (never put it in the command itself). It then:

- sets the administrator's password (an administrator who only had a passkey gets a password this way);
- signs that administrator out everywhere;
- lifts any sign-in lockout on the account;
- prints ten new one-time recovery codes, and the old codes stop working, so save the new ones outside the server.

It is for **server administrators** only. For anyone else, ask an administrator to use **Reset password**, or use a recovery code. It says plainly why it refuses when the name is not found, the account is not a server administrator, or it is a this-computer account with no password yet (add a password from **Settings → Security & Devices** first). It needs an existing data store and does not create one: if it cannot find your library, add `--config-dir <path>` or set `TUVIMA_CONFIG_DIR`.

### Start first-run setup from another device

Before the first administrator exists, `tuvima-admin setup code` prints an eight-character one-time code (valid 30 minutes) that the setup page asks for when you open it from another device on your home network. In the container the command is on the path: `docker exec -it <container> tuvima-admin setup code`. It refuses to run once an administrator exists (exit code 5).

## The mail server is for alerts only

Library can send administrators alerts by email through a mail server you set up under **Settings → General → Notifications** (see [Phone and email alerts](phone-alerts.md)). That is all the mail server does. Sign-in, invitations and password recovery never use it, and no sign-in asks for an email address.

The mail server form has an explicit **Send alerts to** address: the one inbox that receives the emailed alerts (a backup failed, a needed tool is missing, a plugin is broken, the disk is low). Email counts as set up only when that address is filled in, and **Send test to me** sends to it. Security alerts, such as a new device signing in or several failed sign-ins, are never emailed; they stay in the Dashboard inbox and any phone or chat channel you route them to, and Settings shows a dash for them in the Email column.

## Next steps

- [Connect an external sign-in provider](external-authentication.md).
- [Configure secure remote access](remote-access.md).
- [Back up and test recovery](operations-and-recovery.md).
