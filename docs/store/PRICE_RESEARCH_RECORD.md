# Price research record — internal only

**Not customer-facing.** Nothing in this file is rendered by the site. It exists so the owner can
review where each displayed price came from, and so unpriced products can be revisited later.

Research dates: 22–23 December 2026. All prices below were read off a fetched seller page; none
were converted from USD MSRP, and none were taken from mozaracing.com or another manufacturer.

## Display rule used by the site

Every product shows **both** currencies, derived by `src/data/store/pricing.ts`:

- `sellingPriceTZS` is set **only** where a Tanzania-based seller was seen advertising that exact
  model in Tanzanian shillings. That figure is the **verified** one; the USD line is converted.
- `priceUsd` is set **only** where a reputable international retailer was seen selling that exact
  model for a live USD price. That figure is the **verified** one; the TSh line is converted.
- A product never carries both unless both were independently verified. The verified currency is
  badged **Verified** on the detail page; the converted currency carries no badge.
- Cards state the basis explicitly: `Verified TSh · USD converted` or `Verified USD · TSh converted`.
- With no verified quote in either currency the product renders **Contact for Price** and is listed
  in the unverified report below. **No price is ever invented to fill a gap.**
- Shipping, customs, VAT and JUT's own margin are excluded everywhere. These are reference prices
  for JUT GAMING to review, not claims of stock and not a confirmation of JUT's selling price.
- Seller names and URLs never reach the customer-facing site. They live in this file only.

## Exchange rate used for conversion

| field | value |
|---|---|
| pair | 1 USD → TZS |
| rate applied | **2,798.3656** |
| type | mid-market |
| source | Xe currency converter, `https://www.xe.com/currencyconverter/convert/?Amount=1&From=USD&To=TZS` |
| timestamp | 2026-12-23 10:59 UTC |
| cross-check | ExchangeRate-API `https://open.er-api.com/v6/latest/USD` → 2,773.963819, last updated 2026-12-23 00:02:31 UTC |
| spread between sources | 0.88 % |

Converted TSh figures are rounded to the nearest 100 shillings so they cannot be mistaken for a
quotable retail price. The rate is a single constant in `pricing.ts`; changing it there updates the
whole catalogue.

## Coverage across the published catalogue

Counted live off the shipped data on 2026-12-23, not from this document:

| state | listings |
|---|---|
| Published | **108** |
| Verified TZS (Tanzania seller) — USD converted | 8 |
| Verified USD (retailer) — TSh converted | 85 |
| No verified quote → **Contact for Price** | 15 |
| Prices invented to fill a gap | **0** |

The 15 without a quote are 9 MOZA (seven priced only by the manufacturer, one where the retail bundle
is a different product, and the Active Shifter unit) and 6 peripherals. Each is itemised with its
reason in the "no verifiable price" sections below.

## Prices currently displayed — verified USD (international retailer)

Read from 6 Sigma Sim Racing's Shopify product feed on 2026-12-23. The store currency is confirmed
USD (`Shopify.currency active: "USD", rate: "1.0"`), so these are live retail selling prices, not
manufacturer MSRP and not converted from another currency. Each row is the exact variant `price`
plus its `available` flag. Converted TSh figures are **not** duplicated in this table: they are
computed at render time by `priceUsd` x `usdToTzsRate` in `src/data/store/pricing.ts`, rounded to the
nearest 100 shillings. Changing the rate there updates the site and keeps this file honest. All were in stock on the date seen unless noted.

| product id | model | USD | URL |
|---|---|---|---|
| `moza-r9-wheelbase` | R9 V3 wheel base | 249.00 | [6sigmasimracing.com/products/moza-r9-v3-wheel-base-only](https://6sigmasimracing.com/products/moza-r9-v3-wheel-base-only) |
| `moza-r12-wheelbase` | R12 V2 wheel base | 339.00 | [moza-r12-v2-wheel-base-only](https://6sigmasimracing.com/products/moza-r12-v2-wheel-base-only) |
| `moza-r16-ultra` | R16 Ultra wheel base | 529.00 | [moza-r16-ultra-direct-drive-wheel-base](https://6sigmasimracing.com/products/moza-r16-ultra-direct-drive-wheel-base) |
| `moza-r16s-ultra` | R16S Ultra wheel base | 649.00 | [moza-r16s-ultra-direct-drive-wheel-base](https://6sigmasimracing.com/products/moza-r16s-ultra-direct-drive-wheel-base) |
| `moza-r21-ultra` | R21 Ultra wheel base | 639.00 | [moza-r21-ultra-direct-drive-wheel-base](https://6sigmasimracing.com/products/moza-r21-ultra-direct-drive-wheel-base) |
| `moza-r25-ultra` | R25 Ultra True Torque wheel base | 829.00 | [moza-r25-ultra-true-torque-dd-wheel-base](https://6sigmasimracing.com/products/moza-r25-ultra-true-torque-dd-wheel-base) |
| `moza-esx-steering-wheel` | ESX wheel | 129.00 | [moza-esx-steering-wheel-for-xbox](https://6sigmasimracing.com/products/moza-esx-steering-wheel-for-xbox) |
| `moza-cs-pro-wheel` | CS Pro wheel | 329.00 | [moza-cs-pro-steering-wheel](https://6sigmasimracing.com/products/moza-cs-pro-steering-wheel) |
| `moza-cs-v2p-wheel` | CS V2P wheel | 229.00 | [moza-racing-cs-steering-wheel](https://6sigmasimracing.com/products/moza-racing-cs-steering-wheel) |
| `moza-ks-gt-wheel` | KS wheel | 189.00 | [moza-ks-steering-wheel-pre-order](https://6sigmasimracing.com/products/moza-ks-steering-wheel-pre-order) |
| `moza-ks-pro-wheel` | KS Pro wheel | 329.00 | [moza-ks-pro-steering-wheel](https://6sigmasimracing.com/products/moza-ks-pro-steering-wheel) |
| `moza-rs-v2-wheel` | RS V2 wheel | 339.00 | [moza-rs-v2-wheel](https://6sigmasimracing.com/products/moza-rs-v2-wheel) |
| `moza-gs-v2p-gt-wheel` | GS V2P GT wheel | 339.00 | [moza-racing-gs-wheel](https://6sigmasimracing.com/products/moza-racing-gs-wheel) |
| `moza-vision-gs-wheel` | Vision GS wheel | 699.00 | [moza-vision-gs-steering-wheel](https://6sigmasimracing.com/products/moza-vision-gs-steering-wheel) |
| `moza-fsr2-formula-wheel` | FSR2 formula wheel | 599.00 | [moza-fsr2-formula-wheel](https://6sigmasimracing.com/products/moza-fsr2-formula-wheel) |
| `moza-ford-gtd-wheel` | Ford Mustang GTD wheel | 429.00 | [moza-mustang-gtd-sim-racing-steering-wheel](https://6sigmasimracing.com/products/moza-mustang-gtd-sim-racing-steering-wheel) |
| `moza-porsche-mission-r-wheel` | Porsche Mission R wheel | 1,299.00 | [moza-x-porsche-mission-r-simracing-steering-wheel](https://6sigmasimracing.com/products/moza-x-porsche-mission-r-simracing-steering-wheel) |
| `moza-lamborghini-essenza-scv12-wheel` | Essenza SCV12 wheel | 1,299.00 | [moza-x-lamborghini-essenza-scv12-steering-wheel](https://6sigmasimracing.com/products/moza-x-lamborghini-essenza-scv12-steering-wheel) |
| `moza-revuelto-sim-wheel` | Revuelto wheel | 399.00 | [moza-x-lamboghini-revuelto-simracing-steering-wheel](https://6sigmasimracing.com/products/moza-x-lamboghini-revuelto-simracing-steering-wheel) |
| `moza-tsw-truck-wheel` | TSW truck wheel | 229.00 | [moza-truck-wheel](https://6sigmasimracing.com/products/moza-truck-wheel) |
| `moza-active-shifter-knob` | Active Shifter knob | 39.00 | [moza-active-shifter-knobs](https://6sigmasimracing.com/products/moza-active-shifter-knobs) |
| `moza-esx-formula-mod` | Formula wheel mod for ES / ES Lite / ESX | 35.00 | [moza-es-formula-wheel-mod](https://6sigmasimracing.com/products/moza-es-formula-wheel-mod) |
| `moza-esx-12inch-mod` | 12-inch round wheel mod for ES series | 59.00 | [moza-es-12-inch-round-wheel-mod](https://6sigmasimracing.com/products/moza-es-12-inch-round-wheel-mod) |
| `moza-paddles-add-on-kit` | Paddles add-on kit | 39.00 | [moza-peddal-add-on-kit-for-cs-pro-wheel-only](https://6sigmasimracing.com/products/moza-peddal-add-on-kit-for-cs-pro-wheel-only) |
| `moza-crp2-inversion` | CRP2 inversion kit | 159.00 | [moza-crp2-inversion-kit](https://6sigmasimracing.com/products/moza-crp2-inversion-kit) |

Caveats carried forward from the research pass:

- **`moza-ks-gt-wheel`** — purchasable at $189.00 but the listing slug and page copy say
  **pre-order**. Treat as backorder, not immediate stock.
- **`moza-paddles-add-on-kit`** — the retailer's listing is the **CS Pro-only** paddles expansion
  (store title misspells "Peddal"; identified from the main image `Paddlesadd-onkit.png` and the
  CS Pro compatibility statement). If our listing means a different wheel's paddles kit, drop it.
- **`moza-revuelto-sim-wheel`** — retailer title misspells the brand as "Lamboghini"; it is the
  Revuelto wheel.
- **`moza-active-shifter-knob`** — cross-check: Amazon.com lists the same knob at $49.99
  (ASIN B0GVXNB6PT, in stock). The lower 6 Sigma price is displayed.

## Prices currently displayed — verified USD, bundles and pedals/accessories

Same retailer, same Shopify feed, re-fetched live on 2026-12-23 across all 519 published products
(`products.json?limit=250`, pages 1-3). Store currency confirmed USD, so each row is a live retail
selling price for the exact variant named, plus its `available` flag. Converted TSh is computed at
render time by `priceUsd` x `usdToTzsRate` in `src/data/store/pricing.ts` and is deliberately not
repeated here.

### Bundles

| product id | bundle contents | USD | listing |
|---|---|---|---|
| `moza-r3-racing-bundle-pc` | R3 bundle for PC | 259.00 | [moza-r3-bundle-for-pc-only](https://6sigmasimracing.com/products/moza-r3-bundle-for-pc-only) |
| `moza-r3-racing-bundle-xbox` | R3 bundle for Xbox and PC | 319.00 | [moza-r3-bundle-xbox](https://6sigmasimracing.com/products/moza-r3-bundle-xbox) |
| `moza-r5-pro-bundle` | R5 Pro Racing Simulator | 369.00 | [moza-r5-pro-racing-simulator](https://6sigmasimracing.com/products/moza-r5-pro-racing-simulator) |
| `moza-r5s-pro` | R5S Pro Racing Simulator | 469.00 | [moza-r5s-pro-bundle](https://6sigmasimracing.com/products/moza-r5s-pro-bundle) |
| `moza-r5-pro-truck-bundle` | R5 Pro Truck Driving Simulator | 499.00 | [moza-r5-pro-truck-driving-simulator](https://6sigmasimracing.com/products/moza-r5-pro-truck-driving-simulator) |
| `moza-r9-cs-bundle` | R9 V3 + CS V2P | 478.00 | [having-null-issue-moza-r9-v3-and-cs-v2p-bundle](https://6sigmasimracing.com/products/having-null-issue-moza-r9-v3-and-cs-v2p-bundle) — variant `MOZA CS Wheel` |
| `moza-r9-ks-bundle` | R9 V3 + KS | 438.00 | [moza-r9-v3-and-ks-steering-wheel-bundle](https://6sigmasimracing.com/products/moza-r9-v3-and-ks-steering-wheel-bundle) — variant `MOZA KS Wheel` |
| `moza-r9-gs-bundle` | R9 V3 + GS V2P | 588.00 | [moza-r9-v3-and-gs-v2p-gt-wheel-bundle](https://6sigmasimracing.com/products/moza-r9-v3-and-gs-v2p-gt-wheel-bundle) |
| `moza-r9-rs-bundle` | R9 V3 + RS V2 | 588.00 | [moza-r9-v3-and-rs-v2-steering-wheel-bundle](https://6sigmasimracing.com/products/moza-r9-v3-and-rs-v2-steering-wheel-bundle) |
| `moza-r9-fsr2-bundle` | R9 V3 + FSR2 | 848.00 | [moza-r9-v3-fsr2-formula-wheel-hub-kit-bundle](https://6sigmasimracing.com/products/moza-r9-v3-fsr2-formula-wheel-hub-kit-bundle) |
| `moza-r9-v3-and-cs-with-srp2-bundle` | R9 V3 + CS + SRP2 | 559.00 | [moza-r9-v3-cs-srp-bundle](https://6sigmasimracing.com/products/moza-r9-v3-cs-srp-bundle) — variant `MOZA CS Wheel` |
| `moza-r9-v3-and-ks-with-srp2-bundle` | R9 V3 + KS + SRP2 | 539.00 | [moza-r9-v3-ks-srp-bundle](https://6sigmasimracing.com/products/moza-r9-v3-ks-srp-bundle) — variant `MOZA KS wheel` |
| `moza-r12-cs-bundle` | R12 V2 + CS V2P | 568.00 | [moza-r12-and-cs-v2p-steering-wheel-bundle](https://6sigmasimracing.com/products/moza-r12-and-cs-v2p-steering-wheel-bundle) — variant `MOZA CS Wheel` |
| `moza-r12-ks-bundle` | R12 V2 + KS | 528.00 | [moza-r12-and-ks-steering-wheel-bundle](https://6sigmasimracing.com/products/moza-r12-and-ks-steering-wheel-bundle) — variant `MOZA KS Wheel` |
| `moza-r12-gs-bundle` | R12 V2 + GS V2P | 678.00 | [moza-r12-v2-and-gs-v2p-gt-wheel-bundle](https://6sigmasimracing.com/products/moza-r12-v2-and-gs-v2p-gt-wheel-bundle) |
| `moza-r12-rs-bundle` | R12 V2 + RS V2 | 678.00 | [moza-r12-and-rs-v2-steering-wheel-bundle](https://6sigmasimracing.com/products/moza-r12-and-rs-v2-steering-wheel-bundle) |
| `moza-r21-ultra-fsr2-crp2-bundle` | R21 Ultra + FSR2 + CRP2 | 1577.00 | [moza-ultra-bundle](https://6sigmasimracing.com/products/moza-ultra-bundle) — variant `R21 Ultra / CRP2 Pedals / FSR2 Steering Wheel` |
| `moza-r25-ultra-fsr2-crp2-bundle` | R25 Ultra + FSR2 + CRP2 | 1767.00 | [moza-ultra-bundle](https://6sigmasimracing.com/products/moza-ultra-bundle) — variant `R25 Ultra / CRP2 Pedals / FSR2 Steering Wheel` |
| `moza-r25-ultra-gs-v2p-crp2-bundle` | R25 Ultra + GS V2P + CRP2 | 1507.00 | [moza-ultra-bundle](https://6sigmasimracing.com/products/moza-ultra-bundle) — variant `R25 Ultra / CRP2 Pedals / GS Wheel` |
| `moza-r25-ultra-rs-v2-crp2-bundle` | R25 Ultra + RS V2 + CRP2 | 1507.00 | [moza-ultra-bundle](https://6sigmasimracing.com/products/moza-ultra-bundle) — variant `R25 Ultra / CRP2 Pedals / RS Wheel` |

### Pedals, shifters, handbrake, dash and mounting accessories

| product id | model | USD | listing |
|---|---|---|---|
| `moza-crp2-pedals` | CRP2 load cell pedals (throttle + brake) | 339.00 | [moza-crp2-load-cell-pedals-copy](https://6sigmasimracing.com/products/moza-crp2-load-cell-pedals-copy) |
| `moza-srp2-pedals` | SRP2 pedals, set of 2 (no clutch) | 129.00 | [moza-srp2-load-cell-pedals](https://6sigmasimracing.com/products/moza-srp2-load-cell-pedals) — variant `Pedal Set of 2- No Clutch` |
| `moza-srp-pedals` | SR-P pedals, set of 2 (no clutch) | 129.00 | [moza-racing-srp-pedal](https://6sigmasimracing.com/products/moza-racing-srp-pedal) — variant `Pedal Set of 2- No Clutch`; **both SR-P variants out of stock** |
| `moza-mbooster-active-pedal` | mBooster active pedal (single) | 759.00 | [moza-mbooster-active-pedal](https://6sigmasimracing.com/products/moza-mbooster-active-pedal) |
| `moza-mbooster-pedal-set` | mBooster set with CRP2 throttle | 949.00 | [moza-mbooster-pedal-set](https://6sigmasimracing.com/products/moza-mbooster-pedal-set) |
| `moza-crp2-clutch` | CRP2 clutch pedal | 99.00 | [moza-crp2-clutch-pedal](https://6sigmasimracing.com/products/moza-crp2-clutch-pedal) |
| `moza-srp2-clutch` | SRP2 clutch pedal | 45.90 | [moza-srp2-clutch-pedal](https://6sigmasimracing.com/products/moza-srp2-clutch-pedal) |
| `moza-srp-lite2-clutch-pedal` | SRP Lite2 clutch pedal | 39.00 | [moza-srp2-lite-clutch](https://6sigmasimracing.com/products/moza-srp2-lite-clutch) |
| `moza-srp-lite2-brake-performance-kit` | SRP Lite2 brake performance kit | 35.00 | [moza-srp-lite2-brake-performance-kit](https://6sigmasimracing.com/products/moza-srp-lite2-brake-performance-kit) |
| `moza-srp-lite2-throttle-clutch-performance-kit` | SRP Lite2 throttle/clutch kit | 25.00 | [moza-srp-lite2-throttle-clutch-performance-kit](https://6sigmasimracing.com/products/moza-srp-lite2-throttle-clutch-performance-kit) |
| `moza-srp-lite-kit` | SR-P Lite brake pedal performance kit | 29.00 | [sr-p-lite-brake-pedal-performance-kit](https://6sigmasimracing.com/products/sr-p-lite-brake-pedal-performance-kit) |
| `moza-srp2-rear-support-bracket` | SRP2 rear support bracket | 25.00 | [moza-srp2-rear-support-bracket](https://6sigmasimracing.com/products/moza-srp2-rear-support-bracket) |
| `moza-phf-kit` | Pedal haptic feedback kit | 39.00 | [moza-pedal-haptic-feedback-kit](https://6sigmasimracing.com/products/moza-pedal-haptic-feedback-kit) |
| `moza-phf-module` | PHF haptic module (single) | 19.00 | [moza-pedal-haptic-feedback-module](https://6sigmasimracing.com/products/moza-pedal-haptic-feedback-module) |
| `moza-hgp-shifter` | HGP shifter | 149.00 | [moza-hgp-shifter](https://6sigmasimracing.com/products/moza-hgp-shifter) |
| `moza-sgp-shifter` | SGP sequential shifter | 129.00 | [moza-sgp-sequential-shifter](https://6sigmasimracing.com/products/moza-sgp-sequential-shifter) |
| `moza-hbp-handbrake` | HBP handbrake | 99.00 | [moza-hbp-handbrake](https://6sigmasimracing.com/products/moza-hbp-handbrake) — variant `Without Table Clamp` |
| `moza-cm2-dash` | CM2 racing dashboard | 199.00 | [moza-cm2-racing-dash](https://6sigmasimracing.com/products/moza-cm2-racing-dash) |
| `moza-table-clamp` | Table clamp | 39.00 | [moza-table-clamp](https://6sigmasimracing.com/products/moza-table-clamp) |
| `moza-universal-mounting-plate` | Universal mounting plate | 25.00 | [moza-universal-mounting-plate](https://6sigmasimracing.com/products/moza-universal-mounting-plate) |
| `moza-mbooster-base-plate` | mBooster base plate | 119.00 | [moza-mbooster-base-plate](https://6sigmasimracing.com/products/moza-mbooster-base-plate) |
| `moza-mbooster-extension-plate` | mBooster base extension plate | 35.00 | [moza-mbooster-mbooster-base-extension-plate](https://6sigmasimracing.com/products/moza-mbooster-mbooster-base-extension-plate) |
| `moza-multi-function-stalks` | Multi-function stalks | 199.00 | [moza-multi-function-stalks-for-truck](https://6sigmasimracing.com/products/moza-multi-function-stalks-for-truck) |
| `moza-universal-hub` | Universal hub kit | 39.00 | [moza-universal-hub](https://6sigmasimracing.com/products/moza-universal-hub) |
| `moza-moza-qr` | 70 mm quick release adapter | 49.00 | [moza-quick-release-adapter](https://6sigmasimracing.com/products/moza-quick-release-adapter) |
| `moza-truck-wheel-clamp` | Clamp for TSW truck wheel | 49.00 | [moza-clamp-for-tsw-wheel](https://6sigmasimracing.com/products/moza-clamp-for-tsw-wheel) |

Caveats for this batch:

- **Variant-selected prices.** Six listings are multi-variant. The catalogue entry matches the
  variant named in the last column, not the highest-priced one (CS vs CS Pro, KS vs KS Pro,
  set-of-2 vs set-of-3).
- **`moza-r25-ultra-gs-v2p-crp2-bundle` and `moza-r25-ultra-rs-v2-crp2-bundle`** — the retailer labels
  those Ultra Bundle variants plainly `GS Wheel` and `RS Wheel`. The V2P / V2 revision is confirmed
  against the manufacturer's identically-priced bundle pages, not from the retailer listing itself.
- **`moza-moza-qr`** — the retailer title says only "Quick Release Adapter". The 70 mm designation in
  our listing comes from the manufacturer's identically-priced page.
- **`moza-srp-lite-kit`** — our listing is titled "Performance Kit for SR-P Lite"; the retailer and
  manufacturer both title it as the **brake** performance kit. MOZA publishes no SR-P Lite
  throttle/clutch kit (those exist only for SRP Lite2), so the match is treated as the brake kit.
- **`moza-srp-pedals`** — priced at the set-of-2 variant to match our listing's stated contents
  ("SR-P pedals without clutch"), but **both SR-P variants were out of stock** when seen. The figure
  is a reference selling price, not an availability claim.
- **`moza-r9-fsr2-bundle`** — the retailer URL slug contains `hub-kit`, but the page's own
  "Bundle includes" list is R9 V3 base + FSR2 only, which matches our listing.

## Products with no verifiable price — reported, not invented

**MOZA Active Shifter (the shifter unit itself)** — no USD retailer sells it standalone. 6 Sigma's
full 519-product feed carries only the knobs. Amazon page 1 returns only the knob. Advanced
SimRacing prices it in **CAD** ($69.99 CAD knob, $849.99 CAD knob+base bundle) with no USD standalone
page (`/products/moza-active-shifter` is 404). ocracing.com and Apex Sim Racing list it only inside
bundles. mozaracing.com shows **$538.00 USD but Sold Out** — that is the manufacturer, not a
retailer, and it is unavailable, so per the rules it is **not** used. Renders as Contact for Price.

### Bundles and accessories priced only by the manufacturer — excluded

Re-checking the 6 Sigma 519-product feed for these handles returned no retailer listing at all
(6 Sigma stocks the R16S Ultra *base* and the Vision GS *wheel* separately, but not these bundles).
The only USD figures found are on **mozaracing.com**, i.e. the manufacturer, and every one of them is
flagged Sold Out — the same basis on which the Active Shifter above is excluded. Per Phase 6, a
manufacturer figure is not a substitute for a verified seller price, so all seven render as
**Contact for Price** rather than carrying a number:

| product id | model | manufacturer figure (not displayed) |
|---|---|---|
| `moza-r16s-bundle` | R16S Ultra Racing Simulator bundle | $749.00, Sold Out |
| `moza-r12-vgs-bundle` | R12 V2 + Vision GS bundle | $939.00, Sold Out |
| `moza-r9-vgs-bundle` | R9 V3 + Vision GS bundle | $839.00, Sold Out |
| `moza-trucking-bundle` | Trucking Bundle (R5 + TSW + SR-P Lite) | $469.00, Sold Out |
| `moza-srp-clutch` | SR-P clutch pedal | $45.90, Sold Out |
| `moza-srp-lite-clutch` | SR-P Lite clutch pedal | $39.90, Sold Out |
| `moza-desktop-mounting-bundle` | Desktop shifter &amp; handbrake mounting bundle | $69.00, Sold Out |

The manufacturer's Sold-Out flags may reflect a Tanzania-region availability view rather than US
stock; that does not change the outcome, because the manufacturer source is excluded either way.

### Peripherals with no credible seller price — six listings left on Contact for Price

Checked against Amazon.com, B&H Photo and Best Buy on 2026-12-23. B&H returned 403 and Best Buy did
not respond, so Amazon coverage is the evidence base. None of these was priced from MSRP.

| product id | model | why no price |
|---|---|---|
| `razer-deathadder-v3-pro` | DeathAdder V3 Pro, standalone 1000 Hz, black | Live dp page (B0B6XZLNHQ) shows **no featured offers** for a new unit. The Faker League Edition ($199.99, B0BV3Z4V7H) is a distinct variant and was not used as the standard-model price. |
| `astro-a20` | A20 wired PlayStation | No wired listing found. Only the A20 (Gen 2) **Wireless** PlayStation is priceable ($89.00, B08DHH74JQ), and our image is a wired blue/white unit, so it was not used. |
| `corsair-st100-rgb` | ST100 RGB headset stand | "No featured offers available". The only card, $101.45, is used / third-party and cannot be presented as a new selling price. |
| `sandisk-ultra-luxe` | Ultra Luxe USB-C flash drive | Our image shows no capacity. Amazon sells 64 GB $22.77, 128 GB $29.99, 256 GB $46.99, and no 16/32 GB Ultra Luxe (only the different "Ultra Dual Drive Luxe" line). No single price is defensible. |
| `kingston-nv2` | NV2 PCIe 4.0 NVMe SSD | The listing states no capacity (500 GB $118.77, 1 TB $158.77, and 2 TB has no active new listing). The image does not show the capacity. |
| `ugreen-hdmi-2-1-8k` | Certified HDMI 2.1 cable | Cable length is not visible in the image. The US store sells by foot, not metre (6.6 ft $9.99, 10 ft $18.99, 16 ft $29.99) and no true 1 m card exists, so neither the earlier TZ 1 m / 3 m ambiguity nor a length can be resolved. |

These render as **Contact for Price**. If JUT's own supplier invoice identifies the exact variant
(colour, capacity, cable length, wired vs wireless), the price can be filled from the tables above.

### `moza-r12-fsr2-bundle` — retailer bundle is a different product

Our listing is R12 V2 base + FSR2 wheel + box extras. The only US bundle found (6 Sigma, $938.00,
in stock) explicitly states "Bundle includes: R12 V2 Wheel Base, FSR2 Formula Wheel, **MOZA Universal
Hub Kit**" — an extra component, so a different product. No plain base + FSR2 bundle exists at either
retailer for R12 V2. Renders as Contact for Price rather than borrowing the $938 figure.

## Prices currently displayed — verified USD (peripherals, Amazon.com)

Amazon.com listings read on 2026-12-23. Each row is a live buy-box or product-card **selling price**
on the dp page, not a list price, MSRP or "typical" figure; where a list price was shown alongside it
is recorded here for context only. Renewed / used cards were excluded. All are native USD listings.
Converted TSh is computed at render time by `priceUsd` x `usdToTzsRate` in `src/data/store/pricing.ts`
and is deliberately not repeated here.

| product id | model / variant priced | USD | listing | availability seen |
|---|---|---|---|---|
| `hyperx-pulsefire-haste-2` | Pulsefire Haste 2, wired, black | 39.99 | [dp/B0BX52PCJ5](https://www.amazon.com/dp/B0BX52PCJ5) | "Only 15 left in stock" |
| `logitech-g-pro-x-tkl-rapid` | G PRO X TKL RAPID, black | 129.99 | [dp/B0DJD163HT](https://www.amazon.com/dp/B0DJD163HT) | "Only 6 left in stock" |
| `hyperx-alloy-origins-core` | Alloy Origins Core TKL, red switches | 69.99 | [dp/B07YMHGP86](https://www.amazon.com/dp/B07YMHGP86) | In stock, sold by Amazon |
| `steelseries-apex-pro-gen-3` | Apex Pro Gen 3, full-size | 207.99 | [dp/B0D4RKYZJ5](https://www.amazon.com/dp/B0D4RKYZJ5) | In stock |
| `steelseries-apex-pro-tkl-gen-3` | Apex Pro TKL Gen 3, wired black | 203.99 | [dp/B0DGZLHN8G](https://www.amazon.com/dp/B0DGZLHN8G) | "Only 1 left in stock" |
| `razer-huntsman-v3-pro-tkl` | Huntsman V3 Pro TKL, black | 149.99 | [dp/B0CG7BWG7J](https://www.amazon.com/dp/B0CG7BWG7J) | In stock |
| `razer-seiren-v3-chroma` | Seiren V3 Chroma, black, 32-bit | 119.99 | [dp/B0H485TLR3](https://www.amazon.com/dp/B0H485TLR3) | In stock |
| `fifine-am8` | AM8 microphone only (no arm) | 44.99 | [dp/B0BMFQP2ZZ](https://www.amazon.com/dp/B0BMFQP2ZZ) | In stock |
| `fifine-k688` | K688 microphone only (no arm) | 51.08 | [dp/B0B8SNVK5K](https://www.amazon.com/dp/B0B8SNVK5K) | In stock |
| `elgato-wave-3` | Wave:3, original revision (not MK.2) | 155.89 | [dp/B0GYPY5ZMM](https://www.amazon.com/dp/B0GYPY5ZMM) | Active offer |
| `hyperx-quadcast-2` | QuadCast 2, black | 117.40 | [dp/B0D9MCK4R8](https://www.amazon.com/dp/B0D9MCK4R8) | In stock |
| `razer-wolverine-v3-pro` | Wolverine V3 Pro, Xbox-licensed wireless | 159.99 | [dp/B0DB6S6R89](https://www.amazon.com/dp/B0DB6S6R89) | In stock |
| `elgato-stream-deck-15-key` | Stream Deck MK.2, 15 keys | 119.99 | [dp/B09738CV2G](https://www.amazon.com/dp/B09738CV2G) | In stock |
| `wd-blue-2tb-hdd` | WD Blue 2 TB 3.5" SATA, WD20EZAZ | 189.00 | [dp/B07JC1TQ7N](https://www.amazon.com/dp/B07JC1TQ7N) | In stock |

Variant-selection notes:

- **`hyperx-pulsefire-haste-2`** — priced as the **wired** model, which is what our listing's alt text
  and description state ("wired gaming mouse"). The 2.4 GHz Pulsefire Haste 2 is a different product.
- **`fifine-am8` / `fifine-k688`** — priced as the **microphone alone**. Our AM8 image shows a BM88
  boom arm "for context" and the listing says included accessories are unconfirmed, so the bundle
  cards (AM8 + arm $92.32 dp/B0C6Q7GC46, K688 + arm kit $98.78 dp/B0C6QFCMCB) were **not** used.
- **`razer-wolverine-v3-pro`** — our listing covers Xbox Series X|S, Xbox One **and** Windows PC, which
  matches the Xbox-licensed wireless SKU at $159.99. The PC-only 8K wireless SKU (dp/B0FC9DTDJ3,
  $139.99) was not used.
- **`elgato-wave-3`** — priced as the original Wave:3, consistent with the Kenyan reference identifying
  our unit as the pre-MK.2 revision. The Wave:3 MK.2 (dp/B0GGYLFHPS, $144.99) was not used.
- **`elgato-stream-deck-15-key`** — our listing states only "15 customizable LCD keys" with no
  generation. The MK.2 is the only 15-key Stream Deck currently sold new, so its price is used;
  Stream Deck XL and Neo are different products and were excluded.
- **`razer-seiren-v3-chroma`** — our listing states no colour or revision. Priced at the current
  32-bit black card. White 32-bit is $122.43 and pink $129.99; the older RGB revision (dp/B0CT7D7JVR,
  $94.99) was not used.
- **`hyperx-quadcast-2`** — priced at black. Frost white is a different card, and the QuadCast **2S**
  (dp/B0DG9X4WHW, $114.99) is a different product.
- **`wd-blue-2tb-hdd`** — our listing states capacity and interface but no spindle speed. Priced as
  WD20EZAZ, the current WD Blue 2 TB 3.5" retail model. The 7200 RPM WD20EAZX has no Amazon listing.
- **`hyperx-alloy-origins-core`** — priced on the red-switch card; switch colour does not change the
  Amazon price for this model.

## Prices currently displayed — verified TZS (Tanzania seller)

| product id | model | price shown | seller | seller country | URL | seen | condition |
|---|---|---|---|---|---|---|---|
| `logitech-g-pro-x-superlight-2` | G PRO X SUPERLIGHT 2 | 550,000 | Jiji.co.tz private seller, Ilala, Dar es Salaam | TZ | [listing](https://jiji.co.tz/ilala/computer-accessories/logitech-g-pro-x-superlight-2-wireless-gaming-mouse-eJPYHIiiheIEP8IgoR267jDN.html) | 2026-12-22 | Brand new |
| `hyperx-cloud-iii` | Cloud III (wired) | 350,000 | Jiji.co.tz seller, Ilala | TZ | [listing](https://jiji.co.tz/ilala/headphones/hyperx-cloud-iii-gaming-headset-7Ql3R2LO2NYJ4wAN6Uf0opJW.html) | 2026-12-22 | Brand new |
| `blue-yeti` | Blue Yeti USB | 175,000 | Jiji.co.tz private seller, Kinondoni | TZ | [listing](https://jiji.co.tz/kinondoni/audio-and-music-equipment/blue-yeti-usb-podcast-microphone-gsM2mArzHvURtV0zKWhgDp66.html) | 2026-12-22 | Brand new |
| `xbox-wireless-controller-carbon-black` | Xbox Wireless Controller | 230,000 | Jiji.co.tz seller, Ilala | TZ | [listing](https://jiji.co.tz/ilala/headphones-and-audio-equipment/xbox-wireless-controller-carbon-black-69orBooyISmjEw0mIFKTfC4A.html) | 2026-12-22 | New (mixed new/used on platform) |
| `sony-dualsense-edge` | DualSense Edge | 550,000 | Jiji.co.tz seller, Kinondoni (lowest of 550k / 590k / 680k) | TZ | [listing](https://jiji.co.tz/kinondoni/video-games-and-consoles/dualsense-edge-controller-fxqHJuxeV90aHCxmx8X12VXf.html) | 2026-12-22 | Brand new |
| `pxn-v9-gen2` | V9 Gen 2 | 500,000 | Pande Computers | TZ | [pandecomputers.co.tz](https://pandecomputers.co.tz) | 2026-12-22 | New, in stock (was 550,000) |
| `pxn-v900-gen2` | V900 Gen 2 | 350,000 | Jiji.co.tz — LUXETECH_FAST DELIVERY, Ilala | TZ | [listing](https://jiji.co.tz/ilala/video-games-and-consoles/pxn-v900-gen2-gaming-racing-steering-wheel-with-pedals-270deg-900deg-wired-fD6JY2bkoA0dVQvVpHuyytiZ.html) | 2026-12-22 | Brand new |
| `pxn-v99` | V99 force feedback set | 495,000 | Jiji.co.tz — gee store, Ilala (second TZ listing 570,000) | TZ | [listing](https://jiji.co.tz/ilala/video-games-and-consoles/pxn-v99-force-feedback-racing-wheel-bundle-vXLQOolzF1Z6GuKD3dnlvVcd.html) | 2026-12-22 | Brand new |

Jiji prices are seller asking prices and are negotiable on the platform. Shipping, customs and VAT
are excluded everywhere above.

## TZS evidence deliberately NOT used

| product | TZS seen | why rejected |
|---|---|---|
| HyperX Pulsefire Haste 2 | 35,000 (Jiji TZ, Morogoro) | implausibly low for the model; likely a clone listing |
| ASTRO A20 | 420,000 / 430,000 (Jiji TZ) | listings describe the A20 **Wireless**; our image is the blue/white PlayStation variant, so the match is unconfirmed |
| PXN V3 Pro | 220,000–450,000 (Jiji TZ, Shopflix) | product is `draft` in the catalogue, so nothing is displayed |
| Samsung portable SSD | 590,000 (Shopflix, T7 1TB, out of stock) | catalogue model unverified |
| Seagate portable HDD | 1,250,000 / 1,420,000 (Jiji TZ) | those are One Touch With Hub desktop units, not the 2.5" portable model pictured |

## Regional (Kenya, KSh) references — not displayed

Microless Kenya and Nairobi marketplaces, fetched 2026-12-22/23. Kept as a fallback anchor if the
owner sources from Kenya; **not** converted into TZS for display.

- Logitech G PRO X SUPERLIGHT 2 — KSh 19,000–31,000 (Jiji KE, several sellers)
- HyperX Pulsefire Haste 2 wired — KSh 4,999 (Daytech, Nairobi Central)
- Logitech G PRO X TKL RAPID — KSh 29,999 (Techbuyz, Nairobi Central)
- HyperX Alloy Origins Core — KSh 9,999 (Daytech)
- Logitech G PRO X 2 LIGHTSPEED — KSh 10,857 (Microless, model 981-001470)
- Razer Seiren V3 Chroma — KSh 12,506 (Microless, RZ19-05060100-R3M1)
- HyperX QuadCast 2 — KSh 15,611 black / 16,321 frost white (Microless)
- Elgato Wave:3 — KSh 27,674, white, original revision not MK.2 (Microless)
- FIFINE AM8 — KSh 7,800 without arm / 14,600 with arm (esgaming.co.ke)
- FIFINE K688 — KSh 8,338 (Microless); K688 + boom arm kit KSh 13,000, out of stock (esgaming)
- Razer Wolverine V3 Pro — KSh 23,027 (Microless). Jiji TZ only stocks Wolverine **V2** Pro
- 8BitDo Ultimate 2C — KSh 4,200 (ShufflePCs); GameSir G7 SE — KSh 5,145 (Microless)
- MOZA: R12 V2 base KSh 54,462 · R16 Ultra KSh 73,408 · R21 Ultra KSh 82,988 · ESX KSh 19,124 ·
  CS V2P KSh 46,088 · KS KSh 28,916 · GS V2P KSh 56,732 · Vision GS KSh 75,537 · FSR2 KSh 76,104 ·
  Porsche Mission R KSh 152,528 · Essenza SCV12 KSh 216,392 · SRP2 2-pedal KSh 26,787 / 3-pedal
  KSh 38,957 · CRP2 KSh 51,056 · mBooster set KSh 119,035 · SRP2 clutch KSh 8,125 · SRP Lite2 clutch
  KSh 12,737 · HGP KSh 21,465 · HBP KSh 18,059 · mounting plate KSh 5,996 · R3 PC bundle KSh 38,283 ·
  R3 Xbox bundle KSh 39,702 · R5 Pro bundle KSh 54,249 · R5 all-in-one KSh 110,000 (Jiji KE)

## International (USD) references — the wider reference pull

Amazon.com buy-box and 6 Sigma Sim Racing live store data, fetched 2026-12-22/23. Many of these
figures are now displayed and have their own provenance rows in the "verified USD" sections above;
the remainder are kept here as context and are **not** displayed.

- Amazon: Razer DeathAdder V3 Pro + HyperPolling dongle $139.99 (list $159.99, ASIN B0CQ715H98) ·
  SteelSeries Rival 5 $63.99 · Apex Pro Gen 3 $207.99 · Apex Pro TKL Gen 3 $203.99 black /
  $180.24 white · Razer Huntsman V3 Pro TKL $149.99
- 6 Sigma Sim Racing (USD): R9 V3 $249 · R12 V2 $339 · R16 Ultra $529 · R16S Ultra $649 ·
  R21 Ultra $639 · R25 Ultra $829 · ESX $129 · CS Pro $329 · CS V2P $229 · KS Pro $329 · KS $189 ·
  RS V2 $339 · GS V2P $339 · Vision GS $699 · FSR2 $599 · Mustang GTD $429 · Porsche Mission R
  $1,299 · Essenza SCV12 $1,299 · Revuelto $399 · TSW truck wheel $229 · R5 Pro Truck $499 ·
  SR-P $174.90 (out of stock) · SRP2 $194.90 · CRP2 $339 · mBooster pedal $759 · mBooster set $949 ·
  CRP2 clutch $99 · SRP2 clutch $45.90 · SRP Lite2 clutch $39 · HGP $149 · SGP $129 · HBP $99 ·
  CM2 dash $199 · table clamp $39 · mounting plate $25 · stalks $199 · haptic kit $39 ·
  quick release $49 · universal hub $39 · R3 PC $259 · R3 Xbox $319 · R5 Pro $369 · R5S Pro $469

## No TZS seller evidence found for these listings

All 83 published MOZA wheel-side listings (Jiji TZ returns only MOZA camera gimbals; MyDuka,
MyKariakoo, Pande Computers, Digitanza produced no rendered MOZA listings), plus: Razer DeathAdder V3
Pro standalone 1000 Hz, SteelSeries Rival 5, Logitech G PRO X TKL RAPID, HyperX Alloy Origins Core,
SteelSeries Apex Pro Gen 3, Apex Pro TKL Gen 3, Razer Huntsman V3 Pro TKL, HyperX Pulsefire Haste 2,
Razer Seiren V3 Chroma, HyperX QuadCast 2, FIFINE AM8, FIFINE K688, Elgato Wave:3, Kingston NV2,
WD Blue 2TB, UGREEN HDMI 2.1, Elgato Stream Deck 15-key, CORSAIR ST100 RGB, SanDisk Ultra Luxe.

Absence of TZS evidence does **not** mean these render as Contact for Price — most now carry a
verified USD figure with a converted TSh reference. Only the 15 items listed in the two "no verifiable
price" sections above still render as Contact for Price.

Blocked or non-rendering sources during the sweep: Jumia.co.ke (Cloudflare), uBuy.co.tz and
uBuy.ke (403), Shopflix search (JS-only), most MyDuka / MyKariakoo / Pande category pages.

## Known ambiguities that block a price even where one exists

- **SanDisk Ultra Luxe** — Mchongotz lists 16 GB TSh 25,000 · 64 GB TSh 50,000 · 128 GB TSh 70,000.
  The supplied image does not show a capacity, so no single price is defensible.
- **UGREEN HDMI 2.1** — Epic Computers lists 1 M TSh 19,000 and 3 M TSh 41,000. Cable length is not
  visible in the supplied image.
- **Logitech G PRO X SUPERLIGHT 2** — the TZ listing does not state a colour; our listing has both a
  white and a black variant.
