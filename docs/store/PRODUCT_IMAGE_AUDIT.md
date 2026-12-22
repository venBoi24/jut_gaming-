# Store product image audit

Historical snapshot; see [the final image audit](./MOZA_FINAL_IMAGE_AUDIT.md)
and [prepared image integration](./PREPARED_IMAGE_INTEGRATION.md) for later work.

Snapshot: 22 December 2026. Scope: all 135 catalogue records, including drafts,
and their Store presentation. The IDs below identify individual products in the
[catalogue](../../src/data/store/catalogue.ts).

## Findings

- **Suitable existing product images: none assigned.** All 87 published MOZA
  and three published PXN products, as well as all 45 drafts, lack an `image`
  field. For every product listed below: genuine assigned image **no**; exact
  model match **not assessable**; card/detail suitability **not assessable**;
  replacement **needed** before displaying a product image.
- All 90 public listings use the same deliberate generic placeholder. This is
  repeated placeholder artwork, not a duplicated product photograph. There are
  no assigned product image paths to be broken or duplicated; this does not
  establish that externally hosted research URLs work.
- The product detail page reuses the same single product card image or
  placeholder. There is currently **no separate gallery** to audit. Category
  choices are text and filters, not category thumbnails.
- The public assets include a generated racing-setup concept, branding and
  game artwork, not approved model-specific product photographs. The concept
  must not be presented as a genuine product photograph.
- The [MOZA image URL inventory](./MOZA_IMAGE_URL_INVENTORY.md) and other
  manufacturer URLs are research references, not approved Store images.
  Their exact model/variant match and commercial rights were not established
  for this audit. No manufacturer or retailer image was downloaded or added.
- No wrong assigned photograph was found because none is assigned. Research
  references and unassigned artwork remain questionable for product use until
  the owner verifies both identity and permission.

## Product-by-product inventory

Every ID in the following four lists has the same missing/not-assessable/needs
replacement result described above. Published products appear publicly; drafts
do not. Names and current product classifications are in the linked catalogue.

### Published MOZA (87)

- `moza-cm2-dash`, `moza-hbp-handbrake`, `moza-hma-profile-adapter-kit`, `moza-hma150`, `moza-universal-mounting-plate`
- `moza-table-clamp`, `moza-crp2-full-length-plate`, `moza-mbooster-extension-plate`, `moza-mbooster-base-plate`, `moza-brake-kit`
- `moza-crp2-inversion`, `moza-crp2-clutch`, `moza-phf-kit`, `moza-phf-module`, `moza-srp-clutch`, `moza-srp-lite-clutch`
- `moza-srp-lite-clutch-refurbished`, `moza-srp-lite2-brake-performance-kit`, `moza-srp-lite2-clutch-pedal`
- `moza-srp-lite2-throttle-clutch-performance-kit`, `moza-srp2-clutch`, `moza-srp2-rear-support-bracket`, `moza-srp-lite-kit`
- `moza-crp2-pedals`, `moza-mbooster-active-pedal`, `moza-mbooster-pedal-set`, `moza-srp-pedals`, `moza-srp2-pedals`
- `moza-active-shifter-knob`, `moza-multi-function-stalks`, `moza-active-shifter`, `moza-hgp-shifter`, `moza-sgp-shifter`
- `moza-esx-formula-mod`, `moza-esx-12inch-mod`, `moza-moza-qr`, `moza-paddles-add-on-kit`, `moza-universal-hub`
- `moza-lamborghini-essenza-scv12-wheel`, `moza-cs-pro-wheel`, `moza-cs-v2p-wheel`, `moza-esx-steering-wheel`
- `moza-ford-gtd-wheel`, `moza-fsr2-formula-wheel`, `moza-gs-v2p-gt-wheel`, `moza-ks-pro-wheel`, `moza-ks-gt-wheel`
- `moza-porsche-mission-r-wheel`, `moza-rs-v2-wheel`, `moza-vision-gs-wheel`, `moza-revuelto-sim-wheel`
- `moza-estop-switch`, `moza-extension-rod`, `moza-r12-wheelbase`, `moza-r16-ultra`, `moza-r16s-ultra`
- `moza-r21-ultra`, `moza-r25-ultra`, `moza-r9-wheelbase`, `moza-r16s-bundle`, `moza-r3-racing-bundle-pc`
- `moza-r3-racing-bundle-xbox`, `moza-r5-racing-bundle-refurbished`, `moza-r5-pro-bundle`, `moza-r5s-pro`
- `moza-r12-cs-bundle`, `moza-r12-v2-and-cs-v2p-with-srp2-bundle`, `moza-r12-fsr2-bundle`, `moza-r12-gs-bundle`
- `moza-r12-ks-bundle`, `moza-r12-v2-and-ks-with-srp2-bundle`, `moza-r12-rs-bundle`, `moza-r12-vgs-bundle`
- `moza-r21-ultra-fsr2-crp2-bundle`, `moza-r21-ultra-gs-v2p-crp2-bundle`, `moza-r21-ultra-rs-v2-crp2-bundle`
- `moza-r25-ultra-fsr2-crp2-bundle`, `moza-r25-ultra-gs-v2p-crp2-bundle`, `moza-r25-ultra-rs-v2-crp2-bundle`
- `moza-r9-cs-bundle`, `moza-r9-v3-and-cs-with-srp2-bundle`, `moza-r9-fsr2-bundle`, `moza-r9-gs-bundle`
- `moza-r9-ks-bundle`, `moza-r9-v3-and-ks-with-srp2-bundle`, `moza-r9-rs-bundle`, `moza-r9-vgs-bundle`

### Published PXN (3)

- `pxn-v99` — V99 force feedback set.
- `pxn-v9-gen2` — V9 Gen2 set with manual shifter.
- `pxn-v900-gen2` — V900 Gen2 set with shift paddles.

### Draft MOZA (13)

- `moza-r9-v1`, `moza-r9-v2`, `moza-r12-v1`, `moza-r16-v1`, `moza-r16-v2`, `moza-r21-v1`, `moza-r21-v2`
- `moza-fsr-wheel`, `moza-crp-pedals`, `moza-cm-dash`, `moza-es-wheel`, `moza-cs-v2-wheel`, `moza-srp-accessory-kit`

### Draft PXN (32)

- `pxn-gt-one`, `pxn-gt-one-ruby`, `pxn-w-cs-r2`, `pxn-w-ds-r2`, `pxn-w`, `pxn-w-v10f`, `pxn-w-as-f`
- `pxn-vd6-wheel-base`, `pxn-vd10`, `pxn-vd6-bundle`, `pxn-vd4-bundle`, `pxn-v10-ultra`, `pxn-v10-pro`
- `pxn-v12`, `pxn-v12-lite`, `pxn-v10`, `pxn-v9`, `pxn-v3-pro`, `pxn-v3-pro-0`, `pxn-v900`
- `pxn-pd-hm-pedals`, `pxn-pd-hm-clutch`, `pxn-vector-x`, `pxn-vector-x-clutch`, `pxn-a7`, `pxn-sf-sh`, `pxn-sf-u`
- `pxn-sf-smg`, `pxn-hb-s`, `pxn-cb1`, `pxn-a10`, `pxn-a11`

## Owner image priorities

1. Provide rights-cleared, exact-package photos for the three published PXN sets,
   including the V99 and V9 Gen2 shifters and the V900 Gen2 wheel and pedals.
2. Provide exact-generation images for all 87 published MOZA records. Prioritize
   complete bundles and wheel bases, then wheels, pedals, controls and accessories.
   Bundle images should show the correct included configuration; distinguish
   refurbished variants and generations rather than reusing a similar image.
3. Supply images for draft records only if they are later approved for publication.

For each product, provide a clear, correctly labelled hero view and, when a
gallery is supported, additional close-ups and package contents views. Recommend
at least 1600 × 1000 pixels (16:10) for the current card/detail image, with
adequate margins; the UI uses `object-contain`. Use optimized WebP or AVIF, or
high-quality JPEG for photographs; PNG is appropriate when transparency is
needed. Verify identity, bundle contents and commercial usage rights before
assignment. Descriptive alt text is required. Do not substitute generic concepts
or another model's photograph.
