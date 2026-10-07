# Statics at Scale

Public-pricing research and a hypothetical scenario calculator comparing Higgsfield image credits with an internal image tool routed through OpenRouter. Prices checked October 6, 2026. This is not an audit of any organization's actual usage or spend.

Open `index.html` through a static server (ES modules require HTTP). There are no dependencies, analytics, API keys, generation calls, or backend. Inputs remain in the browser tab. Use the calculator to export a local CSV or print the report.

## Verification

Run `node --test test/calculator.test.mjs`. Serve with `python3 -m http.server 8846 --bind 127.0.0.1`. Check desktop/mobile rendering and calculator changes, zero volume, full spare-credit coverage, lower acceptance, reset, and CSV download. Public projected endpoint evidence is in `pricing-evidence.json`.

## Scope

The default model mix changes output models and resolutions. Acceptance quality, throughput, actual Higgsfield credit quotes/top-up rates, and engineering effort are not measured. Subscription fees retained for video cancel from savings; only avoided top-ups count as default cash benefit. Published conflicting Seedream Pro credit examples are intentionally left unresolved.
