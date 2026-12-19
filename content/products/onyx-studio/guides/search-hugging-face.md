---
title: Search Hugging Face and keep models up to date
description: Find models that aren't in the Onyx Studio list, understand the community upload label, and update a model when a new version is out.
audience: user
category: guide
product_area: onyx-studio
status: early-access
---

:::note[Early access]
This page describes Onyx Studio 0.5. Onyx Studio is new, so some details may change.
:::

## Search Hugging Face

On the PC that runs your models, open **Models › Discover** and select **Search Hugging Face**. If you typed words in the search box, the button reads **Search Hugging Face for "your words"**. Onyx Studio looks for repositories on Hugging Face that hold Basalt model files.

Each result shows the model's name, who uploaded it, how many versions it has, the smallest size and its downloads. Select **Open** to see it on the usual [model page](choose-a-model.md), with the same fit check and version list as any other model.

If nothing matches, it says **No Basalt models found for that search**. Try other words.

## Community uploads

A result that isn't in Onyx Studio's own list is marked **Community** and carries the words **Community upload · not checked by Onyx Studio**. It means someone else shared the model. Onyx Studio can't tell you what it does or whether its maker can be trusted.

- The first time you download one, a message explains this. Select **I understand · Download** to go on, or **Not now**. You are only asked once.
- Downloads are still checked: Onyx Studio verifies each file's size and the SHA-256 checksum (a fingerprint of the file) that Hugging Face lists for it.
- If Hugging Face publishes no fingerprint for a file, Onyx Studio can't check it and **won't download it**.

Only download models from people you trust. When several people have uploaded the same files, the list groups them; see [community copies](choose-a-model.md#community-copies).

## Get new versions

Makers sometimes publish a better version of a model. Onyx Studio checks once a day, and **Check for new versions** on **Models › My models** checks right away.

1. A badge reading **Update** appears on the model, and a note says how many models have a new version.
2. Open the model and read **A new version of this model is out**.
3. Select **Update**, which shows the download size.

The new version downloads beside your current copy, which keeps working meanwhile. Onyx Studio checks the new files and starts the model once to make sure it works. Only then does it replace the old copy. If anything fails, the message says why, your old copy stays in use, and you can choose **Try the update again**.

## Next steps

- [Choose a model](choose-a-model.md)
- [Keep your models tidy](keep-models-tidy.md)
