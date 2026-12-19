---
title: Keep your models tidy
description: Free up disk space safely, and keep more than one model ready so you can switch between them without waiting.
audience: user
category: guide
product_area: onyx-studio
status: early-access
---

:::note[Early access]
This page describes Onyx Studio 0.5. Onyx Studio is new, so some details may change.
:::

## Free up space

Open **Settings › Engine and folders** on the PC that runs your models and find **Free up space**. It lists things Onyx Studio downloaded that you aren't using:

- Models you haven't used for 30 days
- Old Basalt versions, beyond the one kept for **Go back**
- Unfinished downloads
- Saved model cards

Each row shows its size and, for models, when you last used it. Select **Remove**, and a message says exactly what will be deleted. Choose **Remove** again to confirm, or **Keep it**. Afterwards it says how much space you freed.

Never listed, so never removed: models you added yourself, the model in use, and the Basalt you can go back to. Nothing is removed until you confirm.

## Keep more than one model ready

Normally the AI holds one model in memory. If you switch, the new one has to load first. To avoid the wait, go to **Settings › General**, switch to the **Advanced** view and find **Keep more than one model ready**.

1. Download at least two models. With fewer, it says to download a second one first.
2. Tick the models to keep ready. The first one you tick is the one the AI starts with.
3. Turn on **Keep more than one model ready**.
4. Select **Restart the AI now**, or wait until it next starts.

Onyx Studio checks your memory and says either **They fit together** or **They don't all fit together**. Models that fit stay loaded, each on its own graphics card. A model that doesn't fit **sleeps** on the drive: it loads when you pick it, which takes a little longer, and another model then goes to sleep. Switching between loaded models in the model picker is instant.

Keeping models ready is off by default. You can also [compare two models on this PC](compare-and-formats.md#compare-with-another-model) when both are loaded on separate cards.

## Next steps

- [Get more speed](more-speed.md)
- [Search Hugging Face and keep models up to date](search-hugging-face.md)
