# AI Commerce Widget — Design Spec

An embeddable conversational widget for e-commerce storefronts. The shopper opens it from a bar/launcher and, in one chat surface, can **discover products, ask product questions, read reviews, add to cart, get upsold, track orders, and request refunds/support**. It detects the host page's theme and re-skins itself; it ships in a glass and a solid material.

This document is the source of truth for behavior. The live demo (`index.html`) implements the shell + three scenario tabs (Shop, Support, Solid) on canned data; the production build wires the same surfaces to a real backend via the `dataAdapter` seam (§C).

---

## A. Scenarios (conversation flows)

Each scenario = trigger phrases → assistant response → rich UI rendered → follow-up actions.

| # | Scenario | Example triggers | Response / rich UI | Follow-ups |
|---|----------|------------------|--------------------|------------|
| A1 | **Greeting / idle** | (open) | Greeting line + suggested-prompt chips. | Tap a chip. |
| A2 | **Product discovery** | "running shoes", "slides under ₹3000", "show me jackets" | Filtered **product-card carousel** (image, brand, name, ★rating, price, Add). Result count line. | Add to cart; open detail; refine. |
| A3 | **Product Q&A / detail** | "is the Air Max waterproof?", "what sizes?", "what's it made of?" | **Pinned product card** + a spec answer (waterproof / fit / material / sole). | Add to cart; reviews. |
| A4 | **Reviews** | "reviews for Samba", "what do people say about X" | **Rating summary** (avg ★, count, 5→1 distribution bars) + **review list** (name, ★, text). | Add to cart. |
| A5 | **Add to cart** | "add Dunk Low to cart", Add button | **Cart card**: ✓ confirmation, line items, running total, *Go to checkout* CTA. | Checkout; continue shopping; upsell (auto). |
| A6 | **Upsell / cross-sell** | (auto after A5) | **"Frequently bought together"** carousel of complementary items. | Add another; checkout. |
| A7 | **Order tracking** | "track my order", "where's my order", "order status" | **Status timeline** (Ordered → Packed → Shipped → Out for delivery → Delivered) with dates; current step highlighted. | Return/refund; contact support. |
| A8 | **Returns / refunds** | "return an item", "I want a refund" | **Refund form**: order + item summary → reason chips → on select, **refund-approved card** (amount, ETA, prepaid label emailed). | Track refund; support. |
| A9 | **Support handoff** | "talk to a human", "agent", "support" | **Ticket card**: ticket #, queue ETA, agent intro avatar. | Continue in chat. |
| A10 | **Compare** *(roadmap)* | "Samba vs Gazelle" | Side-by-side comparison card (price, rating, key specs). | Add either. |

Intent routing (demo): keyword match in `route()` — explicit "add … to cart" → A5; "review/rating" → A4; "track/order status" → A7; "refund/return" → A8; "human/agent/support" → A9; product name + "?" / spec word → A3; otherwise → A2 discovery with category + price filters. No match → graceful "couldn't find that, try …".

---

## B. States (UI states)

| State | Description | When |
|-------|-------------|------|
| **Launcher — pill** | Small bar with search icon + hint + ⌘K (Middle). | Resting, centered placement. |
| **Launcher — circle** | 56×56 circle, search icon only (Right). | Resting, anchored placement. |
| **Active / focused** | Bar widens, input focused, suggestion chips shown. | After click / ⌘K. |
| **Suggestion chips** | Scenario-specific prompt pills above the input. | Active, pre-conversation. |
| **Thinking** | Three-dot loader bubble. | Between send and response (~0.85s). |
| **Streaming** *(roadmap)* | Token-by-token text reveal. | Long text answers. |
| **Rich content** | Product card / carousel / review summary+list / cart card / order timeline / refund form / ticket card. | Per scenario (§A). |
| **Empty** | Just chips, no messages. | Fresh open. |
| **No results** | "Couldn't find a match — try …". | Discovery with 0 hits. |
| **Error** *(roadmap)* | Inline retry bubble. | Network/API failure. |
| **Offline** *(roadmap)* | Banner; queued send. | No connectivity. |
| **Voice listening** | Mic → filled stop icon, placeholder "Listening…", animated waveform chip above bar; 5s initial / 2s post-speech hold. | Mic tapped (Middle/Right/Shop/Support/Solid). |
| **Image preview** | Uploaded image rendered as a user bubble. | "+" upload. |
| **Expanded / fullscreen** | Larger sheet (760×640 / 480×660 right). | Expand button in header. |
| **Fixed-height chat** | Sheet locks to a set height once chatting. | After first message. |

---

## C. Props (configuration API)

Documented for the production embed. The demo hardcodes equivalents.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `placement` | `'bottom-center' \| 'bottom-right' \| 'bottom-left' \| 'inline' \| 'sidebar'` | `'bottom-center'` | Anchor on the host page. |
| `variant` | `'glass' \| 'solid'` | `'glass'` | Material: frosted glass vs opaque solid bar. |
| `theme` | `'light' \| 'dark' \| 'auto'` | `'auto'` | `auto` samples host background luminance and flips. |
| `accentColor` | CSS color | `#2c2c2e` | Send button, CTAs, active states. |
| `offset` | `{x,y}` px | `{24,24}` | Distance from the anchored edges. |
| `defaultOpen` | boolean | `false` | Open expanded on load. |
| `greeting` | string | "Ask anything…" | Launcher hint + first line. |
| `suggestedPrompts` | string[] | scenario set | Chip labels. |
| `brandLogo` | URL | none | Logo in the chat header. |
| `currency` | ISO/symbol | `₹` | Price formatting. |
| `locale` | BCP-47 | `en-IN` | Number/date formatting, STT language. |
| `enableVoice` | boolean | `true` | Show mic (auto-hidden if unsupported). |
| `enableImageUpload` | boolean | `true` | Show "+" upload. |
| `maxHeight` | px / vh | `460` | Chat sheet height. |
| `zIndex` | number | `2147483000` | Stacking above host. |
| `shortcut` | string | `'mod+k'` | Open shortcut. |
| `dataAdapter` | object | canned | **Seam** for real data: `searchProducts(query)`, `getProduct(id)`, `getReviews(id)`, `addToCart(id)`, `getOrders()`, `requestRefund(orderId, reason)`, `createTicket(payload)`. Demo supplies a canned implementation (`CATALOG`/`REVIEWS`/`ORDERS`); production swaps in API calls. |

---

## D. Placement

| Placement | Behavior |
|-----------|----------|
| **bottom-center** ✓ | Centered pill rising from the bottom edge (Middle/Shop/Support/Solid). Sheet expands upward, centered. |
| **bottom-right** ✓ | Anchored circle in the corner (Right). Sheet right-aligned; grows up. |
| **bottom-left** ✓ | Circle, bottom-left; sheet pops up, left-aligned (Bottom Left tab). |
| **top-left** ✓ | Circle, top-left; sheet drops **down** (Top Left tab). |
| **top-right** ✓ | Circle, top-right; sheet drops down (Top Right tab). |
| **top-center** ✓ | Search-first pill at the top; sheet drops down, centered (Top Center tab). |
| **spotlight (center)** ✓ | Bar centered on screen with a dimmed full-page backdrop; sheet below (Spotlight tab). |
| **sidebar / docked** ✓ | Full-height panel docked right; launcher bottom-left (Sidebar tab). Left-dock is the mirror. |
| **fullscreen** ✓ | Active sheet takes the full viewport; close returns to launcher (Fullscreen tab). On mobile this is the default for any placement below a breakpoint. |
| **inline** ○ | Rendered in the page's normal flow ("Ask about this product" on a PDP). Needs host-page integration — can't align over a cross-origin iframe, so not in the demo. |
| **header-search** ○ | Replaces/augments the site's top search field. Host integration; not in the demo. |

Anchoring respects `offset`; the host tab-bar/nav is never overlapped (z-index + safe margins). ✓ = built as a demo tab · ○ = documented, needs host integration.

---

## E. Variants

**Material**
- **Glass** (default): 3-layer stack — `backdrop-filter` frost + tint + lit shine/edge, animated glow, host-tinted. Premium, depends on `backdrop-filter` support.
- **Solid** (`variant="solid"`): opaque surface, flat 1px border, single conventional drop shadow, no blur/tint/shine/glow. Maximum legibility, no GPU cost, universal support. Implemented as `.solid-tab` overrides.

**Shape** — pill bar (search field) · circle launcher (icon only, expands to a docked sheet).

**Size** — compact / standard / large (affects bar height, sheet max-height, chip/card sizing).

**Theme** — light · dark · auto (host-luminance detection; rich cards have dark variants via `.widget-dark`).

**Supported matrix** (✓ built · ○ roadmap):

| | glass | solid |
|---|---|---|
| pill · light | ✓ | ✓ |
| pill · dark | ✓ | ✓ |
| circle · light | ✓ | ○ |
| circle · dark | ✓ | ○ |
| inline / sidebar | ○ | ○ |

---

## Demo mapping (`index.html`)

| Tab | Demonstrates |
|-----|--------------|
| Middle / Right / No Voice | The shell: pill vs circle launcher, voice on/off, image upload, host-detect dark mode (unchanged). |
| **Shop** | A2 discovery → A3 Q&A → A4 reviews → A5 cart → A6 upsell (glass). |
| **Support** | A7 tracking → A8 returns/refunds → A9 handoff (glass). |
| **Solid** | Same shop flow rendered in the **solid** material variant. |

All demo data is canned (`CATALOG`, `REVIEWS`, `ORDERS` in the scenario `<script>`). Real integration = implement `dataAdapter` (§C); no UI changes required.
