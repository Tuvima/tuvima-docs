---
title: "Chats: versions, search and export"
description: Edit a message, ask for another answer and flip between versions, find words in a chat or across all chats, and export a chat as Markdown or PDF.
audience: user
category: guide
product_area: onyx-studio
status: early-access
---

:::note[Early access]
This page describes Onyx Studio 0.9.1. Onyx Studio is new, so some details may change.
:::

## Choose the model in the chat box

The model is chosen where you type. In the chat box, the **model button** (with a chip icon) shows the model's name. Select it to open **Choose a model**. Next to it are **+** (attach files, and turn **Tools** on or off for this chat), the **Thinking** button, the microphone and **Send**.

- **Start a new chat.** The box sits in the middle of the screen, so you choose the model before your first message.
- **Pick from the list.** **On this PC** lists your downloaded models; type in **Search your models** to narrow it. A **Cloud** section lists models from providers you've connected and is labelled **Paid · leaves this PC**, because your messages go to that provider and cost money.
- **Change how it loads.** Choose **Load settings…** to set **Conversation length** and **Thinking** for the model you're about to load.
- **Need another model?** Choose **Get more models** to open [Models](choose-a-model.md), or **Connect a cloud model** to add one.
- **Watch it load.** A model that isn't loaded yet starts loading when you pick it, or when you send your first message. A bar in the box shows the progress. Press **Cancel** to stop it and go back to the model you had before.
- **Each chat remembers its model.** Reopen a chat and it's still using the model you chose. Switching models keeps the whole conversation.

## Attach pictures and files

Select **+**, or drag pictures and files onto the chat: while you drag, the chat box turns orange and says **Drop pictures or files to attach them**. Attached pictures show a small preview in the chat box, with **×** to remove one before you send.

Pictures you've sent show as previews in the chat. Select one to see it full size.

### Hide pictures

**Pictures shown** at the top of a chat switches to **Pictures hidden**, which blurs every picture in every chat until you choose to see one. Select **Show** on a blurred picture to see just that one. Onyx Studio remembers your choice on this device, and the same switch is **Show picture previews** in **Settings › General**. Pictures a cloud model made for you are hidden too.

## Rename, move or delete a chat

- **In the sidebar,** point at a chat (on a touch screen it's always shown) and select **⋯**: **Rename**, **Move to project…** or **Delete**. Deleting asks first.
- **In an open chat,** select the pencil next to its title to rename it (**Enter** saves, **Esc** cancels), or open **⋯** at the top right. That menu also has **Instructions** (standing directions for this chat), **Compare with another model…**, **Find in chat**, **Export…** and **Delete chat**.

## Edit a message or ask again

- Select **Edit message** on something you wrote, change it and save. The AI answers the new version.
- Select **Write this answer again** on an answer to get a different one.

Nothing is lost. The message then shows **‹ 2 of 3 ›**: use **Previous version** and **Next version** to move between your versions, and the chat follows the one you pick. These buttons are turned off while the AI is writing.

## If an answer doesn't arrive

When the AI can't answer, the chat says why in plain words, under your message, and keeps saying so after you reopen the chat. Each message has **Try again**, **Show details** for the engine's own words, and an error code you can quote if you ask for help.

| Message | What to do |
| --- | --- |
| **Your PC is low on memory** | Close a program you aren't using, then **Try again**. The message lists the three programs using the most memory right now. **Use less memory** turns on **Save memory**, chooses the **Standard** conversation length and restarts the AI. |
| **Your graphics card ran out of memory** | Close games or other programs that use the graphics card, or start a smaller model. |
| **This chat is longer than the model can read at once** | Start a new chat, or pick a model that reads longer chats. |
| **Your AI couldn't answer** | **Try again**. If it keeps happening, start a new chat. |

On PCs with 24 GB of memory or more, the AI keeps 1 GB of memory free for Windows and your programs; on smaller PCs it keeps 2 GB. Pictures and long messages need extra room while the AI reads them.

When little memory is free at start, the recommended settings already begin with **Standard** length and **Save memory**, and the settings card says so. A choice you make yourself is never changed.

## Find words in one chat

Press **Ctrl+F** (**Cmd+F** on a Mac), or choose **⋯ › Find in chat**. Type to mark every match. Press **Enter** or the arrow buttons for the next or **Previous match**, and **Esc** to close. It shows how many matches there are, for example "2 of 5", or **No matches**.

## Search all chats

Type in **Search all chats** at the top of the chat list. Results show each chat's title, the matching words in context and the date. Select one to open the chat at that message. Select **Clear search** to go back to your chats.

## Export a chat

In a chat, open **⋯** at the top right, choose **Export…**, and then:

- **Markdown** saves the chat as a text file.
- **PDF** opens your system's print window. Choose **Save as PDF**.

On a phone, the Markdown file goes to the share sheet. A phone can't make a PDF itself, so **PDF** saves or shares the chat as a web page (.html) that you can open and print to PDF.

## Next steps

- [Saved instructions](saved-instructions.md)
