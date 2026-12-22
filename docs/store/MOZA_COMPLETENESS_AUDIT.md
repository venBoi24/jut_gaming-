# MOZA Racing completeness audit

Historical snapshot: the later [consolidated research audit](./MOZA_COMPLETE_RESEARCH_AUDIT.md)
records subsequent findings, including 13 unpublished reference records and
the successful retry of 29 previously rate-limited pages. Its racing-only
comparison excludes two of the 87 original listings.

Reviewed 22 December 2026. **PARTIALLY COMPLETE.** At the time of this snapshot
the Store contained 87 listings in the 21 December research: 59
individual products and 28 bundles, including two refurbished listings.
They are product listings, not 87 distinct base models. No new in-scope
individual listing was confirmed missing in the collections reviewed below;
that is not proof that no other products, regional listings or variants exist.

The product-by-product follow-up below is **not finished**: all six recorded
wheel bases and selected related products and bundles were checked, but most
other records have not yet had their box contents and relationships audited.
The status assigned to a listing is not a manufacturer stock status.

## Completeness matrix

“Found” means distinct official product pages found in the prior research and
assigned to this Store category, including refurbished listings. It is not a
count of available inventory or a claim that all 87 pages were rechecked today.
“Missing” is confirmed missing from the Store; unknown remaining coverage is
not counted as zero.

| Category | Official products found | Already catalogued | Confirmed missing | Verification status |
| --- | ---: | ---: | ---: | --- |
| Wheel Bases | 6 | 6 | 0 identified; unknown overall | Partial: separate R3/R5 offers not established |
| Steering Wheels | 13 | 13 | 0 identified; unknown overall | Partial: variants and regions unverified |
| Pedals | 5 | 5 | 0 identified; unknown overall | Partial: clutch add-ons classified as accessories |
| Shifters | 3 | 3 | 0 identified; unknown overall | Partial: active knob classified as accessory |
| Handbrakes | 1 | 1 | 0 identified; unknown overall | Partial: other listings unverified |
| Dashboards | 1 | 1 | 0 identified; unknown overall | Partial: other listings unverified |
| Accessories | 30 | 30 | 0 identified; unknown overall | Partial: mixed-use scope, variants and compatibility |
| Bundles | 28 | 28 | 0 identified; unknown overall | Partial: contents and regional variants |

The [price-free catalogue](../../src/data/store/moza-products.json) lists every
record with its individual manufacturer URL and original subcategory.
The [previous image inventory](./MOZA_IMAGE_URL_INVENTORY.md) and its
[research dataset](../../src/data/store/moza-image-urls.json) preserve the
individual page and gallery evidence, 28 collection checks, exclusions and
historical research. Those historical manufacturer prices and conversions are
not public Store data. Duplicate collection appearances are counted once by
product URL; refurbished items and genuinely different bundle pages are separate.

## Official pages reviewed

This review checked the two-page
[collection index](https://mozaracing.com/collections), the
[wheel bases](https://mozaracing.com/collections/wheel-bases),
[steering wheels](https://mozaracing.com/collections/steering-wheel),
[pedals](https://mozaracing.com/collections/pedals),
[shifters](https://mozaracing.com/collections/shifters),
[handbrakes](https://mozaracing.com/collections/handbrakes),
[dashboards](https://mozaracing.com/collections/digital-dashes-1),
[racing accessories](https://mozaracing.com/collections/racing-accessories),
[pedal accessories](https://mozaracing.com/collections/pedal-accessories),
[wheel-base accessories](https://mozaracing.com/collections/wheel-base-accessories),
[wheel accessories](https://mozaracing.com/collections/steering-wheel-accessories),
[bundles](https://mozaracing.com/collections/racing-bundles) and its
[second page](https://mozaracing.com/collections/racing-bundles?page=2),
[R3](https://mozaracing.com/collections/r3-bundles),
[R5](https://mozaracing.com/collections/r5-bundles) and
[refurbished](https://mozaracing.com/collections/refurbished) collections,
plus both pages of the mixed accessories collection and the 2025 Fall Release.
The prior audit covers additional racing collections. The current review did not
repeat every prior product page, fully audit the mixed seasonal shop, or verify
all regional versions and variants. Collection filters, pagination and
recommendations do not establish exhaustive coverage.

The current wheel-base collection lists R9 V3, R12 V2, R16 Ultra, R16S Ultra,
R21 Ultra and R25 Ultra. R3 and R5 bases are documented as components of
specific racing bundles, not as verified standalone offers in that collection.
The R3 PC and Xbox listings and R5 Pro, R5S Pro and refurbished R5 listings are
distinct bundle records. No discontinuation statement was verified; absence
from a collection does not establish discontinuation. Manufacturer stock is
separate from JUT availability: the
[R16S bundle page](https://mozaracing.com/products/r16s-bundle) showed
“Notify Me” during review; the
[R16S base page](https://mozaracing.com/products/r16s-ultra) stated expected
shipping in mid to late January 2027. Regional availability remains unverified.

No other confirmed missing in-scope product
was established; unreviewed pages, missing accessories and variants remain
unknown rather than being represented as confirmed.

## Component evidence and unresolved issues

Store details distinguish confirmed box contents from optional, separately
purchased accessories. Partial component lists are explicitly marked incomplete;
unresearched details say not verified rather than suggesting no compatibility.
Specific evidence includes:

- [R3 PC](https://mozaracing.com/products/r3-racing-bundle-pc) and
  [R3 Xbox](https://mozaracing.com/products/r3-racing-bundle-xbox) include
  different wheels; both list R3 base, SR-P Lite pedals and a clamp.
- [R5 Pro](https://mozaracing.com/products/r5-pro-bundle) includes ES Lite,
  SRP Lite2 throttle/brake and a clamp; the SRP Lite2 clutch is optional.
  [R5S Pro](https://mozaracing.com/products/r5s-pro) instead lists ES Pro.
- [R9 V3 + CS V2P](https://mozaracing.com/products/r9-cs-bundle) lists the
  base and wheel in its box; the clamp is optional.
  [R9 V3 + CS V2P + SRP2](https://mozaracing.com/products/r9-v3-and-cs-with-srp2-bundle)
  identifies these three core components but a full box list was not found.
- [SRP2 clutch](https://mozaracing.com/products/srp2-clutch) says it is
  incompatible with R3/R5 simulator series.
  [SRP Lite2 clutch](https://mozaracing.com/products/srp-lite2-clutch-pedal)
  says it is incompatible with SRP2.
- [R16S base](https://mozaracing.com/products/r16s-ultra) requires the
  separately purchased ESX for Xbox; PlayStation game and peripheral support
  has restrictions. Its product page states 18 Nm peak, while the
  [wheel-base collection](https://mozaracing.com/collections/wheel-bases)
  displays 16 Nm. The Store omits the conflicting torque until MOZA clarifies.

Most of the 87 listings still need exact box inventories, optional accessory
relationships, game-specific and regional compatibility, model variants and
manufacturer availability rechecked. Only confirmed relations are linked;
the absence of a link is not evidence that a combination is incompatible.
PXN remains in the same model and detail-page architecture; its component and
compatibility relationships require a subsequent source-by-source audit.

Images remain rights- and identity-unverified, so no manufacturer image URLs
are used in the Store. Owners may provide approved images and JUT prices using
the existing fields; source prices must never be copied into public data.

## Product-by-product follow-up, 22 December 2026

Status definitions: **COMPLETE** requires every relevant box item, model-specific
relationship, connection, platform and applicable bundle to be verified;
**PARTIALLY COMPLETE** has some verified details and material open questions;
**INCOMPLETE** has major details not yet checked; **DISCONTINUED** requires an
official discontinuation statement. No listed model satisfies COMPLETE or
DISCONTINUED on the evidence checked here. Lists below use the exact catalogue
records; model-specific official URLs are in the linked price-free data.

### Wheel-base model matrix

“Box” means the manufacturer's listed box items were compared, not that physical
retail boxes or regional variants were inspected. Compatibility is explicitly
partial; ports alone do not prove compatibility with a specific peripheral.

| Model and status | Product verified | Included items verified | Compatibility verified | Accessories checked | Bundles checked | Remaining gaps |
| --- | --- | --- | --- | --- | --- | --- |
| [R9 V3](https://mozaracing.com/products/r9-wheelbase) — PARTIALLY COMPLETE | 9 Nm peak; 21-bit | Base, supply, USB cable, toolkit, manual, warranty | PC; Xbox requires ESX. Chart verifies named wheel, pedal, CM2, HGP, SGP and HBP combinations | Table clamp and E-stop; ESX required for Xbox only | Eight R9 racing listings, including two SRP2 sets | Other wheels, pedals, game-specific console and mounting conditions; full contents of most bundles |
| [R12 V2](https://mozaracing.com/products/r12-wheelbase) — PARTIALLY COMPLETE | 12 Nm peak; 21-bit | Base, adapter, data cable, toolkit, manual, warranty | PC; Xbox requires ESX. Chart verifies named wheel, pedal, CM2, HGP, SGP and HBP combinations | Table clamp and E-stop; ESX required for Xbox only | Eight R12 racing listings, including two SRP2 sets | Other wheels, pedals, game-specific console and mounting conditions; full contents of most bundles |
| [R16 Ultra](https://mozaracing.com/products/r16-ultra) — PARTIALLY COMPLETE | Direct drive; 21-bit; torque conflict below | Base, adapter, power cord, data cord, bolt kit | PC; Xbox requires ESX; no official PlayStation support per product FAQ | ESX required for Xbox; other model-specific accessories unverified | No R16 Ultra bundle found in reviewed racing listings | Current chart does not list this exact Ultra model; named wheel/pedal/shifter/handbrake/dash relationships, mounting hardware, torque and bundles remain open |
| [R16S Ultra](https://mozaracing.com/products/r16s-ultra) — PARTIALLY COMPLETE | Direct drive; 21-bit; torque conflict below | Base, adapter, power cord, data cord, bolt kit, sticker | PS4/PS5 and PC; Xbox requires ESX. GT7 permits listed MOZA peripherals directly attached, with limitations | ESX required for Xbox | R16S simulator: base and ES Pro wheel; full box unverified | Specific model/game compatibility, dashboard telemetry, active-pedal effects, mounting hardware and torque |
| [R21 Ultra](https://mozaracing.com/products/r21-ultra) — PARTIALLY COMPLETE | Direct drive; 21-bit; torque conflict below | Base, adapter, power cord, data cord, bolt kit; manual/warranty discrepancy below | PC; Xbox requires ESX. Chart verifies named wheel, pedal, CM2, HGP, SGP and HBP combinations | E-stop; ESX required for Xbox; adjustable mounting bracket mentioned but exact product unverified | Three R21 Ultra/CRP2 bundles | Other named peripherals and game/console limitations; complete box inventories and torque |
| [R25 Ultra](https://mozaracing.com/products/r25-ultra) — PARTIALLY COMPLETE | Direct drive; 21-bit; torque sensor; torque conflict below | Base, adapter, power cord, data cord, bolt kit; manual/warranty discrepancy below | PC; Xbox requires ESX. Chart verifies named wheel, pedal, CM2, HGP, SGP and HBP combinations | E-stop; ESX required for Xbox; adjustable mounting bracket mentioned but exact product unverified | Three R25 Ultra/CRP2 bundles | Other named peripherals and game/console limitations; complete box inventories and torque |

The official [compatibility chart](https://support.mozaracing.com/en/support/solutions/articles/70000645133-moza-racing-products-compatibility)
explicitly lists R9 V2/V3, R12 V1/V2, R21 Ultra and R25 Ultra. It confirms
direct connection of KS, KS Pro, CS V2P, CS Pro, RS V2, GS V2P, Vision GS,
FSR2, Essenza SCV12 and Mission R wheels; SR-P and CRP2 pedals; CM2; HGP;
SGP; HBP; and E-stop. Its R16 V1/V2 column is **not** evidence for R16 Ultra.
Its introduction explicitly excludes R16S pending a separate article. Do not
infer that omitted newer models are unsupported: the chart's general claim
about omitted products conflicts with its own exception for newer PS models.
The [R16S page](https://mozaracing.com/products/r16s-ultra) separately
documents GT7 support for HGP, SGP and HBP when directly connected; supported
wired wheels and pedals have game-specific restrictions. The
[wheel-base collection](https://mozaracing.com/collections/wheel-bases)
documents the separately purchased ESX requirement for Xbox on all six bases.
Other named relationships remain UNVERIFIED, not absent.

The 21 newly linked bundles show only their manufacturer-described core
components, not a complete box inventory. The other previously linked R9
bundles retain their earlier details. The R16S bundle description does not
confirm every cable or accessory. The R3 and R5 bases remain included components
of separately catalogued bundles; no verified separate current offer was found.

### Remaining individual model statuses

These are per-record status assignments, not a claim that every manufacturer's
page was re-audited for components in this follow-up. For every **INCOMPLETE**
record below, included items, required and optional accessories, compatible
products, containing bundles and platform/connection limitations remain
UNVERIFIED unless specifically recorded in the Store or cited above.

**Steering Wheels (13):**

- **PARTIALLY COMPLETE:** ESX (box and ES/ESX wheel mods checked; compatible
  base and game conditions remain).
- **INCOMPLETE:** Essenza SCV12; CS Pro; CS V2P; Ford Mustang GTD; FSR2;
  GS V2P; KS Pro; KS; Porsche Mission R; RS V2; Vision GS; Revuelto.
  The chart establishes some base relationships but not complete box contents,
  optional extras, regional variants or every containing bundle.

**Pedals (5):**

- **PARTIALLY COMPLETE:** SR-P (box and SR-P clutch); SRP2 (box, clutch and
  rear bracket); CRP2 (box, clutch and inversion kit); mBooster Pedal Set
  (core listed contents and power supply, not a complete box audit).
- **INCOMPLETE:** mBooster Active Pedal (standalone box and connection
  requirements need individual verification).

**Shifters (3):** **PARTIALLY COMPLETE:** HGP and SGP (box and connection
descriptions checked). **INCOMPLETE:** Active Shifter (box, required equipment
and exact compatibility not checked).

**Handbrakes (1):** **PARTIALLY COMPLETE:** HBP (box, PC connection and
mounting description checked; compatible bases and console setup need more
model-specific checking).

**Dashboards (1):** **PARTIALLY COMPLETE:** CM2 (screen specifications and
chart connections checked; box and detailed telemetry limitations unverified).

**Accessories (30):**

- **PARTIALLY COMPLETE:** Table Clamp; CRP2 Inversion Kit; CRP2 Load Cell
  Clutch Pedal; SRP Lite2 Clutch Pedal; SRP2 Clutch Pedal; SRP2 Rear Support
  Bracket. Their full compatible models and/or exact boxes still need review.
- **INCOMPLETE — mounts, wheel-base and motion:** Universal Mounting Plate;
  E-Stop Switch; Base Extension Rod; HMA Profile Adapter Kit; HMA150 Haptic
  Motion System.
- **INCOMPLETE — steering-wheel accessories:** Formula Wheel Mod for ES,
  ES Lite & ESX; 12-inch Round Wheel Mod for ES Series; 70mm Quick Release
  Adapter; Paddles Add-on Kit; Universal Hub Kit.
- **INCOMPLETE — pedal accessories:** CRP2 Full Length Throttle Replacement
  Plate; mBooster Base Extension Plate; mBooster Base Plate; Brake Tuning Kit;
  Pedal Haptic Feedback Kit; PHF Pedal Haptic Feedback Module; SR-P Clutch;
  SR-P Lite Clutch; SR-P Lite Clutch (Refurbished); SRP Lite2 Brake Performance
  Kit; SRP Lite2 Throttle/Clutch Performance Kit; Performance Kit for SR-P Lite.
- **INCOMPLETE — other racing accessories:** Active Shifter Knob;
  Multi-function Stalks.

**Racing bundles (28):**

- **PARTIALLY COMPLETE:** R16S Ultra Racing Simulator; R3 PC; R3 Xbox & PC;
  R5 Pro; R5S Pro; R12 V2 with CS V2P, CS V2P/SRP2, FSR2, GS V2P, KS,
  KS/SRP2, RS V2 and Vision GS; R9 V3 with CS V2P, CS V2P/SRP2, FSR2,
  GS V2P, KS, KS/SRP2, RS V2 and Vision GS; R21 Ultra with FSR2/CRP2,
  GS V2P/CRP2 and RS V2/CRP2; R25 Ultra with FSR2/CRP2, GS V2P/CRP2
  and RS V2/CRP2. Core product identities are verified; complete box lists,
  options and/or game limitations remain open for many.
- **INCOMPLETE:** R5 Bundle (Refurbished): the exact refurbished box and
  configuration were not rechecked in this follow-up.

### Conflicts, missing evidence and next actions

- **R16S Ultra torque:** [collection](https://mozaracing.com/collections/wheel-bases)
  says 16 Nm peak; [product](https://mozaracing.com/products/r16s-ultra)
  and [support](https://support.mozaracing.com/en/support/solutions/articles/70000689354)
  say 18 Nm peak. Ask MOZA to resolve before publishing a value.
- **R16 Ultra torque:** the same collection says 16 Nm peak; the
  [product page](https://mozaracing.com/products/r16-ultra) says 18 Nm
  sustained and maximum, but its FAQ question and mounting advice mention
  16 Nm. Do not equate peak and sustained values or choose one silently.
- **R21 Ultra torque:** the [base page](https://mozaracing.com/products/r21-ultra)
  says 23 Nm sustained; [FSR2 bundle](https://mozaracing.com/products/r21-ultra-fsr2-crp2-bundle),
  [GS V2P bundle](https://mozaracing.com/products/r21-ultra-gs-v2p-crp2-bundle)
  and [RS V2 bundle](https://mozaracing.com/products/r21-ultra-rs-v2-crp2-bundle)
  each say 21 Nm sustained.
- **R25 Ultra torque:** the [base page](https://mozaracing.com/products/r25-ultra)
  says 27 Nm sustained; [FSR2 bundle](https://mozaracing.com/products/r25-ultra-fsr2-crp2-bundle),
  [GS V2P bundle](https://mozaracing.com/products/r25-ultra-gs-v2p-crp2-bundle)
  and [RS V2 bundle](https://mozaracing.com/products/r25-ultra-rs-v2-crp2-bundle)
  each say 25 Nm sustained. The Store omits disputed torque values for all
  four models.
- **R9/R12 force-feedback algorithm:** the
  [collection](https://mozaracing.com/collections/wheel-bases) says NexGen 5.0,
  while the [R9](https://mozaracing.com/products/r9-wheelbase) and
  [R12](https://mozaracing.com/products/r12-wheelbase) product pages say 4.0.
  Firmware/revision applicability is unverified.
- **CRP2 brake settings:** the [pedal page](https://mozaracing.com/products/crp2-pedals)
  says 115 standard adjustments in specifications but 125 in its FAQ. Neither
  number is published in the Store.
- **R21/R25 box:** their respective product specs list a manual and warranty
  card, but the explicit “WHAT'S INBOX” lists omit both. The Store lists only
  the five common explicit items and marks the box list partial.
- **Extension rod:** its [product page](https://mozaracing.com/products/extension-rod)
  lists different compatible base families in its description and FAQ, and
  its box list describes a mounting bracket rather than the rod. Exact Ultra
  revisions and box contents need manufacturer clarification. The
  [table clamp](https://mozaracing.com/products/table-clamp) names R5/R9/R12,
  while a material-strength claim mentions R21; that does not confirm R21 fit.
- **mBooster connections:** the [pedal-set FAQ](https://mozaracing.com/products/mbooster-pedal-set)
  describes individual PC connections but also says it connects to MOZA bases.
  Verify the exact adapter, platform and simultaneous-connection requirements.
- **Historical snapshot of missing models:** the official
  [chart](https://support.mozaracing.com/en/support/solutions/articles/70000645133-moza-racing-products-compatibility)
  names FSR Wheel, CRP Pedals and CM Dash as EOL; they were not Store
  records at the time. EOL is recorded as such, not independently asserted to mean a
  verified formal discontinuation. R9 V2, R12 V1, and older R16/R21 revisions
  appear in that chart but standalone offers and regional histories are
  unverified. Do not add them as current products without individual evidence.
- The [SR-P pedal page](https://mozaracing.com/products/srp-pedals) mentions an
  SR-P Accessory Kit absent at the time; no current individual official
  listing was established. The CRP2 page's performance-kit link redirected to
  an unavailable page. These are unresolved leads, not verified new products.
- The existing [image research](./MOZA_IMAGE_URL_INVENTORY.md) addresses prior
  product-page and gallery discovery, not this component audit. Complete the
  individual INCOMPLETE rows, all bundle box inventories, cables, regional
  options and platform-specific compatibility before claiming completeness.
  Escalate conflicting specifications to MOZA; owner-supplied prices and
  approved imagery remain pending.
