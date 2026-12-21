# Cellsius

Educational biotech shop, skill tree, and open protocols.

Live site: [https://cellsius.org](https://cellsius.org)

## Stack

The site is static HTML and CSS. Netlify publishes the repository root (`publish = "."` in `netlify.toml`). There is no compile step.

Card checkout is one Netlify Function, `netlify/functions/create-checkout.js`. It uses the `stripe` package. Product prices live in that file. The browser cannot set the amount.

## Setup

```bash
npm install
```

`npm install` fetches `stripe` for the function. To serve pages and the function together, use the Netlify CLI:

```bash
npx netlify dev
```

Connect the repo in Netlify to deploy. The publish directory stays `.`.

Affiliate tags, product photos, and the Stripe go-live steps are in `SETUP.md`.

## Environment variables

Set secrets in the Netlify site settings. Do not commit them.

| Name | Required | Purpose |
| --- | --- | --- |
| `STRIPE_SECRET_KEY` | For card checkout | Stripe secret key (`sk_live_…` or `sk_test_…`). When this is unset, the function returns 501 and the shop falls back to a Payment Link or an email order. |

Netlify sets `URL`, `DEPLOY_PRIME_URL`, and `DEPLOY_URL` on each deploy. The checkout function allows return URLs only for those origins, `https://cellsius.org`, `https://www.cellsius.org`, and local dev hosts.

## Checks

```bash
python3 .github/checks/check_links.py
python3 .github/checks/ste_check.py --fail-over 0.8
```
