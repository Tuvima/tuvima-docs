---
title: Choose a model
description: "Read a model's page: what it can do, which version fits your PC (green, amber or red dots), and the facts and model card from Hugging Face, shown by default."
audience: user
category: guide
product_area: onyx-studio
status: early-access
---

:::note[Early access]
This page describes Onyx Studio 0.8. Onyx Studio is new, so some details may change.
:::

Select a model on the **Models** screen to open its page. Everything you need to choose is on it, and nothing is downloaded until you select **Download**.

## Find your way around the list

The list shows one model per row, with **Name**, **Size**, **Fits**, **Tags**, **Downloads** and **Updated**. A row reads **Full speed**, **RAM help** or **Won't run** for this PC, with a coloured dot, and may add **Best fit**, **Update** or **Community**.

**RAM help** works only for some models. Models like Qwen4 are split into many small specialist parts and use only a few of them for each word, so the engine can keep the busiest parts on your graphics card and the rest in your computer's RAM. Others, such as Gemma 4 12B, use all of themselves for every word, so they have to fit on the graphics card. Their page says so. Other programs also hold some of the card's memory (the desktop, browsers, Discord and screen overlays can together hold 3 GB or more), and when a model doesn't fit, Onyx Studio says how much they're holding.

- **Sort.** Select a column heading to sort by it; select it again to reverse the order.
- **Search.** Type in **Search name or maker**.
- **Filter.** Narrow the list by **Size** (**Fits this PC**, **≤ 8 GB**, **≤ 16 GB**, **≤ 32 GB**), **Fit** (**Full speed only** or **Runs on this PC**), **Maker**, **Source** (**Onyx picks**, **Community** or **On this PC**) and what a model can do (**Vision**, **Video**, **Reasoning**, **Tools**, **Long context**).
- **Remove a filter.** Each filter you turn on appears as a tag above the list. Select the **×** on a tag to remove just that filter, or choose **Clear filters**. The count shows how many models match, for example "12 of 40 models".
- **Resize.** Drag the edge of a column heading to make it wider or narrower, or focus it and use the left and right arrow keys. Drag the divider between the list and the model's page to give either more room. **Double-click** an edge or the divider to put it back. Onyx Studio remembers your filters, column widths and split.

## Community copies

Several people sometimes upload the same files. The list shows one row for them, marked **N uploads**. Select it to see who uploaded each copy; the first is the one shown, and the others say **Same files**. If you'd rather not see them, tick **Hide community copies**. The tick box appears only when there are copies to hide. Copies you've already downloaded stay visible.

## Community versions

People also change models and share the result: a version with its refusals removed, say, or one packed smaller. Those are different files, so they aren't copies, but they're still the same model underneath. The list shows each model once and folds its versions under it, marked **N community versions**. Select that to see them in the list, or open the model to find them under **Community versions** on its page. Each version opens its own page, with its own fit for this PC. Onyx Studio works out which model a version comes from using what its uploader told Hugging Face, or the model's name when they didn't say. Versions you've downloaded stay rows of their own.

## On a phone

On a phone the list is a single column of cards. Select **Filters** to open a sheet with **Size**, **Source**, what a model can do, **Maker** and **Sort by** (**Best for this PC**, **Most downloaded**, **Recently updated**, **Size** or **Name**). The button shows how many filters are on. Choose **Show N models** or **Done** to close it, or **Reset** to clear everything.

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
