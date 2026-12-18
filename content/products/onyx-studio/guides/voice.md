---
title: Speak instead of typing and read replies aloud
description: Talk to Onyx Studio with the microphone button, check the words before you send them, and have replies read out with your computer's own voice.
audience: user
category: guide
product_area: onyx-studio
status: early-access
---

:::note[Early access]
This feature is new in Onyx Studio 0.7. Expect rough edges, and please report anything that goes wrong on the project's issues page.
:::

You can talk instead of typing, and you can have a reply read out to you. Both work on your own computer: nothing you say is sent to the cloud.

## Speak instead of typing

The microphone button sits next to the message box on Windows, Linux and Mac computers. It isn't on phones yet; phone apps come later.

1. Press the microphone button (**Speak instead of typing**). Either **hold** it while you talk and let go to finish, or **tap** once to start and tap again to stop.
2. While you talk, the chat says **Listening… let go, or tap again, to finish**. Then it says **Turning your words into text…**.
3. Your words appear in the message box. Read them, fix anything, and press Send when you're happy. **Onyx Studio never sends what you said on its own.**

If nothing was heard, you see "Nothing was heard. Try again, a little closer to the microphone."

### The first time: download the speech model

Turning speech into text needs a speech model. The first time you press the button, Onyx Studio asks first:

- It's a one-time download of about **148 MB** from Hugging Face.
- Onyx Studio checks the file against a known checksum (a fingerprint) and throws it away if it doesn't match.
- Choose **Download (148 MB)**, or **Not now**.

The model is kept in a `speech` folder inside Onyx Studio's own folder, and it is used only on this computer.

### The microphone message

Your computer asks whether Onyx Studio may use the microphone. Onyx Studio promises two things: it uses the microphone only while you hold the button, and speech is turned into text on this device. If you say no, the chat says Onyx Studio isn't allowed to use the microphone. Allow it in your computer's privacy settings, then try again.

### Remove or add the model later

Open **Settings › General**, switch to the **Advanced** view, and find **Speaking instead of typing**. It says whether the model is ready. Choose **Remove the model** to free about 150 MB, or **Download** to get it ahead of time. The button reappears in chats and offers the download again whenever you need it.

### Good to know

- **Processor:** speech to text needs a processor from about 2013 or later (Intel or AMD).
- **Linux:** Linux allows the microphone only right after you press the button, so Onyx Studio asks for it as you press the button. If it can't start, press the button again.
- **Languages:** the speech model understands many languages.

## Read a reply aloud

1. Under a reply, press the speaker button (**Read this reply aloud**). The button changes to **Stop reading aloud**; press it to stop.
2. To have every new reply read out, open **Settings › General**, switch to the **Advanced** view and turn on **Read replies aloud automatically**.

Onyx Studio uses your computer's own voices, so nothing is sent anywhere, and there is no download. Reading stops when a new message starts, so replies never talk over each other. If your computer has no voices, the speaker button doesn't appear.

## Next steps

- [Chats](chats.md)
- [Make a picture](pictures.md)
