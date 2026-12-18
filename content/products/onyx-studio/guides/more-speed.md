---
title: Get more speed
description: Use several graphics cards, answer several requests at once, and let Auto-tune find the fastest settings for a model.
audience: user
category: guide
product_area: onyx-studio
status: early-access
---

:::note[Early access]
This page describes Onyx Studio 0.5. Onyx Studio is new, so some details may change.
:::

These options are for the PC that runs your models. The first two are in **Settings › General** under the **Advanced** view.

## Use two or more graphics cards

If your PC has more than one NVIDIA graphics card, **Use all graphics cards** appears and lists them. It can only be turned on when at least two are RTX 50-series cards. If some aren't, Onyx Studio says which ones it will use and which it leaves out, and why.

When it is on, choose how the cards work together. Each way was checked against your model and says whether it can start:

| Choice | What it does |
| --- | --- |
| **Share the work** | Your main card runs the model. The other cards hold and work on the parts that don't fit on it, so less waits in RAM. Usually the fastest for one person. |
| **Split the model in layers** | The model's layers are divided between the cards. Best when the model doesn't fit on one card, at a small cost in speed. |
| **A copy on each card** | Each card runs its own whole copy. One answer is no faster, but several requests are answered at the same time. Every card needs room for the whole model. |

One is marked **Recommended**. A way that can't work for your model says **Not possible** and why. This can't be used together with [keeping more than one model ready](keep-models-tidy.md#keep-more-than-one-model-ready), because those models already use a card each.

## Answer several requests at once

**Answer several requests at once** lets more than one chat, device or coding app get answers at the same time. Choose from **1 (one at a time)** to 8. One at a time is fastest for a single person.

More requests use more memory. A line under the choice says what it costs and whether your PC can still run it. If you've paired devices or connected a coding app, Onyx Studio suggests a number; select **Use the suggested** to take it.

## Auto-tune

On the **Dashboard**, **Auto-tune this PC** tries a few of Basalt's own speed settings for the model you're using and finds the fastest your PC can run. It takes a few minutes per setting, and your AI stops while it works and starts again afterwards.

1. Select **Auto-tune** and watch the progress. Select **Cancel** at any time: it says your settings are exactly as they were.
2. At the end it shows speed before and after in tokens per second (roughly, words per second), and what would change. If nothing is faster, it says so.
3. Select **Keep these settings** to save them, or **Undo (go back to how it was)** to drop them. Nothing changes until you choose Keep.
4. The AI restarts to use what you kept.

The result belongs to that model only. Later, **Undo Auto-tune** returns it to normal. Select **Show details** to see every setting that was tried.

## Next steps

- [Share your speed](share-your-speed.md)
- [Keep your models tidy](keep-models-tidy.md)
