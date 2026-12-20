---
title: Choose a model
description: "Find a model in three tabs, see how it runs on your PC's hardware, pick a size, and read its facts and model card from Hugging Face."
audience: user
category: guide
product_area: onyx-studio
status: early-access
---

:::note[Early access]
This page describes Onyx Studio 0.9.1. Onyx Studio is new, so some details may change.
:::

Select a model on the **Models** screen to open its page. Everything you need to choose is on it, and nothing is downloaded until you select **Download**.

## Find your way around the list

The list on the left shows one model per row: a coloured tile, its name, what it's for in one line, and how it runs on this PC. A row can also say **Downloaded**, **Downloading 45%** or **Running now**. Select a row to open the model's page on the right. Drag the handle between the list and the page to make the list wider or narrower; Onyx Studio remembers the width.

- **Search.** Type in **Search models and Hugging Face**.
- **Tabs.** **Recommended** shows the models Onyx Studio picks for its users. **Downloaded** shows the ones on this PC. **Made by others** shows [copies other people uploaded](#made-by-others).
- **Only models this PC can run.** On by default. It hides every model that's too big for your graphics card and RAM, except ones you've already downloaded, so you can still start or delete them. Your PC's graphics card and RAM are shown beside it.
- **Filter.** Select **Filters** to narrow the list by size, **Maker** and what a model can do. The button shows how many filters are on, and each one also appears as a tag you can remove with its **×**.
- **Sort.** Select the sort button for **Best for this PC**, **Most downloaded**, **Recently updated**, **Size** or **Name**.

## How a model runs on this PC

Each row says how the model runs, judged from your hardware: the size of your graphics card's memory, the size of your RAM and whether your models are on an SSD. It doesn't change when other programs are open or another model is running, so a model never flips between "runs" and "too big".

| Label | What it means |
| --- | --- |
| **Fits the graphics card** | The whole model fits in your graphics card's memory, so it runs at full speed. |
| **Graphics card + RAM** | Part of the model sits in your computer's RAM. It runs well, a little slower. |
| **Graphics card + SSD** | Part of the model is read from your SSD as it answers. It runs, more slowly. |
| **Too big for this PC** | It won't run on this hardware. |

The model that's running shows **Running now** instead.

**RAM help** works only for some models. Models like Qwen4 are split into many small specialist parts and use only a few of them for each word, so the engine can keep the busiest parts on your graphics card and the rest in RAM or on the SSD. Others, such as Gemma 4 12B, use all of themselves for every word, so they have to fit on the graphics card whole. Their page says so.

When you start a model, Onyx Studio does check what's free at that moment. If other programs hold too much memory just then, it says so and suggests closing something.

## The model's page

The page shows what the model offers and nothing more: its name and maker, downloads, likes and when it was updated, then:

- **Size.** The recommended size is already chosen, in plain words such as **Best quality · 34.4 GB**; open the list to pick a smaller one. Bigger sizes are usually smarter but need more memory. One line says how it runs on this PC, with **Show details** for the reason and the file's format. Then **Download**, **Start a chat** for a model you already have, or **Open chat** for the one that's running. **⋯** holds **Open folder** and **Delete**.
- **Details.** What it's for, its size in parameters, licence, longest chat and what it can do, plus a link to copies of it that other people made, if there are any.
- **Model card.** The author's own description from Hugging Face, as written.

## Made by others

People change models and share the result: a copy with its refusals removed, say, or one packed smaller. **Made by others** lists these copies, one row each, with a line saying what kind of copy it is and who made it, for example **Uncensored copy of Qwen4 by johnlockejrr**. On a model's page, **N copies of this model made by other people** opens this tab showing only that model's copies; remove the **Copies of …** tag to see them all. Only download models from people you trust.

## On a phone

On a phone the list fills the screen and a model's page opens on its own, with **Back** to return. The **Downloaded** tab is called **On host**, because the models live on your PC. Select **Filters** to open a sheet with size, what a model can do, **Maker** and **Sort by**. Choose **Show N models** or **Done** to close it, or **Reset** to clear everything.

## See what a model can do

Under the model's name, a row of tags shows what it can do. Hover over a tag, or tab to it, for a plain-words explanation.

| Tag | What it means |
| --- | --- |
| **Vision** | Understands pictures you attach. |
| **Video** | Can watch short video clips you attach. |
| **Reasoning** | Thinks step by step before it answers, which helps with harder questions. |
| **Tools** | Can use tools, such as a calculator or search, when an app gives them to it. |
| **Long context** | Can read very long documents and keep very long chats in mind. |

The tags come from Hugging Face. If a model shows **Base** with a name, it was built from that model. Selecting it opens a page on Hugging Face, after [asking first](links-leaving-the-app.md).

## When Hugging Face doesn't answer

The facts and the model card come from Hugging Face. When they don't load, the page says why and keeps the summary from Onyx Studio's own list:

- **You're offline**, or **Hugging Face is busy right now**: Onyx Studio tries once more by itself, then shows **Try again**. If it saved the details earlier, it shows those.
- **This copy was removed or renamed on Hugging Face**: the uploader took it down or moved it.
- **This model needs a Hugging Face sign-in**: its maker only shows it to signed-in people.

Links in the model card ask before they open, and select **Open on Hugging Face** to read more there. See [links that leave the app](links-leaving-the-app.md).

## Find more models and updates

Can't find what you want? [Search Hugging Face](search-hugging-face.md). When a model you downloaded has an update, an **Update** badge appears on it; see [how updating works](search-hugging-face.md#get-updates).

## Next steps

- [Get started](../start/getting-started.md)
- [Requirements](../reference/requirements.md)
