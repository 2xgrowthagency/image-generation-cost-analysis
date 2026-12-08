# Statics at Scale

Pricing report and browser calculator comparing Higgsfield image credits with an OpenRouter image workflow (prices checked October 6, 2026).

For creative teams weighing whether to move repeatable image volume off Higgsfield while keeping it for video. Needs Python 3 and a JavaScript-enabled browser (Node.js optional for tests); no packages, accounts, or API keys.

## Findings

- Nano Banana Pro (1K/2K) cost ≈42% more on OpenRouter after the 5.5% credit-purchase fee than Higgsfield's 2-credit ($0.10) reference (for metered attempts when the 5.5% fee is at least OpenRouter's $0.80 minimum, before input charges); modeled savings come from routing routine work to cheaper Seedream models.
- At 5,000 attempts/month on the default balanced mix, the example estimates ≈$205/mo gross savings (≈41%) and ≈$80/mo net after $125/mo operating overhead, excluding build cost — assuming equal acceptance rates and no spare credits or unlimited coverage.

## Run locally

From the repo root (`report/2026-10-06`), serve over HTTP (required for ES modules):

```sh
python3 -m http.server 8846 --bind 127.0.0.1
```

Open <http://127.0.0.1:8846/>. Edit assumptions, export CSV, or print; inputs stay in the browser tab and no images are generated.

Optional calculator tests (verified on Node 22):

```sh
node --test test/calculator.test.mjs
```

## Good at / not good at

- **Good at:** Testing how model mix, rejection rates, spare credits, and operating overhead change monthly savings and build payback before a pilot.
- **Not good at:** Live pricing, account audits, or measuring quality, throughput, or build effort. Keeping the Higgsfield plan for video does not save its fee, and moving images covered by existing credits can add cost.

## Data sources

All sources checked October 6, 2026 (full citations in `index.html`):

- **Higgsfield:** [Pricing page](https://higgsfield.ai/pricing), [credit examples](https://higgsfield.ai/blog/unlimited-nano-banana-2-plans), and [credit-pack help](https://higgsfield.ai/creator-hub/help-center/credits/how-credit-packs-work). The $0.05/credit rate is a reference, not a verified top-up price.
- **OpenRouter:** [Pricing snapshot](pricing-evidence.json) (captured October 6, 2026; 14 model records) and [fee docs](https://openrouter.ai/docs/faq#pricing-and-fees).
- **Google:** [Gemini image generation docs](https://ai.google.dev/gemini-api/docs/image-generation?hl=en) (output token counts by resolution).
