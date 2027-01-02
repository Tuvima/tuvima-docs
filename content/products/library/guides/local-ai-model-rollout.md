---
title: "Roll out a local AI model"
description: "Choose a supported local text profile, check its readiness, and enable optional audio only when needed."
audience: "administrator"
category: "guide"
product_area: "ai"
status: current
---

# Roll out a local AI model

Choose a supported model profile in Tuvima Library and check it before enabling dependent features. Setup takes a few minutes; downloads and hardware checks may take longer.

The launch catalogue contains Qwen3 text models and optional Parakeet v3 and Silero VAD models. These artifacts are defined by the application. Server configuration selects a profile; it cannot add arbitrary models.

## Connect a model server

### Using a cloud API key

1. Under **Connections**, choose **Add cloud service**, select OpenAI, Claude or Gemini and enter your API key. Checking access contacts the provider without generating content. Review its data policy and billing terms first. The server keeps the protected key. Only use a server you trust.
2. Set a monthly allowance in USD during setup. It starts at zero. New accounts use the monthly allowance without a separate daily cap. Upgrading preserves any previous daily limit, including zero. You can adjust it in **Advanced limits** along with per-request spending, hourly requests, daily tokens and backfills.
3. Review and approve the fictional sample. It can incur a charge. The amount shown is an estimated hold for that request. The sample never turns on a feature.
4. Choose a default in **Server → AI** or override it in a plugin. You can keep your local default and use a cloud service for one task. Changing the default pauses inherited tasks that need permission to send data to the new destination. Approve the data and payment inside each affected plugin, including mood tags. Failed requests never switch providers automatically.

For personal taste summaries, open **Linked accounts**, add your own key and select a verified service. Choose **Use Library settings** to return to the shared setting. You approve generation separately. Personal keys cannot pay for other profiles or server jobs.

### Check or pause spending

Open **Server → AI** to manage the same shared allowance you set during setup. Your personal allowance stays in **Linked accounts**. **Pause cloud processing** stops new requests for that payer while keeping the saved limits. A request already underway may still cost money. Use **Resume cloud processing** to allow approved tasks again.

**Spent** shows estimated charges and confirmed adjustments this month. **Pending** covers outstanding requests, including uncertain charges from earlier periods. **Available** is the monthly balance after both. Daily, hourly, token and per-request limits may restrict individual requests further. Days and months reset at midnight UTC.

If a response was lost, check your provider's records before entering the confirmed amount under **Recent cloud activity**. Resolving a hold never retries a request. If reported usage exceeds the estimate, Library pauses new work and uses larger holds after you resume. Check the provider's billing dashboard for actual charges, including usage outside Library. Disconnecting removes the saved key. Revoke it separately with your provider.

### Companion answers

The first release answers questions from local Library credits. No model receives the question. You can leave **My profile → Preferences → Companion** off. A saved connection is a preference for future assisted answers. It cannot start inference or authorize a purchase.

**Confirm before sending cloud questions** starts on and can be changed for a cloud selection. Choosing another connection restores confirmation. When assisted answers become available, they will need separate approval before first use. Without a second prompt, explicitly asking for assistance would send that question immediately.

Plugin processing does not require household members to set up AI. Administrators with a shared cloud service can open **Server → AI → Manage shared spending for Companion** and allow a particular eligible profile. This permission starts off and applies only to Companion questions. Revoking it does not disable plugin jobs or a personal key. It never gives someone the shared key or access to shared usage records.

### Using a local server

On builds with **Settings → Server → AI**, supported plugins can use an existing LM Studio server or a single-model llama.cpp server. This is optional. Leave the default at **None** to keep inherited tasks inactive.

1. Load a model that supports structured output. Use a direct inference service with agent tools, automatic model loading and paid forwarding disabled.
2. Open **Settings → Server → Connections → AI services**. Select **Add AI service** and give the server a name. Use the address reachable from the Engine. Loopback refers to the Engine's own computer or container. Keyless HTTP is limited to loopback. A private network service requires HTTPS and an access token.
3. Select **Check access**, choose a loaded model and review the fictional sample before testing and saving. Saving leaves your default unchanged.
4. Open **AI → Default and usage**. Choose the service and review which tasks follow the default. The server can retain what it receives.
5. In **Plugins → Description insights → Customize**, choose the Library default or a specific service for Mood tags. Review the summary, category and mood vocabulary disclosure. Existing titles require a separate selection. Save and enable the plugin.

### Choose a connection for each task

Open a plugin and expand the task you want to change. Choose **Library default** to follow the server selection, a specific connection to keep that choice, **Built into Library** for local processing where supported, or **Off**. Review the information the service will receive before saving. Changing the default can require fresh approval. Turning a plugin off preserves the choices.

- **Description insights** can analyze an eligible Wikipedia description for themes, mood, warnings and a short summary. Contributor suggestions require a separate choice and never establish verified credits.
- **Series order** may share work and series titles. Review any proposed position before relying on it.
- **Taste summary** lets each eligible person preview broad preferences on their own Taste page. **Send and generate** requests wording from the service. Opening the page does not send activity or generate an external summary.
- **Smart filing** needs a selected catalogued library for each external task. Cleaned filename text can still contain personal information. Leave title identification off for sensitive names. The media type helper uses technical facts without directory names. An unavailable server leaves normal file processing in place.

The scheduled task handles eligible Wikipedia descriptions in small batches. Private libraries, Vault items and locked edits are excluded. Check **Default and usage** for results. If the model goes offline, load it again and check the service. Library never substitutes a different server. Verify again after a restore or when the 30-day verification expires.

## Choose a text profile

1. Open **Settings → Server → AI → Models and hardware** for the built-in profile and benchmark. Older builds list these controls under **Local AI**.
2. Choose **Use Essential**, **Use Standard**, or **Use Advanced**.
3. Check the effective profile shown for this machine.
4. Download the selected text model if needed, from the **Local AI models** card on the same page, where every model file shows whether it is ready, downloading or missing.

| Profile | Shared text model | Download size |
| --- | --- | --- |
| Essential | Qwen3 0.6B Q8 | 639 MB |
| Standard, the configured default | Qwen3 1.7B Q5 | 1,260 MB |
| Advanced | Qwen3 4B Q4 | 2,500 MB |

All text roles share the chosen model artifact. They do not download four separate text models. A machine with less than 8 GB available memory uses Essential. Advanced requires a successful qualifying benchmark; otherwise the effective profile falls back to Standard.

Use the [shared AI storage guide](shared-ai-storage.md) for weights and native runtimes. `TUVIMA_MODELS_DIR` selects model storage; `TUVIMA_AI_RUNTIME_DIR` selects native runtime storage. Container deployments use their bundled runtime.

## Check readiness before enabling features

1. Check the model card's file, checksum, and any blocking reasons.
2. Confirm the model is downloaded and the native runtime is available.
3. Use the offered load and benchmark controls when needed.
4. Check feature readiness before enabling a dependent feature.

Switching an AI plugin on does not override missing dependencies. A downloaded file alone does not prove that a feature is ready.

## Enable audio only when needed

The **Local audiobook and subtitle tools** pack downloads about 469 MB. Allow 1.2 GB for the archive and extracted files. It starts disabled. Enable audiobook matching separately under **Reading & listening sync**.

## Expand gradually

1. Enable one dependent feature.
2. Observe latency, memory use, errors, and output quality.
3. Expand only after those results are acceptable.
4. Disable the feature or return to the prior supported profile if quality or stability regresses.

Keep secrets and unnecessary personal media out of test samples. Model files and local evaluation reports remain on your server unless you export them.

<details>
<summary>Technical details: configuration and catalogue changes</summary>

`config/ai.json` selects `resource_profile` (`essential`, `standard`, or `advanced`) and `audio_pack_enabled`. The resource profile creates the text-role definitions from one artifact; hardware readiness determines the effective profile.

`AiResourceProfileCatalog` and `AiModelCatalogDefaults` own the supported artifacts, hashes, sizes, runtime requirements, and validation gates. Extending that catalogue requires a reviewed application change, not an administrator adding entries to JSON. Keep a new artifact disabled until its runtime and quality checks pass. Evaluation tools require explicit opt-in before live hardware benchmarking or model execution.

</details>

## Next steps

- [Manage shared AI storage](shared-ai-storage.md).
- [Understand AI behavior](../explanation/how-ai-works.md).
- [Troubleshoot unavailable AI](troubleshooting.md).
