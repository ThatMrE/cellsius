# Cellsius — going live

A static storefront with one Netlify serverless function for Stripe. Nothing
here needs a build step, apart from Netlify installing the `stripe` dependency
for the function.

## 1. Affiliate links

Open `index.html` and edit the `CONFIG` block near the top of the `<script>`:

```js
const CONFIG = {
  amazonTag: 'cellsius-20',   // ← your Amazon Associates tag
  odinRef:   '',              // ← optional ODIN referral/UTM, e.g. 'ref=cellsius'
  orderEmail:'hello@biopunklab.com',
  stripeLinks: { 'd-foundations':'', 'd-glowlab':'', 'd-crispr':'', 'd-pcrgel':'',
                 'd-complete':'', 'd-course':'', 'd-handbook':'', 'd-supporter':'' },
};
```

- **Amazon:** sign up at affiliate-program.amazon.com, put your tag in `amazonTag`.
  Every Amazon product link is built as a search URL with your tag attached.
- **The ODIN and other makers:** apply to their affiliate or referral program and
  put any tracking parameter in `odinRef`. The site adds it to ODIN links only.
  Each maker link in the `PRODUCTS` array goes to a product page. ODIN and Amino
  Labs prices were read from their catalogues in December 2026.
- **Skill tree links:** a product with a `tree` field shows a link to that node
  of the skill tree. The skill tree links back to `cellsius.org/#<product id>`,
  so keep the `d-…` product ids stable.

## 2. Product photos (replace the SVG illustrations)

Each product in the `PRODUCTS` and `DIRECT` arrays can carry an `image` field.
The card then shows that file instead of the built-in SVG:

```js
{ id:'k-crispr', /* … */ image:'assets/products/crispr-kit.jpg' },
```

- Put files in `assets/products/` (any path works) or use a full URL.
- Use photos you have the rights to (your own shots, or the vendor's with
  permission). Recommended ~800×600, under ~150 KB each.
- Leave `image` off to keep the SVG illustration.

## 3. Stripe payments — link the Biopunk Lab account

This is what turns "Our Kits" into a real store. `netlify/functions/create-checkout.js`
creates a Stripe Checkout Session on **whatever Stripe account owns the secret key
you set** — so to sell under Biopunk Lab, use a key from the **Biopunk Lab Stripe
account**. Product prices live **server-side** in that file, because the browser is
not a source you can trust; keep them in step with the `DIRECT` array in `index.html`.

### The catalog (edit prices to the real numbers before launch)

| id | Product | Price | Type |
|----|---------|------:|------|
| `d-foundations` | Foundations Lab Kit (Tier I) | $75 | ships |
| `d-glowlab` | Glow Lab — Transformation + GFP (Tier II) | $110 | ships |
| `d-crispr` | CRISPR Gene-Editing Kit (Tier III) | $125 | ships |
| `d-pcrgel` | PCR & Gel Analysis Kit (Tier III) | $140 | ships |
| `d-complete` | Complete Curriculum Lab (all tiers) | $399 | ships |
| `d-course` | Cellsius Online Course | $49 | digital |
| `d-handbook` | Protocol Handbook (PDF) | $19 | digital |
| `d-supporter` | Supporter Membership | $8/mo | subscription |

A price change must be made in **two** places with the same id: `DIRECT` (dollars,
for display) and `PRODUCTS` in the function (cents, the charged amount). Shippable
kits collect a shipping address at checkout; digital items and the membership don't.

### To go live (recommended — one key, whole catalog)

1. Log in to the **Biopunk Lab** account at dashboard.stripe.com.
2. **Developers → API keys → Create restricted key.** Give it write access to
   **Checkout Sessions** (and Prices/Products) only — never use the full secret key.
   Copy it (starts `rk_live_…`, or a test key to trial first).
3. In Netlify, on the Cellsius site: **Site settings → Environment variables → Add**
   `STRIPE_SECRET_KEY` = that key. Redeploy.
4. Done — "Buy now" opens real Stripe Checkout billed to Biopunk Lab. Card details
   never touch this site. Add the key as a **test** key first and run one purchase
   end-to-end before switching to live.

> Set the key in Netlify's dashboard, not in the repo. Never commit `sk_…`/`rk_…`
> keys — they are secrets and this repo is public.

### No-code alternative (Payment Links)

If you'd rather not deploy the function, in the Biopunk Lab dashboard create a
**Payment Link** per product and paste each `buy.stripe.com/…` URL into the matching
key in `CONFIG.stripeLinks` (`index.html`). The button uses a link whenever the
function isn't configured.

**Order of fallbacks** the "Buy now" button uses:

1. Stripe Checkout via the function (once `STRIPE_SECRET_KEY` is set).
2. A Stripe **Payment Link** from `CONFIG.stripeLinks` (no backend needed).
3. Demo mode: opens a pre-filled email order to `orderEmail`.

After a successful payment, Stripe returns the buyer to `/?paid=1` and the site
shows a thank-you toast. To fulfill orders reliably, add a Stripe webhook on
`checkout.session.completed`. See stripe.com/docs/payments/checkout/fulfill-orders.

### What's in each kit

The kit contents follow the stocking plan in `docs/stocking-plan.md` and the
modules in `docs/curriculum.md`. Confirm each bill of materials and its margin
against live vendor pricing before you publish final prices.

## 4. Deploy

Point Netlify at this repo, with `.` as the publish directory. Netlify finds
`netlify/functions` on its own and installs `stripe`. The companion
`cellsius-us` repo redirects the `cellsi.us` domain here.
