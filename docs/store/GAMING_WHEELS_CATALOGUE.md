# Gaming Wheels catalogue research

Historical research snapshot; catalogue counts and image assignments have since
changed. See [the final image audit](./MOZA_FINAL_IMAGE_AUDIT.md) and
[platform report](./PLATFORM_COMPATIBILITY_REPORT.md) for later findings.

Research reviewed 22 December 2026. This is a product guide, not a stock list.
The [public catalogue data](../../src/data/store/catalogue.ts) contains PXN records,
and the [price-free MOZA data](../../src/data/store/moza-products.json) contains
the MOZA product names, classifications and individual official source pages.
These files are the item-by-item catalogue; neither imports the earlier price research.

## Coverage

Gaming Wheels includes 87 published MOZA listings and three owner-approved PXN
sets: V99, V9 Gen2 and V900 Gen2. The other 32 PXN records remain drafts.
Publication is not proof of local availability; see the
[PXN Tanzania research](./PXN_TANZANIA_MARKET_RESEARCH.md).
Thirteen additional MOZA reference records are drafts and do not appear in
the public Store; their identities are verified but details and availability
remain incomplete. The other seven Store categories are placeholders for later work.
Neither brand's full catalogue or hidden variants have been verified.
See the [MOZA research audit](./MOZA_COMPLETE_RESEARCH_AUDIT.md)
for the eight-category matrix, source review, component evidence and open questions.

Owner-controlled `ownerProductSettings` in `src/data/store/catalogue.ts` uses
stable product IDs to set an optional JUT `sellingPriceTZS`, an image with
verified identity and confirmed usage rights, or a `publicationStatus`.
Leave fields absent until approved; manufacturer prices and research gallery
URLs must not be used as defaults. Review draft lifecycle, exact model details,
availability and source evidence before choosing to publish a draft.

| MOZA classification | Listings |
| --- | ---: |
| Wheel Bases | 6 |
| Steering Wheels | 13 |
| Pedals | 5 |
| Shifters | 3 |
| Handbrakes | 1 |
| Digital Dashes | 1 |
| Mounts and Clamps | 2 |
| Pedal Accessories | 17 |
| Steering Wheel Accessories | 5 |
| Wheel Base Accessories | 2 |
| Racing Controls and Accessories | 2 |
| Motion Systems | 2 |
| Racing Bundles | 28 |

The [existing MOZA research](./MOZA_IMAGE_URL_INVENTORY.md) documents the 87
individual product pages, the 347 retained gallery references and unresolved coverage.
It also retains historical manufacturer prices and conversion research; those
fields are **not** imported into the Store or used for selling prices.

| PXN classification | Existing records, including drafts |
| --- | ---: |
| Wheel Bases | 2 |
| Steering Wheels | 5 |
| Steering Wheel Accessories | 2 |
| Racing Wheels | 10 |
| Racing Bundles | 4 |
| Pedals | 2 |
| Pedal Accessories | 2 |
| Shifters | 4 |
| Handbrakes | 1 |
| Mounts and Clamps | 2 |
| Racing Controls and Accessories | 1 |

PXN research inspected the official [racing-wheel listing](https://www.e-pxn.com/products/racing-wheel),
[second listing page](https://www.e-pxn.com/products/racing-wheel?page=1),
[third listing page](https://www.e-pxn.com/products/racing-wheel?page=2),
individual product pages linked in the data, and the official
[wheel base](https://shop.e-pxn.com/collections/wheel-bases),
[steering wheel](https://shop.e-pxn.com/collections/steering-wheels),
[direct drive](https://shop.e-pxn.com/collections/direct-drive),
[pedal](https://shop.e-pxn.com/collections/pedals) and
[racing accessories](https://shop.e-pxn.com/collections/pxn-racing-wheel-accessories)
collections. A further listing page was empty. PXN's collection cards and
product pages do not establish completeness or JUT availability.

PXN A9, Z D1 and A3 appear in the official racing listing but are not included
until their product type and compatibility can be independently established.
The Z9 and other model-specific clamps, V9 gear lever, extra
VD bundle editions and GT ONE bundle listings were discovered in shop collections
but have not yet been individually inspected; they remain outstanding.
The Vector X listing describes two- and three-pedal choices and a separate
clutch, but individual selectable variants and regional configurations need
further review. The V3 PRO colour listings have separate official pages;
their exact variant relationships require confirmation.

## Specifications and compatibility

Selected MOZA specifications were checked again against the linked R9 V3,
R12 V2, HGP, SRP2 and R3 Xbox product pages. Unrecorded connectivity,
force feedback or vibration, pedal and shifter
configuration, supported platforms and component compatibility are **not
verified**. An empty specification list does not imply absence of a feature.
In particular, MOZA's prior research verified product identities and galleries,
not a comprehensive specification or compatibility sheet. Verify all MOZA
wheel/base/pedal combinations and bundle contents on the individual pages.

PXN's [pedal collection](https://shop.e-pxn.com/collections/pedals) distinguishes
the two-pedal PD HM from its separate clutch, and says Vector X connects to a PC
through its control box rather than directly to a wheel base. The
[V10 Ultra page](https://shop.e-pxn.com/products/pxn-v10ultra-racing-steering-wheel)
describes the V10 Pro's three-pedal configuration, the Ultra's two pedals,
and specific A7 and clutch connection conditions. The
[GT ONE page](https://us.e-pxn.com/products/pxn-gt-one-steering-wheel) documents
VD/V12 use and explicitly excludes V10 Pro and Ultra. The
[A7 page](https://shop.e-pxn.com/products/pxn-a7-gaming-gear-shifter-6-1-shift-lever)
distinguishes PC USB from supported wheel connections on consoles. Do not infer
that a separate shifter or any other accessory works with every wheel, game,
or platform; game-specific support and adapter/controller requirements need
confirmation. Manufacturer page platform lists may not explain every restriction.

## Image research and owner handoff

No product image is currently approved for display: identity and commercial
usage permission have not both been verified. All 90 published listings therefore use
a placeholder. No image was downloaded, generated, embedded or hotlinked.
The MOZA source URLs and verification limitations are preserved in the prior
research. PXN official pages also expose images, for example:

- [GT ONE page image reference](https://us.e-pxn.com/cdn/shop/files/bae35e32a2a2bfd6714a4894a4e7dfb5.png?v=1775725515&width=1206)
- [V10 Ultra page image reference](https://shop.e-pxn.com/cdn/shop/files/1_f213145d-b8d5-4f00-9584-75eaa5daac77.png?v=1793932056&width=1206)
- [SF SH page image reference](https://www.e-pxn.com/sites/pxn/files/styles/spec/public/product/images/006.jpg?itok=TJ_NST6Z)

These are research references only; visual product/variant identity and rights
are **NOT VERIFIED**. Other PXN pages linked in the catalogue contain image
references. See the [product image audit](./PRODUCT_IMAGE_AUDIT.md) for the
catalogue-wide inventory and the current Store image presentation.

To add an image later, first verify its product/variant identity and document
commercial permission. Then add an `image` object with the approved `src`,
descriptive `alt`, `identity: 'verified'` and `rights: 'confirmed'` to that
product's catalogue record. Failed image loads also fall back to the placeholder.
Only JUT may supply a `sellingPriceTZS`; an absent value displays
“Contact for Price”. Never use a manufacturer price or conversion as a fallback.
