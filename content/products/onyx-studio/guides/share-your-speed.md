---
title: Share your speed
description: Measure how fast your PC runs your model and add the result to Basalt's public community list. Nothing is sent until you press GitHub's own buttons.
audience: user
category: guide
product_area: onyx-studio
status: early-access
---

:::note[Early access]
This page describes Onyx Studio 0.3. Onyx Studio is new, so some details may change.
:::

Share your speed adds your PC's result to Basalt's public community list, so people with the same graphics card know what to expect. You need a free GitHub account.

It's on the **Dashboard**, on the PC that runs your models. It isn't shown on phones, or on a second PC that uses a host over the network.

## Share a result

1. On the **Dashboard**, find **Share your speed with the Basalt community** and select **Share my speed**.
2. **Measure.** Type the name to show next to your result: one name, no spaces, up to 40 characters. Select **Start measuring**. Onyx Studio stops your AI for a few minutes, runs Basalt's own community speed test (`basalt-bench --community`) on your current model, and starts your AI again. Avoid heavy work on the PC meanwhile. You can select **Stop measuring** at any time.
3. **Review.** You see three speeds: **Writing**, **Reading 16K** and **Reading 64K**, in tokens per second. You can add a note for others (optional, up to 200 characters). Under **This becomes public** you see what will be shared. Select **Show the exact entry** to read the file itself, then **Looks good**.
4. **Share.** Select **Copy and open GitHub**. Onyx Studio copies the entry, [asks before opening](links-leaving-the-app.md) GitHub, and opens GitHub's new-file page with the file name and contents filled in.
5. On GitHub, sign in, press **Commit changes…**, then **Propose changes**. Basalt's maintainers check it and add it to the list. If the page opens empty, paste the copied entry into it.

If Basalt doesn't take the result, Onyx Studio shows **Basalt didn't take a result** with Basalt's own reason.

## What becomes public

- The name you typed (it isn't verified)
- The model and version
- Your graphics card (name, memory and power limit)
- Your processor and memory
- Your system and Basalt version
- The speeds measured and today's date
- Your note, if you wrote one

Nothing else about you or your PC is included.

**Nothing is sent from your PC.** The result only goes public when you press GitHub's own buttons.
