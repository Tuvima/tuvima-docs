---
title: Make a picture
description: Turn a description into a picture with a cloud model, see the cost first, and keep or download the result. Paid, and your words leave this PC.
audience: user
category: guide
product_area: onyx-studio
status: early-access
---

:::note[Early access]
This feature is new in Onyx Studio 0.7. Expect rough edges, and please report anything that goes wrong on the project's issues page.
:::

Onyx Studio can make a picture from a few words. It uses a cloud model, so **it is paid and your description is sent to the company that makes the picture**. You always see the cost first, and nothing is made until you press the button.

## What you need

Connect **OpenAI**, **Gemini** or **OpenRouter** with your own key, the same way you add a cloud model in the model picker. Until one is connected, the **Make a picture** button doesn't appear. Other providers don't make pictures here.

## Make a picture in a chat

1. Type what the picture should show in the message box.
2. Press **Make a picture**.
3. If you have more than one picture model, pick one under **Picture model**. Each shows its name, provider and cost.
4. Read the cost line: **Cost: … for one picture**, with the label **Paid · leaves this PC**. It also says that the price is an estimate and the provider bills you.
5. Press **Make the picture**, or **Cancel**.

The picture appears in the chat and is saved with it. Press **Save picture** to download it to your computer.

## How prices are shown

Onyx Studio shows a price only when the provider publishes one per picture, for example "about $0.039". When it can't confirm a price, it says **price not confirmed — check your provider** instead of guessing, so look at your provider's pricing page before you go on. Prices are estimates; your provider's bill is the truth.

## Let the AI ask for a picture

The AI can also ask to make a picture while it answers.

1. Open **Settings › Tools** and find **Pictures from a cloud model**.
2. Turn on **Let the AI ask for a picture** and choose the **Picture model**.
3. In a chat, turn on **Tools ▾**.

Every picture the AI asks for appears on a card with its cost, and you choose **Allow once** or **Don't allow** each time. There is no "Always allow" for pictures, because each one costs money. See [Let the AI use tools](tools.md).

## On a phone

A paired phone can make pictures only if the owner of the PC turned on **Let paired devices use my cloud models**. The picture is made through the PC's connection and your key stays on the PC. It is off by default.

## Next steps

- [Speak instead of typing](voice.md)
- [Let the AI use tools](tools.md)
