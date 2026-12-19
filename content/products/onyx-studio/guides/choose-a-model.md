---
title: Choose a model
description: "Read a model's page: what it can do, which version fits your PC (green, amber or red dots), and the facts and model card from Hugging Face, shown by default."
audience: user
category: guide
product_area: onyx-studio
status: early-access
---

:::note[Early access]
This page describes Onyx Studio 0.9. Onyx Studio is new, so some details may change.
:::

Select a model on the **Models** screen to open its page. Everything you need to choose is on it, and nothing is downloaded until you select **Download**.

## Find your way around the list

The list on the left shows one model per row: a coloured tile, its name, what it's for in one line, small icons for what it can do (**Vision**, **Tools**, **Reasoning**) and how long ago it was updated. A row can also say **On this PC**, **Downloading 45%** or **Running**. Select a row to open the model's page on the right.

**RAM help** works only for some models. Models like Qwen4 are split into many small specialist parts and use only a few of them for each word, so the engine can keep the busiest parts on your graphics card and the rest in your computer's RAM. Others, such as Gemma 4 12B, use all of themselves for every word, so they have to fit on the graphics card. Their page says so. Other programs also hold some of the card's memory (the desktop, browsers, Discord and screen overlays can together hold 3 GB or more), and when a model doesn't fit, Onyx Studio says how much they're holding.

- **Search.** Type in **Search models and Hugging Face**.
- **Discover or On this PC.** Switch between every model and just the ones you've downloaded.
- **Filter.** Select **Filters** to narrow the list by **Size** (**Fits this PC**, **≤ 8 GB**, **≤ 16 GB**, **≤ 32 GB**), **Fit**, **Maker**, **Source** and what a model can do. The button shows how many filters are on, and each one also appears as a tag you can remove with its **×**.
- **Sort.** Select the sort button for **Best for this PC**, **Most downloaded**, **Recently updated**, **Size** or **Name**.

## The model's page

The page shows what the model offers and nothing more: its name and maker, downloads, likes and when it was updated, then:

- **Version.** The recommended file is already chosen; open the list to pick another. One line says how it runs on this PC (for example **Uses your graphics card and RAM**), with **Show details** for the reason. Then **Download**, or **Start a chat** for a model you already have. **⋯** holds **Open folder** and **Delete**.
- **Details.** What it's for, its size in parameters, licence, longest chat and what it can do, plus a link to its community versions if there are any.
- **Model card.** The author's own description from Hugging Face, as written.

## Community copies

Several people sometimes upload the same files. The list shows one row for them and says how many uploads hold the same files; the one with the most downloads is the one shown. To hide them, turn on **Hide community copies** under **Filters**. Copies you've already downloaded stay visible.

## Community versions

People also change models and share the result: a version with its refusals removed, say, or one packed smaller. Those are different files, so they aren't copies, but they're still the same model underneath. The list shows each model once and folds its versions under it, marked **+ N versions**. Select that to see them in the list, or use the link on the model's page. Each version opens its own page, with its own fit for this PC. Onyx Studio works out which model a version comes from using what its uploader told Hugging Face, or the model's name when they didn't say. Versions you've downloaded stay rows of their own.

## On a phone

On a phone the list fills the screen and a model's page opens on its own, with **Back** to return. Select **Filters** to open a sheet with **Size**, **Source**, what a model can do, **Maker** and **Sort by** (**Best for this PC**, **Most downloaded**, **Recently updated**, **Size** or **Name**). The button shows how many filters are on. Choose **Show N models** or **Done** to close it, or **Reset** to clear everything.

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

## Pick a version that fits

Most models come in several versions. Each version is a different size: bigger versions are usually smarter but need more memory. Under **Download**, the version list shows one row per version with its size and a coloured dot. The dot is always paired with words, so you never rely on colour alone.

| Dot | What it means |
| --- | --- |
| Green | Fits on your graphics card. |
| Amber | Runs with RAM help (slower). |
| Red | Too big for this PC. |

The version marked **Recommended** is the one Onyx Studio suggests for your PC. Select a row to choose it; the **Download** button shows that version's size. While Onyx Studio is still checking your PC, the dots pulse grey.

## Read the summary and the model card

A model's page opens with a short summary: its name, tags, a compact row of facts from its public Hugging Face page (**Downloads**, **Likes**, **Updated**, **Licence**, **Size** and **Base model**) and a sentence on what it is for. The **Download** card follows, then the maker's own **Model card**, which is shown in full by default so you can read it without opening anything. **Technical details** stay closed until you open them.

Links in the model card ask before they open, and select **Open on Hugging Face** to read more there. See [links that leave the app](links-leaving-the-app.md).

If you're offline, Onyx Studio says Hugging Face isn't available and falls back to the description from the model list. If it shows details saved earlier, it says so.

## Models that are too big

A version far larger than your graphics card and RAM together is marked **Too big for this PC** straight away, without Onyx Studio asking the engine to check it. When several community uploads share a title, the list groups them as [community copies](#community-copies) and says who uploaded each one, so you can tell them apart.

## Find more models and new versions

Can't find what you want? [Search Hugging Face](search-hugging-face.md) from **Models › Discover**. When a model you downloaded has a new version, an **Update** badge appears on it; see [how updating works](search-hugging-face.md#get-new-versions).

## Next steps

- [Get started](../start/getting-started.md)
- [Requirements](../reference/requirements.md)
