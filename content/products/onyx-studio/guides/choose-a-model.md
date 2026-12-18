---
title: Choose a model
description: "Read a model's page: what it can do, which version fits your PC (green, amber or red dots), and the facts and model card from Hugging Face."
audience: user
category: guide
product_area: onyx-studio
status: early-access
---

:::note[Early access]
This page describes Onyx Studio 0.3. Onyx Studio is new, so some details may change.
:::

Select a model on the **Models** screen to open its page. Everything you need to choose is on it, and nothing is downloaded until you select **Download**.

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

## Check the facts on Hugging Face

The **On Hugging Face** section shows facts about the model from its public page: **Downloads**, **Likes**, **Last updated**, **Licence**, **Size** (number of parameters) and **Base model**. Select **Open on Hugging Face** to read more there.

Select **Model card** to read the maker's own description inside Onyx Studio. Links in the card also ask before they open.

If you're offline, Onyx Studio says Hugging Face isn't available and falls back to the description from the model list. If it shows details saved earlier, it says so.

## Find more models and new versions

Can't find what you want? [Search Hugging Face](search-hugging-face.md) from **Models › Discover**. When a model you downloaded has a new version, an **Update** badge appears on it; see [how updating works](search-hugging-face.md#get-new-versions).

## Next steps

- [Get started](../start/getting-started.md)
- [Requirements](../reference/requirements.md)
