# Statics at Scale

A Fieldnotes pricing report and browser calculator comparing Higgsfield image credits with a proposed image workflow using OpenRouter. It helps creative teams decide whether moving repeatable image work off Higgsfield is worth testing while keeping Higgsfield for video.

Run it locally with Python 3 and a JavaScript-enabled browser. No extra packages, account, or API key are needed.

## What the report found

- In the October 6, 2026 snapshot, Nano Banana Pro at 1K or 2K cost about 42% more on OpenRouter after the credit-purchase fee than Higgsfield’s published credit reference, before input charges. Cheaper Seedream routes lowered modeled costs by switching models.
- At 5,000 attempts a month, the mixed-model example estimated about $205 in savings before overhead and $80 after overhead, excluding build costs. It assumed equal acceptance rates and no spare credits or unlimited coverage.

## Run locally

Clone or download the `report/2026-10-06` branch, then run this from its root.

```sh
python3 -m http.server 8846 --bind 127.0.0.1
```

Open <http://127.0.0.1:8846/>. Serve the page over HTTP so the browser can load its JavaScript modules. You can change the assumptions, download a CSV, or print the report. Inputs stay in the browser tab and no images are generated.

Optional calculator tests with Node.js (verified on Node 22).

```sh
node --test test/calculator.test.mjs
```

## Data sources

- **Higgsfield plan and credit references, checked October 6, 2026.** [Public pricing page](https://higgsfield.ai/pricing), [published credit examples](https://higgsfield.ai/blog/unlimited-nano-banana-2-plans), and [credit-pack help](https://higgsfield.ai/creator-hub/help-center/credits/how-credit-packs-work). The $0.05 per credit was a reference, not a verified top-up price.
- **OpenRouter model pricing, captured October 6, 2026.** [Committed pricing snapshot](pricing-evidence.json) with endpoint rates by model and tier, and [OpenRouter’s fee documentation](https://openrouter.ai/docs/faq#pricing-and-fees), checked the same day.
- **Google output token counts, checked October 6, 2026.** [Gemini image generation documentation](https://ai.google.dev/gemini-api/docs/image-generation?hl=en) provided counts by resolution for the per-image estimates.

## When to use it

Use the calculator to see how model choice, rejected outputs, and spare credits change the case for a pilot. Keeping the video subscription does not save its fee, and moving images covered by existing credits can add cost. This is a historical comparison, not a live price list or an account audit. The study did not measure output quality, throughput, or build effort.
