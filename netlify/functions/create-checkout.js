// Cellsius — Stripe Checkout Session creator (Netlify Function).
//
// Goes live automatically once STRIPE_SECRET_KEY is set in the Netlify
// site's environment variables. Until then it returns 501 and the
// storefront falls back to a Payment Link or an email order.
//
// Prices live HERE on the server — never trust an amount sent by the
// browser. Keep these in sync with the DIRECT array in index.html.
//
// success_url and cancel_url use an allowlist: the public site, www,
// the deploy URLs Netlify injects, and localhost. A caller-supplied
// Origin cannot send a buyer to some other host after payment.

const PRODUCTS = {
  // ── Lab kits (physical, shipped from Biopunk Lab) ──
  'd-foundations': {
    name: 'Foundations Lab Kit',
    description: 'Tier I — plates, loops, LB broth, gloves + sterile-technique & culturing protocols.',
    amount: 7500, // cents (USD)
    mode: 'payment',
    shippable: true,
  },
  'd-glowlab': {
    name: 'Glow Lab — Transformation + GFP Kit',
    description: 'Tier II — competent E. coli, fluorescent plasmid, selective plates, inducer & blue-light viewer.',
    amount: 11000,
    mode: 'payment',
    shippable: true,
  },
  'd-crispr': {
    name: 'CRISPR Gene-Editing Kit',
    description: 'Tier III — a real Cas9 edit to a bacterial gene, with antibiotic selection.',
    amount: 12500,
    mode: 'payment',
    shippable: true,
  },
  'd-pcrgel': {
    name: 'PCR & Gel Analysis Kit',
    description: 'Tier III — gel rig + power supply, agarose, safe stain, ladder & loading dye.',
    amount: 14000,
    mode: 'payment',
    shippable: true,
  },
  'd-complete': {
    name: 'Complete Curriculum Lab',
    description: 'All three tiers — Foundations, Glow Lab, CRISPR & PCR/gel kits plus the printed handbook.',
    amount: 39900,
    mode: 'payment',
    shippable: true,
  },
  // ── Learn (digital / access, no shipping) ──
  'd-course': {
    name: 'Cellsius Online Course',
    description: 'Lifetime access to the full video & written course across the whole skill tree.',
    amount: 4900,
    mode: 'payment',
    shippable: false,
  },
  'd-handbook': {
    name: 'Cellsius Protocol Handbook (PDF)',
    description: '90-page illustrated field guide — instant digital download.',
    amount: 1900,
    mode: 'payment',
    shippable: false,
  },
  'd-supporter': {
    name: 'Supporter Membership',
    description: 'Monthly support — keeps our protocols free and open.',
    amount: 800,
    mode: 'subscription',
    interval: 'month',
    shippable: false,
  },
};

const SHIP_COUNTRIES = ['US', 'CA', 'GB', 'AU', 'DE', 'FR', 'NL', 'IE', 'NZ'];
const FALLBACK_ORIGIN = 'https://cellsius.org';

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return json(405, { error: 'Method not allowed' });
  }

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    // Not configured yet — signal the client to use its fallback.
    return json(501, { error: 'Stripe is not configured on this site yet.' });
  }

  if (event.body && event.body.length > 2048) {
    return json(400, { error: 'Invalid request body' });
  }

  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch (e) {
    return json(400, { error: 'Invalid request body' });
  }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return json(400, { error: 'Invalid request body' });
  }

  const id = payload.id;
  const item = typeof id === 'string' ? PRODUCTS[id] : undefined;
  if (!item) return json(404, { error: 'Unknown product' });

  // Load Stripe only after the key and the product check, so an
  // unconfigured site still returns 501 without the dependency.
  const stripe = require('stripe')(key);
  const origin = checkoutOrigin(event);

  const line_item = {
    quantity: 1,
    price_data: {
      currency: 'usd',
      unit_amount: item.amount,
      product_data: { name: item.name, description: item.description },
      ...(item.mode === 'subscription' ? { recurring: { interval: item.interval } } : {}),
    },
  };

  try {
    const session = await stripe.checkout.sessions.create({
      mode: item.mode,
      line_items: [line_item],
      success_url: `${origin}/?paid=1`,
      cancel_url: `${origin}/#store`,
      automatic_tax: { enabled: false },
      ...(item.shippable
        ? { shipping_address_collection: { allowed_countries: SHIP_COUNTRIES } }
        : {}),
    });
    if (!session || !session.url) {
      return json(500, { error: 'Could not start checkout.' });
    }
    return json(200, { url: session.url });
  } catch (err) {
    // Log the Stripe error type server-side. Do not return err.message:
    // Stripe error text can describe key or account configuration.
    console.error('Stripe checkout failed', err && err.type ? err.type : 'error');
    return json(500, { error: 'Could not start checkout.' });
  }
};

function header(event, name) {
  const headers = event.headers || {};
  const want = name.toLowerCase();
  for (const key of Object.keys(headers)) {
    if (key.toLowerCase() === want && headers[key]) return String(headers[key]);
  }
  return '';
}

function allowedOrigins() {
  const origins = new Set([FALLBACK_ORIGIN, 'https://www.cellsius.org']);
  for (const value of [process.env.URL, process.env.DEPLOY_PRIME_URL, process.env.DEPLOY_URL]) {
    if (!value) continue;
    try {
      const url = new URL(value);
      if (url.protocol === 'https:' || url.protocol === 'http:') origins.add(url.origin);
    } catch (e) {
      /* ignore a malformed deploy URL */
    }
  }
  return origins;
}

function checkoutOrigin(event) {
  const allowed = allowedOrigins();
  const originHeader = header(event, 'origin').split(',')[0].trim();
  if (originHeader) {
    try {
      const url = new URL(originHeader);
      if (isLocalDev(url)) return url.origin;
      if (allowed.has(url.origin)) return url.origin;
    } catch (e) {
      /* fall through to the host header or the public site */
    }
  }
  const host = header(event, 'host').split(',')[0].trim();
  if (host && isLocalDevHost(host)) return `http://${host}`;
  const hostOrigin = host ? `https://${host}` : '';
  if (hostOrigin && allowed.has(hostOrigin)) return hostOrigin;
  return FALLBACK_ORIGIN;
}

function isLocalDev(url) {
  return (url.protocol === 'http:' || url.protocol === 'https:') && isLocalDevHost(url.host);
}

function isLocalDevHost(host) {
  return /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(host);
}

function json(statusCode, body) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
    body: JSON.stringify(body),
  };
}
