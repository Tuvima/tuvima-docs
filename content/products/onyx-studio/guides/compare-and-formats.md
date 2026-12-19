---
title: Answer formats and Compare
description: Ask for an exact answer shape such as JSON, and send one message to two models to compare speed, cost and answers side by side.
audience: user
category: guide
product_area: onyx-studio
status: early-access
---

:::note[Early access]
This feature is new in Onyx Studio 0.4 (comparing on one PC arrived in 0.5). Expect rough edges, and please report anything that goes wrong on the project's issues page.
:::

## Exact answer format

Some programs need an answer in an exact shape. In **Settings › General**, switch to the **Advanced** view and find **Answer format**:

- **Text**: normal chat. This is the default.
- **JSON**: the answer is JSON (a strict, machine-readable layout).
- **JSON matching a schema**: paste a JSON Schema (a description of the exact fields you want). It is checked when you save.

Choose **Save answer format**. It applies to every chat on the PC that runs the AI.

- Your local AI and most cloud models can do this. Claude models can't for now. The chat says so, and you can switch back to Text.
- It is off on any turn where the AI is allowed to use [tools](tools.md), and the chat says so in its reply.
- A device that uses another PC can't change it; set it on the PC that runs the AI.

## Compare with another model

Want to see how two models answer the same question?

1. In a chat, open **⋯** at the top right, choose **Compare with another model…** and pick the second model.
2. A bar reminds you that your next message goes to both. Choose to cancel it if you change your mind.
3. Send your message. Both answers appear side by side, stacked on narrow screens.

Each answer shows its model, a label (**Free · runs on this PC** or **Paid · leaves this PC**) and its speed: tokens per second, time to first words and the answer length. Cloud answers are charged by your provider. Choose **Keep this one** to make that answer the chat's answer; the other stays as another version.

You can compare two models on the same PC when both are ready at once on separate graphics cards: turn on [Keep more than one model ready](keep-models-tidy.md#keep-more-than-one-model-ready) first. Otherwise, the chat explains this, and you can compare a local model with a cloud model or a model on another PC. Tools aren't used while comparing.

## Next steps

- [Chats](chats.md)
- [Choose a model](choose-a-model.md)
