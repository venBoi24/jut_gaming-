# MOZA research audit

Historical research snapshot; later catalogue cleanup and specification updates
are recorded in [the final image audit](./MOZA_FINAL_IMAGE_AUDIT.md) and
[specification report](./MOZA_SPECIFICATIONS_VERIFICATION_REPORT.md).

## Racing-only comparison update: 22 December 2026

**Result: not complete.** The current Store cannot be said to contain every
discoverable racing model, generation and accessory. The 27 collection API
comparisons listed below yielded **85 distinct racing listings**, all already
represented by the Store: 57 individual listings and 28 bundles. Collection
membership is not proof of exhaustive historic, regional or variant coverage.
Two other existing Store records are outside this comparison's scope.

The first individual-page attempt returned HTTP 200 for 56 URLs and HTTP 429
for 29. A sequential retry, with four seconds between requests and stop-on-error,
returned HTTP 200 for all 29. Thus all 85 have responded successfully at least
once, but HTTP 200 and automated heading detection are not a full manual
reconciliation of specifications, variants, contents or compatibility. No rate
limit was circumvented.

### Official identities added as unpublished research records

The following are independently identifiable from official support, but their
individual current offers, precise revisions, complete specifications and
availability are not established. Thirteen identities have been added as
**draft** records; they do not appear in the public Store and do not claim
availability. Their individual missing fields are listed below:

- **R9 V1** and **R9 V2** wheel bases: MOZA
  [distinguishes all three R9 generations](https://support.mozaracing.com/en/support/solutions/articles/70000640363-what-s-the-difference-between-the-r9-v1-v2-and-v3-).
  V1 does not support the ES wheel; V2 does. The Store's R9 record is V3 only.
- **R12 V1, R16 V1/V2 and R21 V1/V2:** the official
  [compatibility chart](https://support.mozaracing.com/en/support/solutions/articles/70000645133-moza-racing-products-compatibility)
  identifies these generations, with date restrictions for some older bases.
  Their exact historical product boxes and current availability remain open.
- **FSR Wheel, original CRP Pedals and CM Dash:** the same chart marks these
  end-of-life; the current FSR2, CRP2 and CM2 records are different models.
  Their complete individual records and availability remain unverified.
- **ES Wheel and CS V2 Wheel:** the chart identifies these separately from
  the current ESX and CS V2P. ES-family wheels occur as components in some
  bundles, but exact standalone offers and generation histories need checking.
- **SR-P Accessory Kit:** the official
  [pedal compatibility guide](https://support.mozaracing.com/en/support/solutions/articles/70000645179-sr-p-sr-p-lite-pedals-compatibility)
  identifies the kit for SR-P, not SR-P Lite. Its current standalone page,
  exact contents and availability remain unverified.
- **Front Mount Bracket and Side Mount Bracket L/R** remain unrecorded as
  separate products: MOZA's
  [accessory manual index](https://support.mozaracing.com/en/support/solutions/articles/70000684150-racing-accessories-user-manual-tutorial)
  identifies these by name. Exact model fit, whether the sides are separate
  offers, package contents and current listing status remain unverified.

No missing current racing listing was found in the collections examined; that
does not make the above historical models or accessories duplicates of newer
Store records, nor does it mean there are no other missing products.

### Newly supported Store details

The accessible manufacturer product pages list box items for CS Pro, CS V2P,
FSR2, GS V2P, KS, KS Pro, Essenza SCV12, Porsche Mission R, Revuelto, RS V2,
Vision GS, PHF Pedal Haptic Feedback Kit and Universal Mounting Plate. These
are now recorded as **partial** box lists in the Store. Product-page URLs are
in the inventory below; no full physical-box or regional verification is
implied.

MOZA's [R5S Pro support](https://support.mozaracing.com/en/support/solutions/articles/70000689353)
explicitly names 13 separately purchased racing replacement wheels compatible
with its included base. Those Store relationships now cite that article.
MOZA states that the PlayStation licence applies to the original bundle, not
individual replacement wheels; game and platform features vary.

### Sources checked and open work

The collection API was checked for: `clutches`, `digital-dashes-1`,
`gt-formula`, `handbrakes`, `officially-licensed`, `pedal-accessories`,
`pedals`, `r12-bundles`, `r21-bundles`, `r25-bundles`, `r3-bundles`,
`r5-bundles`, `r9-bundles`, `racing-accessories`, `racing-bundles`,
`racing-simulator-home`, `refurbished`, `shifters`, `sim-controls`,
`steering-wheel`, `steering-wheel-accessories`, `throttle-brakes`,
`touring-rally`, `upgrade-kits`, `wheel-base-accessories`, `wheel-bases`
and `racing-series`. Each source uses
`https://mozaracing.com/collections/<name>/products.json?limit=250&page=1`;
all returned fewer than 250 entries, so no additional API page was required.
Other store filters, regions, hidden listings and unlisted variants remain
unexamined.

Official support examined: the
[compatibility chart](https://support.mozaracing.com/en/support/solutions/articles/70000645133-moza-racing-products-compatibility),
[wheel-base FAQ](https://support.mozaracing.com/en/support/solutions/articles/70000627811-wheel-base-faqs),
[R9 generation comparison](https://support.mozaracing.com/en/support/solutions/articles/70000640363-what-s-the-difference-between-the-r9-v1-v2-and-v3-),
[R5S Pro support](https://support.mozaracing.com/en/support/solutions/articles/70000689353),
and [pedal compatibility](https://support.mozaracing.com/en/support/solutions/articles/70000645179-sr-p-sr-p-lite-pedals-compatibility);
manual indexes for [bases](https://support.mozaracing.com/en/support/solutions/articles/70000627792-wheel-base-user-manual-tutorial),
[wheels](https://support.mozaracing.com/en/support/solutions/articles/70000627801-steering-wheel-user-manual-tutorial),
[pedals](https://support.mozaracing.com/en/support/solutions/articles/70000627852-pedals-user-manual-tutorials),
[shifters and handbrakes](https://support.mozaracing.com/en/support/solutions/articles/70000684149-shifters-handbrakes-user-manual-tutorial)
and [accessories](https://support.mozaracing.com/en/support/solutions/articles/70000684150-racing-accessories-user-manual-tutorial).
Indexes were read; the linked PDFs were not individually inspected. Notably,
the base index labels an R9 V2 link with an R9 V3 PDF filename, so it is not
sufficient evidence of V2-specific contents.

Remaining work includes full review of all 85 accessible pages, every variant
and box, exact bundle contents and generation,
all cross-component relationships and relevant manual PDFs. The documented
R16/R16S/R21/R25 torque and other conflicts below remain unresolved. The
chart's older R16 column must not be applied to R16 Ultra, and GT7-specific
R16S support must not be generalized to all games. No missing bundle was
confirmed in the checked collections; completeness of their contents remains
unverified.

Research snapshot: 22 December 2026. **Completion criteria NOT MET.** This is
the current consolidated status, not a claim that the official ecosystem has
been exhaustively searched. The earlier
[product-by-product audit](./MOZA_COMPLETENESS_AUDIT.md) and
[image inventory](./MOZA_IMAGE_URL_INVENTORY.md) retain racing research
evidence; the latter contains historical prices and is research-only.

## Follow-up: historical models, source conflicts and recovered bundles

The 13 draft records below are identities, not validated complete retail
products. None is claimed to be in stock or discontinued. "EOL" reproduces
MOZA's chart wording; "historical" means an earlier generation, not a formal
discontinuation statement. Availability for the ES, CS V2 and SR-P kit is
unverified. Product-specific specifications and links were recorded only
where the named source supports them.

| Model | Evidence and verified distinction | Unresolved |
| --- | --- | --- |
| R9 V1 | [Generation comparison](https://support.mozaracing.com/en/support/solutions/articles/70000640363-what-s-the-difference-between-the-r9-v1-v2-and-v3-): ES incompatible. | Box, other compatibility, availability. |
| R9 V2 | Same comparison: ES compatible. | Box, revision-specific specifications, availability. |
| R12 V1 | [R12 support](https://support.mozaracing.com/en/support/solutions/articles/70000668789-moza-r12-wheel-base-support): 15-bit encoder; 12 Nm peak, 216 W; four-hole bottom mount. | Generation-specific box; platform conflict below. |
| R16 V1 | [Chart](https://support.mozaracing.com/en/support/solutions/articles/70000645133-moza-racing-products-compatibility): column applies to 2023-or-later V1. | Earlier units, V1-specific box and specifications. |
| R16 V2 | Same chart identifies V2 separately. | V2-specific box, specifications and availability. |
| R21 V1 | Same chart: column applies to 2023-or-later V1. | Earlier units, V1-specific box and specifications. |
| R21 V2 | Same chart identifies V2 separately. | V2-specific box, specifications and availability. |
| Original FSR | [FSR support](https://support.mozaracing.com/en/support/solutions/articles/70000668977-moza-fsr-formula-steering-wheel-support): 280 mm, 4.3-inch 800 × 480 display; USB requires Universal Hub. Chart says EOL. | Exact box and USB setup conditions. Its support page links an FSR2 manual, not verified original-FSR documentation. |
| Original CRP | [CRP support](https://support.mozaracing.com/en/support/solutions/articles/70000668980-moza-crp-pedals-support): 200 kg sensor, USB. Chart says EOL. | Box and exact pedal configuration; its manual link names CRP2, so CRP2 contents cannot be transferred. |
| Original CM Dash | Chart says EOL. | Exact box, specifications and whether the [RM Dash](https://support.mozaracing.com/en/support/solutions/articles/70000627855-digital-dash-user-manual-installation-guide) is a separate model or an alternate name; do not merge without evidence. |
| ES Wheel | Chart distinguishes ES from ESX; the refurbished R5 bundle names an ES wheel. | Standalone offer, box and availability. |
| CS V2 Wheel | Chart distinguishes CS V2 from CS V2P. | Standalone offer, revision-specific box and availability. |
| SR-P Accessory Kit | [Pedal guide](https://support.mozaracing.com/en/support/solutions/articles/70000645179-sr-p-sr-p-lite-pedals-compatibility): SR-P compatible, SR-P Lite incompatible. | Exact kit contents and current offer. |

[R16 support](https://support.mozaracing.com/en/support/solutions/articles/70000668790-moza-r16-wheel-base-support)
and [R21 support](https://support.mozaracing.com/en/support/solutions/articles/70000668791-moza-r21-wheel-base-support)
give generic non-Ultra specifications but do not clearly assign their complete
tables or box lists to each generation. No generic values were attributed to
specific V1/V2 records. Front Mount Bracket and Side Mount Bracket L/R remain
unrepresented as separate products: the
[dimensions diagrams](https://support.mozaracing.com/en/support/solutions/articles/70000635191-product-dimensions-installation-diagram)
and [manual index](https://support.mozaracing.com/en/support/solutions/articles/70000684150-racing-accessories-user-manual-tutorial)
do not establish exact offers, revisions or full fitment.

[Universal Hub Kit support](https://support.mozaracing.com/en/support/solutions/articles/70000684327-moza-universal-hub-kit-product-support)
lists a coil cord for FSR in its box and names KS, FSR2, Vision GS and SR-P Lite
as compatible devices. The Store records the hub's listed contents and those
four relationships; exact device-specific wiring and platform conditions remain
unverified. The FSR support page calls for a Universal Hub for USB use.

**New platform conflicts:** the [R9 support page](https://support.mozaracing.com/en/support/solutions/articles/70000668746-moza-r9-wheel-base-support)
lists Xbox through ESX in its specification table but says R9 V3 is PC-only
and does not support Xbox in its FAQ. The
[wheel-base collection](https://mozaracing.com/collections/wheel-bases)
also describes Xbox via ESX. R12 support says PC-only in its table but its FAQ
claims Xbox support via ESX for V1 and V2. The Store now flags both conflicts
instead of presenting Xbox support as settled. The R9 support table also lists
a 15-bit encoder while its V3 FAQ specifies 21-bit; the table's applicability
to V3 is unclear. The previously documented R16S, R16 Ultra, R21 Ultra,
R25 Ultra, algorithm, pedal adjustment and extension-rod conflicts remain open.

**Recovered bundle boxes:** official box sections were reconciled for R12 V2
with CS V2P, FSR2, GS V2P, KS, RS V2 and Vision GS; and R9 V3 with FSR2,
GS V2P, KS, RS V2 and Vision GS. Their cited wheel/base IDs and listed cables,
adapter, tools and paperwork have been added to the Store. The R9/KS box list
omits the power supply and USB cable listed for the standalone R9 V3, so its
Store list remains explicitly partial pending confirmation. R3 PC/Xbox, R5 Pro,
R5S Pro and R9/CS box lists were compared with existing data; the R5
refurbished box list was added, referencing the draft ES wheel. The recovered pages
for R16S and the R12/R9 SRP2 and R21/R25 CRP2 combinations did not expose a box
heading to the automated extractor; absence of a heading is not proof that no
contents exist. Those lists remain partial and need manual/variant verification.

### Category summary

Counts are catalogue records, not proofs of exhaustive official coverage.
Every category remains incomplete until per-model sources, box contents,
variants and relationships are reconciled.

| Racing category | Published collection listings | Draft reference identities | Principal gaps |
| --- | ---: | ---: | --- |
| Wheel Bases | 6 | 7 | Historical generation boxes, accessories and platform conflicts. |
| Steering Wheels | 13 | 3 | Original FSR/ES/CS V2 and other model-specific compatibility. |
| Pedals | 5 | 1 | Original CRP box and model-specific connections. |
| Shifters | 3 | 0 | Exact configurations, boxes and connection limitations. |
| Handbrakes | 1 | 0 | All mounting and connection variants. |
| Dashboards | 1 | 1 | Original CM and possible RM identity. |
| Accessories | 28 | 1 | SR-P kit, bracket identities, exact fitment and included hardware. |
| Bundles | 28 | 0 | Exact contents and regional variants, especially unextracted combinations. |

The record-level inventory at the end reports field presence and conservative
completion statuses for all 98 racing records. It is not a claim that every
record's fields have been independently reverified during this follow-up.

## Method and coverage

The starting point was the existing 87-record price-free catalogue and prior
research, not a new independent inspection of all 87 product pages. This pass
checked both pages of MOZA's [collection index](https://mozaracing.com/collections),
the [wheel-base collection](https://mozaracing.com/collections/wheel-bases),
the [official compatibility chart](https://support.mozaracing.com/en/support/solutions/articles/70000645133-moza-racing-products-compatibility),
the [R16S support article](https://support.mozaracing.com/en/support/solutions/articles/70000689354),
the R9 V3, R12 V2 and R16 Ultra product pages linked below, two Ultra bundle
pages, the [motion collection](https://mozaracing.com/collections/motion-systems)
and the second racing-bundles page.

The previous audit describes the other collections and pages it examined.
Collection cards are evidence of listing identity only: they do not establish
complete box contents, exact variants, regional availability, or all possible
compatibilities. Manuals, announcements, archives, regional storefronts,
the remainder of the present product pages and all
hidden variants have **not** been exhaustively checked in this pass. No
secondary-source or archive search was completed. Do not treat an unexamined
detail as an exhaustive NOT FOUND result.

Status meanings: **VERIFIED** = evidence supports the stated field;
**PARTIALLY VERIFIED** = only some fields supported; **UNVERIFIED** = evidence
insufficient or not checked; **NOT FOUND** = searched without reliable evidence,
not merely unchecked; **CONFLICTING SOURCES** = sources disagree;
**DISCONTINUED** requires evidence of discontinuation; **NOT APPLICABLE**
requires a genuinely inapplicable field. EOL is recorded as MOZA's wording,
not automatically converted into a discontinuation assertion.

## Existing racing inventory and reconciliation

The [price-free product inventory](../../src/data/store/moza-products.json)
contains the individual IDs, names, original subcategories and official URLs
for all 87 current Store records. The
[earlier audit's model lists](./MOZA_COMPLETENESS_AUDIT.md#remaining-individual-model-statuses)
provide per-record partial/incomplete status and the
[wheel-base matrix](./MOZA_COMPLETENESS_AUDIT.md#wheel-base-model-matrix)
records the six individually reviewed bases. Those assessments have not
become exhaustive simply by being carried forward into this report.

| Store category | Total | Coverage |
| --- | ---: | --- |
| Wheel Bases | 6 | Six individual bases previously examined; generations incomplete |
| Steering Wheels | 13 | Individual box and compatibility review incomplete |
| Pedals | 5 | Individual box and compatibility review incomplete |
| Shifters | 3 | Active shifter requires further review |
| Handbrakes | 1 | Model-specific restrictions incomplete |
| Dashboards | 1 | Box and telemetry review incomplete |
| Accessories | 30 | Mounts, QR, hubs, pedal accessories, motion and controls require individual review |
| Bundles | 28 | Core contents partially identified; complete contents and variants not exhausted |
| **Total** | **87** | **PARTIALLY VERIFIED overall** |

These are listings, not distinct model counts. The source data retains 87
prior racing records and stable IDs.
Neither all original records nor all their existing public specifications and
relationships were independently reconciled in this pass. The previous
assessment classified 48 listings as partially complete and 39 as incomplete.
Those labels describe
research depth, not stock or publication eligibility. A count of fully verified
products, distinct models, exclusions and product-wide discontinuations cannot
be established from these checks.

## Wheel-base master inventory

| Model / generation | Evidence | Status and remaining checks |
| --- | --- | --- |
| [R9 V3](https://mozaracing.com/products/r9-wheelbase) | 9 Nm peak; 21-bit encoder; 90–2700 degrees; power supply, USB cable, toolkit, manual and warranty card listed | PARTIALLY VERIFIED; platform/game conditions and further component relations remain |
| [R12 V2](https://mozaracing.com/products/r12-wheelbase) | 12 Nm peak; 21-bit; 90–2700 degrees; adapter, data cable, tool kit, manual and warranty card listed | PARTIALLY VERIFIED; component and platform coverage incomplete |
| [R16 Ultra](https://mozaracing.com/products/r16-ultra) | Flat-wire motor, 21-bit encoder, 18 Nm constant on product page | CONFLICTING SOURCES: collection says 16 Nm peak; chart does not identify this Ultra revision |
| [R16S Ultra](https://mozaracing.com/products/r16s-ultra) | PS4/PS5 and PC; [support article](https://support.mozaracing.com/en/support/solutions/articles/70000689354) states 18 Nm peak | CONFLICTING SOURCES: collection says 16 Nm peak; game-specific compatibility remains |
| [R21 Ultra](https://mozaracing.com/products/r21-ultra) | 21-bit; product page states 23 Nm sustained | CONFLICTING SOURCES: [FSR2 bundle](https://mozaracing.com/products/r21-ultra-fsr2-crp2-bundle) states 21 Nm sustained |
| [R25 Ultra](https://mozaracing.com/products/r25-ultra) | 21-bit and torque sensor; product page states 27 Nm sustained | CONFLICTING SOURCES: [FSR2 bundle](https://mozaracing.com/products/r25-ultra-fsr2-crp2-bundle) states 25 Nm sustained |
| R3 and R5 families | [Compatibility chart](https://support.mozaracing.com/en/support/solutions/articles/70000645133-moza-racing-products-compatibility) and prior bundle records | PARTIALLY VERIFIED; bundle-only components are not assumed to be current standalone offers |
| R9 V2, R12 V1, R16 V1/V2, R21 V1/V2 | Same chart specifies generations and, for earlier V1 models, date conditions | PARTIALLY VERIFIED identity only; individual specifications, boxes and historical availability not checked |

The earlier audit records box contents, mounts, selected bundle associations,
power/cables, limitations and the full torque discrepancies for the six
standalone records. Further generations could exist: this is not an exhaustive
historical inventory. R9/R12 product pages say NexGen 4.0 while their collection
says 5.0; revision and firmware applicability remain unresolved.

## Compatibility matrix

Evidence: [official compatibility chart](https://support.mozaracing.com/en/support/solutions/articles/70000645133-moza-racing-products-compatibility).
Chart symbols distinguish direct base connections from PC-only USB connections.
The chart's R16 V1/V2 column is not evidence for R16 Ultra; it explicitly
directs R16S and R5S users to separate support articles.

| Exact base group | Evidence-backed relationships | Remaining status |
| --- | --- | --- |
| R3; R5; R9 V2/V3; R12 V1/V2; R16 V1/V2; R21 V1/V2; R21 Ultra; R25 Ultra | Chart lists direct connections for KS, KS Pro, ES, ESX, CS V2/V2P, CS Pro, RS V2, GS V2P, VGS, FSR2, Essenza SCV12 and Mission R; SR-P, SR-P Lite, CRP2 and mBooster Kit; CM2; HGP, SGP, HBP and E-stop | Conditions differ by game and console; unlisted combinations are UNVERIFIED. Chart columns for older R16/R21 revisions carry date qualifiers. |
| R16 Ultra | Product page identifies ecosystem ports | UNVERIFIED for specific chart-only combinations; a port is not proof of device compatibility |
| R16S Ultra | [Support](https://support.mozaracing.com/en/support/solutions/articles/70000689354) lists HGP, SGP and HBP connected to the base for GT7, plus compatible wired wheels and mechanical pedals | GT7 only: mBooster active telemetry effects and CM2 under development; stalks unsupported; other games and devices require separate evidence |

For Xbox, the wheel-base collection specifies the separately purchased ESX
wheel for the six listed standalone bases; a wheel does not guarantee every
game or peripheral works. The chart identifies the older FSR wheel, CRP pedals
and CM dash as **EOL**. No individually verified discontinuation statement or
complete historical product record has been established.

## Bundle and individual-component work remaining

The [87-record inventory](../../src/data/store/moza-products.json) identifies
all 28 currently represented bundles and their source pages. The prior
[bundle notes](./MOZA_COMPLETENESS_AUDIT.md#component-evidence-and-unresolved-issues)
and [individual model statuses](./MOZA_COMPLETENESS_AUDIT.md#remaining-individual-model-statuses)
document known core contents and explicitly flag incomplete boxes. The public
catalogue links verified core components only; it does not assert that these
are complete box inventories.

Still needed: independently inspect every original bundle and selectable
variant, exact wheel-base revision, contents, cables, fasteners, optional
upgrades, and regional differences. Independently audit all 13 steering-wheel
records, all five pedal records, all three shifters, the handbrake, dashboard,
30 accessories, and their required, optional, compatible and containing-bundle
relationships. Prior selected evidence is retained, not reclassified as a
completed product-by-product review. The motion collection identifies the
already-catalogued HMA150 and HMA Profile Adapter Kit; its variants and
compatibility still need review.

## Other unresolved findings

- The previous audit documents CRP2 brake-adjustment count conflicts, the
  extension-rod description/FAQ and box conflicts, R21/R25 manual and warranty
  box ambiguity, and mBooster connection uncertainty. None is resolved here.
- SR-P Accessory Kit and a CRP2 performance-kit lead require further official
  and archived searches. Absence of a confirmed current listing is not proof
  of discontinuation.
- No price, image URL, stock status, unsupported compatibility or uncertain
  torque value was added to the Store. Existing research image rights and
  identities are not approved.
- Manufacturer support may be required to resolve contradictory torque and
  connection claims; this is a research issue, not an owner pricing task.

## Owner actions

Provide approved product images and JUT GAMING selling prices when available.
These publication decisions are separate from incomplete manufacturer research.


## Racing listing page-status inventory

Each row is a published Store listing and its official product URL. HTTP 200
means page retrieval only; it is not complete specification or compatibility
verification. Rows marked as retries initially returned HTTP 429 and later
returned HTTP 200. Listing identities have prior evidence; the depth of detail
verification varies by product.

### Digital Dashes

| Product | This pass |
| --- | --- |
| [MOZA CM2 HD Racing Dash](https://mozaracing.com/products/cm2-dash) | HTTP 200; specification heading not detected; box heading not detected |

### Handbrakes

| Product | This pass |
| --- | --- |
| [MOZA HBP Handbrake](https://mozaracing.com/products/hbp-handbrake) | HTTP 200; specification heading detected; box heading detected |

### Mounts and Clamps

| Product | This pass |
| --- | --- |
| [MOZA Universal Mounting Plate](https://mozaracing.com/products/universal-mounting-plate) | HTTP 200; specification heading detected; box heading detected |
| [Table Clamp](https://mozaracing.com/products/table-clamp) | HTTP 200; specification heading detected; box heading detected |

### Pedal Accessories

| Product | This pass |
| --- | --- |
| [CRP2 Full Length Throttle Replacement Plate](https://mozaracing.com/products/crp2-full-length-plate) | HTTP 200; specification heading not detected; box heading not detected |
| [mBooster Base Extension Plate](https://mozaracing.com/products/mbooster-extension-plate) | HTTP 200; specification heading not detected; box heading not detected |
| [mBooster Base Plate](https://mozaracing.com/products/mbooster-base-plate) | HTTP 200; specification heading not detected; box heading not detected |
| [MOZA Brake Tuning Kit (CRP2, SRP2 & SRP Lite2)](https://mozaracing.com/products/brake-kit) | HTTP 200; specification heading not detected; box heading not detected |
| [MOZA CRP2 Inversion Kit](https://mozaracing.com/products/crp2-inversion) | HTTP 200; specification heading not detected; box heading not detected |
| [MOZA CRP2 Load Cell Clutch Pedal](https://mozaracing.com/products/crp2-clutch) | HTTP 200; specification heading detected; box heading detected |
| [MOZA Pedal Haptic Feedback Kit](https://mozaracing.com/products/phf-kit) | HTTP 200; specification heading detected; box heading detected |
| [MOZA PHF Pedal Haptic Feedback Module](https://mozaracing.com/products/phf-module) | HTTP 200; specification heading not detected; box heading not detected |
| [MOZA SR-P Clutch Pedal](https://mozaracing.com/products/srp-clutch) | HTTP 200; specification heading not detected; box heading not detected |
| [MOZA SR-P Lite Clutch Pedal](https://mozaracing.com/products/srp-lite-clutch) | HTTP 200; specification heading not detected; box heading not detected |
| [MOZA SR-P Lite Clutch Pedal (Refurbished)](https://mozaracing.com/products/srp-lite-clutch-refurbished) | HTTP 200; specification heading not detected; box heading not detected |
| [MOZA SRP Lite2 Brake Performance Kit](https://mozaracing.com/products/srp-lite2-brake-performance-kit) | HTTP 200; specification heading not detected; box heading not detected |
| [MOZA SRP Lite2 Clutch Pedal](https://mozaracing.com/products/srp-lite2-clutch-pedal) | HTTP 200; specification heading not detected; box heading not detected |
| [MOZA SRP Lite2 Throttle/Clutch Performance kit](https://mozaracing.com/products/srp-lite2-throttle-clutch-performance-kit) | HTTP 200; specification heading not detected; box heading not detected |
| [MOZA SRP2 Clutch Pedal](https://mozaracing.com/products/srp2-clutch) | HTTP 200; specification heading detected; box heading detected |
| [MOZA SRP2 Rear Support Bracket](https://mozaracing.com/products/srp2-rear-support-bracket) | HTTP 200; specification heading not detected; box heading not detected |
| [Performance Kit for SR-P Lite](https://mozaracing.com/products/srp-lite-kit) | HTTP 200; specification heading not detected; box heading not detected |

### Pedals

| Product | This pass |
| --- | --- |
| [MOZA CRP2 Load Cell Pedals (Throttle+Brake)](https://mozaracing.com/products/crp2-pedals) | HTTP 200; specification heading detected; box heading detected |
| [MOZA mBooster Active Pedal](https://mozaracing.com/products/mbooster-active-pedal) | HTTP 200; specification heading detected; box heading detected |
| [MOZA mBooster Active Pedal Set (with CRP2 Throttle)](https://mozaracing.com/products/mbooster-pedal-set) | HTTP 200; specification heading not detected; box heading not detected |
| [MOZA SR-P Pedals](https://mozaracing.com/products/srp-pedals) | HTTP 200; specification heading detected; box heading detected |
| [MOZA SRP2 Pedals](https://mozaracing.com/products/srp2-pedals) | HTTP 200; specification heading detected; box heading detected |

### Racing Controls and Accessories

| Product | This pass |
| --- | --- |
| [MOZA Active Shifter Knob](https://mozaracing.com/products/active-shifter-knob) | HTTP 200; specification heading detected; box heading detected |
| [Multi-function Stalks](https://mozaracing.com/products/multi-function-stalks) | HTTP 200; specification heading detected; box heading detected |

### Shifters

| Product | This pass |
| --- | --- |
| [MOZA Active Shifter](https://mozaracing.com/products/active-shifter) | HTTP 200; specification heading not detected; box heading not detected |
| [MOZA HGP Shifter](https://mozaracing.com/products/hgp-shifter) | HTTP 200; specification heading detected; box heading detected |
| [MOZA SGP Sequential Shifter](https://mozaracing.com/products/sgp-shifter) | HTTP 200; specification heading detected; box heading detected |

### Steering Wheel Accessories

| Product | This pass |
| --- | --- |
| [Formula Wheel Mod for ES, ES Lite & ESX](https://mozaracing.com/products/esx-formula-mod) | HTTP 200; specification heading not detected; box heading not detected |
| [MOZA 12-inch Round Wheel Mod for ES Series](https://mozaracing.com/products/esx-12inch-mod) | HTTP 200; specification heading not detected; box heading not detected |
| [MOZA 70mm Quick Release Adapter](https://mozaracing.com/products/moza-qr) | HTTP 200; specification heading not detected; box heading not detected |
| [MOZA Paddles Add-on Kit](https://mozaracing.com/products/paddles-add-on-kit) | HTTP 200; specification heading not detected; box heading not detected |
| [MOZA Universal Hub Kit](https://mozaracing.com/products/universal-hub) | HTTP 200; specification heading detected; box heading detected |

### Steering Wheels

| Product | This pass |
| --- | --- |
| [Essenza SCV12 Sim-Racing Steering Wheel](https://mozaracing.com/products/lamborghini-essenza-scv12-wheel) | HTTP 200; specification heading detected; box heading detected |
| [MOZA CS Pro Steering Wheel](https://mozaracing.com/products/cs-pro-wheel) | HTTP 200; specification heading detected; box heading detected |
| [MOZA CS V2P Steering Wheel](https://mozaracing.com/products/cs-v2p-wheel) | HTTP 200; specification heading detected; box heading detected |
| [MOZA ESX Steering Wheel for PC & Xbox](https://mozaracing.com/products/esx-steering-wheel) | HTTP 200; specification heading detected; box heading detected |
| [MOZA Ford Mustang GTD Wheel](https://mozaracing.com/products/ford-gtd-wheel) | HTTP 200; specification heading not detected; box heading not detected |
| [MOZA FSR2 Formula Wheel](https://mozaracing.com/products/fsr2-formula-wheel) | HTTP 200; specification heading detected; box heading detected |
| [MOZA GS V2P GT Wheel](https://mozaracing.com/products/gs-v2p-gt-wheel) | HTTP 200; specification heading detected; box heading detected |
| [MOZA KS Pro Steering Wheel](https://mozaracing.com/products/ks-pro-wheel) | HTTP 200; specification heading detected; box heading detected |
| [MOZA KS Steering Wheel](https://mozaracing.com/products/ks-gt-wheel) | HTTP 200; specification heading detected; box heading detected |
| [MOZA Porsche Mission R Steering Wheel](https://mozaracing.com/products/porsche-mission-r-wheel) | HTTP 200; specification heading detected; box heading detected |
| [MOZA RS V2 Steering Wheel](https://mozaracing.com/products/rs-v2-wheel) | HTTP 200; specification heading detected; box heading detected |
| [MOZA Vision GS Wheel](https://mozaracing.com/products/vision-gs-wheel) | HTTP 200; specification heading detected; box heading detected |
| [Revuelto Sim-Racing Steering Wheel](https://mozaracing.com/products/revuelto-sim-wheel) | HTTP 200; specification heading detected; box heading detected |

### Wheel Base Accessories

| Product | This pass |
| --- | --- |
| [E-Stop Switch](https://mozaracing.com/products/estop-switch) | HTTP 200; specification heading not detected; box heading not detected |
| [MOZA Base Extension Rod](https://mozaracing.com/products/extension-rod) | HTTP 200; specification heading detected; box heading detected |

### Wheel Bases

| Product | This pass |
| --- | --- |
| [MOZA R12 V2 Direct Drive Wheel Base](https://mozaracing.com/products/r12-wheelbase) | HTTP 200; specification heading detected; box heading detected |
| [MOZA R16 Ultra Direct Drive Wheel Base](https://mozaracing.com/products/r16-ultra) | HTTP 200; specification heading detected; box heading detected |
| [MOZA R16S Ultra Direct Drive Wheel Base](https://mozaracing.com/products/r16s-ultra) | HTTP 200; specification heading detected; box heading detected |
| [MOZA R21 Ultra Direct Drive Wheel Base](https://mozaracing.com/products/r21-ultra) | HTTP 200; specification heading detected; box heading detected |
| [MOZA R25 Ultra True Torque Direct Drive Wheel Base](https://mozaracing.com/products/r25-ultra) | HTTP 200; specification heading detected; box heading detected |
| [MOZA R9 V3 Direct Drive Wheel Base](https://mozaracing.com/products/r9-wheelbase) | HTTP 200 on retry; details remain to be checked |

### Racing Bundles

| Product | This pass |
| --- | --- |
| [MOZA R16S Ultra Racing Simulator](https://mozaracing.com/products/r16s-bundle) | HTTP 200 on retry; details remain to be checked |
| [MOZA R3 Racing Wheel and Pedals for PC](https://mozaracing.com/products/r3-racing-bundle-pc) | HTTP 200 on retry; details remain to be checked |
| [MOZA R3 Racing Wheel and Pedals for Xbox & PC](https://mozaracing.com/products/r3-racing-bundle-xbox) | HTTP 200 on retry; details remain to be checked |
| [MOZA R5 Bundle (Refurbished)](https://mozaracing.com/products/r5-racing-bundle-refurbished) | HTTP 200 on retry; details remain to be checked |
| [MOZA R5 Pro Racing Simulator](https://mozaracing.com/products/r5-pro-bundle) | HTTP 200 on retry; details remain to be checked |
| [MOZA R5S Pro Racing Simulator](https://mozaracing.com/products/r5s-pro) | HTTP 200 on retry; details remain to be checked |
| [R12 V2 and CS V2P Bundle](https://mozaracing.com/products/r12-cs-bundle) | HTTP 200 on retry; details remain to be checked |
| [R12 V2 and CS V2P with SRP2 Bundle](https://mozaracing.com/products/r12-v2-and-cs-v2p-with-srp2-bundle) | HTTP 200 on retry; details remain to be checked |
| [R12 V2 and FSR2 Bundle](https://mozaracing.com/products/r12-fsr2-bundle) | HTTP 200 on retry; details remain to be checked |
| [R12 V2 and GS V2P Bundle](https://mozaracing.com/products/r12-gs-bundle) | HTTP 200 on retry; details remain to be checked |
| [R12 V2 and KS Bundle](https://mozaracing.com/products/r12-ks-bundle) | HTTP 200 on retry; details remain to be checked |
| [R12 V2 and KS with SRP2 Bundle](https://mozaracing.com/products/r12-v2-and-ks-with-srp2-bundle) | HTTP 200 on retry; details remain to be checked |
| [R12 V2 and RS V2 Bundle](https://mozaracing.com/products/r12-rs-bundle) | HTTP 200 on retry; details remain to be checked |
| [R12 V2 and Vision GS Bundle](https://mozaracing.com/products/r12-vgs-bundle) | HTTP 200 on retry; details remain to be checked |
| [R21 Ultra and FSR2 with CRP2 Bundle](https://mozaracing.com/products/r21-ultra-fsr2-crp2-bundle) | HTTP 200 on retry; details remain to be checked |
| [R21 Ultra and GS V2P with CRP2 Bundle](https://mozaracing.com/products/r21-ultra-gs-v2p-crp2-bundle) | HTTP 200 on retry; details remain to be checked |
| [R21 Ultra and RS V2 with CRP2 Bundle](https://mozaracing.com/products/r21-ultra-rs-v2-crp2-bundle) | HTTP 200 on retry; details remain to be checked |
| [R25 Ultra and FSR2 with CRP2 Bundle](https://mozaracing.com/products/r25-ultra-fsr2-crp2-bundle) | HTTP 200 on retry; details remain to be checked |
| [R25 Ultra and GS V2P with CRP2 Bundle](https://mozaracing.com/products/r25-ultra-gs-v2p-crp2-bundle) | HTTP 200 on retry; details remain to be checked |
| [R25 Ultra and RS V2 with CRP2 Bundle](https://mozaracing.com/products/r25-ultra-rs-v2-crp2-bundle) | HTTP 200 on retry; details remain to be checked |
| [R9 V3 and CS V2P Bundle](https://mozaracing.com/products/r9-cs-bundle) | HTTP 200 on retry; details remain to be checked |
| [R9 V3 and CS V2P with SRP2 Bundle](https://mozaracing.com/products/r9-v3-and-cs-with-srp2-bundle) | HTTP 200 on retry; details remain to be checked |
| [R9 V3 and FSR2 Bundle](https://mozaracing.com/products/r9-fsr2-bundle) | HTTP 200 on retry; details remain to be checked |
| [R9 V3 and GS V2P Bundle](https://mozaracing.com/products/r9-gs-bundle) | HTTP 200 on retry; details remain to be checked |
| [R9 V3 and KS Bundle](https://mozaracing.com/products/r9-ks-bundle) | HTTP 200 on retry; details remain to be checked |
| [R9 V3 and KS with SRP2 Bundle](https://mozaracing.com/products/r9-v3-and-ks-with-srp2-bundle) | HTTP 200 on retry; details remain to be checked |
| [R9 V3 and RS V2 Bundle](https://mozaracing.com/products/r9-rs-bundle) | HTTP 200 on retry; details remain to be checked |
| [R9 V3 and Vision GS Bundle](https://mozaracing.com/products/r9-vgs-bundle) | HTTP 200 on retry; details remain to be checked |



## Record-level racing data completeness

This inventory reports catalogue field presence, not independent proof of each field.
**INCOMPLETE** means no specifications or no included-component list is recorded;
**PARTIALLY COMPLETE** means both exist, but required evidence and relationship
checks remain open. No model is marked COMPLETE by this mechanical check.
A complete source box list is a manufacturer-page claim, not physical-box or
regional verification. Counts of compatibility, optional and required entries
do not establish that the lists are exhaustive. Drafts are not public.

### Wheel Bases

| Record and official source | Publication / lifecycle | Specs | Box items | Compatible / optional / required | Status |
| --- | --- | ---: | --- | --- | --- |
| [MOZA R12 V2 Direct Drive Wheel Base](https://mozaracing.com/products/r12-wheelbase) | published | 3 | 6 (source list recorded) | 16 / 2 / 0 | PARTIALLY COMPLETE |
| [MOZA R16 Ultra Direct Drive Wheel Base](https://mozaracing.com/products/r16-ultra) | published | 3 | 5 (source list recorded) | 0 / 0 / 1 | PARTIALLY COMPLETE |
| [MOZA R16S Ultra Direct Drive Wheel Base](https://mozaracing.com/products/r16s-ultra) | published | 3 | 6 (source list recorded) | 3 / 0 / 1 | PARTIALLY COMPLETE |
| [MOZA R21 Ultra Direct Drive Wheel Base](https://mozaracing.com/products/r21-ultra) | published | 3 | 5 (partial) | 16 / 1 / 1 | PARTIALLY COMPLETE |
| [MOZA R25 Ultra True Torque Direct Drive Wheel Base](https://mozaracing.com/products/r25-ultra) | published | 3 | 5 (partial) | 16 / 1 / 1 | PARTIALLY COMPLETE |
| [MOZA R9 V3 Direct Drive Wheel Base](https://mozaracing.com/products/r9-wheelbase) | published | 3 | 6 (source list recorded) | 16 / 2 / 0 | PARTIALLY COMPLETE |
| [MOZA R9 V1 Wheel Base](https://support.mozaracing.com/en/support/solutions/articles/70000640363-what-s-the-difference-between-the-r9-v1-v2-and-v3-) | draft / historical | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA R9 V2 Wheel Base](https://support.mozaracing.com/en/support/solutions/articles/70000640363-what-s-the-difference-between-the-r9-v1-v2-and-v3-) | draft / historical | 0 | unrecorded | 1 / 0 / 0 | INCOMPLETE |
| [MOZA R12 V1 Wheel Base](https://support.mozaracing.com/en/support/solutions/articles/70000668789-moza-r12-wheel-base-support) | draft / historical | 3 | unrecorded | 16 / 0 / 0 | INCOMPLETE |
| [MOZA R16 V1 Wheel Base](https://support.mozaracing.com/en/support/solutions/articles/70000645133-moza-racing-products-compatibility) | draft / historical | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA R16 V2 Wheel Base](https://support.mozaracing.com/en/support/solutions/articles/70000645133-moza-racing-products-compatibility) | draft / historical | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA R21 V1 Wheel Base](https://support.mozaracing.com/en/support/solutions/articles/70000645133-moza-racing-products-compatibility) | draft / historical | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA R21 V2 Wheel Base](https://support.mozaracing.com/en/support/solutions/articles/70000645133-moza-racing-products-compatibility) | draft / historical | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |

### Steering Wheels

| Record and official source | Publication / lifecycle | Specs | Box items | Compatible / optional / required | Status |
| --- | --- | ---: | --- | --- | --- |
| [Essenza SCV12 Sim-Racing Steering Wheel](https://mozaracing.com/products/lamborghini-essenza-scv12-wheel) | published | 0 | 3 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [MOZA CS Pro Steering Wheel](https://mozaracing.com/products/cs-pro-wheel) | published | 0 | 5 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [MOZA CS V2P Steering Wheel](https://mozaracing.com/products/cs-v2p-wheel) | published | 0 | 3 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [MOZA ESX Steering Wheel for PC & Xbox](https://mozaracing.com/products/esx-steering-wheel) | published | 3 | 2 (source list recorded) | 0 / 2 / 0 | PARTIALLY COMPLETE |
| [MOZA Ford Mustang GTD Wheel](https://mozaracing.com/products/ford-gtd-wheel) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA FSR2 Formula Wheel](https://mozaracing.com/products/fsr2-formula-wheel) | published | 0 | 3 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [MOZA GS V2P GT Wheel](https://mozaracing.com/products/gs-v2p-gt-wheel) | published | 0 | 3 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [MOZA KS Pro Steering Wheel](https://mozaracing.com/products/ks-pro-wheel) | published | 0 | 5 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [MOZA KS Steering Wheel](https://mozaracing.com/products/ks-gt-wheel) | published | 0 | 3 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [MOZA Porsche Mission R Steering Wheel](https://mozaracing.com/products/porsche-mission-r-wheel) | published | 0 | 4 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [MOZA RS V2 Steering Wheel](https://mozaracing.com/products/rs-v2-wheel) | published | 0 | 3 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [MOZA Vision GS Wheel](https://mozaracing.com/products/vision-gs-wheel) | published | 0 | 3 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [Revuelto Sim-Racing Steering Wheel](https://mozaracing.com/products/revuelto-sim-wheel) | published | 0 | 5 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [MOZA FSR Formula Steering Wheel](https://support.mozaracing.com/en/support/solutions/articles/70000668977-moza-fsr-formula-steering-wheel-support) | draft / end-of-life | 2 | unrecorded | 0 / 0 / 1 | INCOMPLETE |
| [MOZA ES Steering Wheel](https://support.mozaracing.com/en/support/solutions/articles/70000645133-moza-racing-products-compatibility) | draft / availability unverified | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA CS V2 Steering Wheel](https://support.mozaracing.com/en/support/solutions/articles/70000645133-moza-racing-products-compatibility) | draft / availability unverified | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |

### Pedals

| Record and official source | Publication / lifecycle | Specs | Box items | Compatible / optional / required | Status |
| --- | --- | ---: | --- | --- | --- |
| [MOZA CRP2 Load Cell Pedals (Throttle+Brake)](https://mozaracing.com/products/crp2-pedals) | published | 3 | 3 (source list recorded) | 0 / 2 / 0 | PARTIALLY COMPLETE |
| [MOZA mBooster Active Pedal](https://mozaracing.com/products/mbooster-active-pedal) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA mBooster Active Pedal Set (with CRP2 Throttle)](https://mozaracing.com/products/mbooster-pedal-set) | published | 0 | 5 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [MOZA SR-P Pedals](https://mozaracing.com/products/srp-pedals) | published | 3 | 3 (source list recorded) | 0 / 2 / 0 | PARTIALLY COMPLETE |
| [MOZA SRP2 Pedals](https://mozaracing.com/products/srp2-pedals) | published | 3 | 3 (source list recorded) | 0 / 2 / 0 | PARTIALLY COMPLETE |
| [MOZA CRP Pedals](https://support.mozaracing.com/en/support/solutions/articles/70000668980-moza-crp-pedals-support) | draft / end-of-life | 2 | unrecorded | 0 / 0 / 0 | INCOMPLETE |

### Shifters

| Record and official source | Publication / lifecycle | Specs | Box items | Compatible / optional / required | Status |
| --- | --- | ---: | --- | --- | --- |
| [MOZA Active Shifter](https://mozaracing.com/products/active-shifter) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA HGP Shifter](https://mozaracing.com/products/hgp-shifter) | published | 2 | 6 (source list recorded) | 0 / 0 / 0 | PARTIALLY COMPLETE |
| [MOZA SGP Sequential Shifter](https://mozaracing.com/products/sgp-shifter) | published | 3 | 7 (source list recorded) | 0 / 0 / 0 | PARTIALLY COMPLETE |

### Handbrakes

| Record and official source | Publication / lifecycle | Specs | Box items | Compatible / optional / required | Status |
| --- | --- | ---: | --- | --- | --- |
| [MOZA HBP Handbrake](https://mozaracing.com/products/hbp-handbrake) | published | 3 | 3 (source list recorded) | 0 / 0 / 0 | PARTIALLY COMPLETE |

### Dashboards

| Record and official source | Publication / lifecycle | Specs | Box items | Compatible / optional / required | Status |
| --- | --- | ---: | --- | --- | --- |
| [MOZA CM2 HD Racing Dash](https://mozaracing.com/products/cm2-dash) | published | 3 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA CM Dash](https://support.mozaracing.com/en/support/solutions/articles/70000645133-moza-racing-products-compatibility) | draft / end-of-life | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |

### Accessories

| Record and official source | Publication / lifecycle | Specs | Box items | Compatible / optional / required | Status |
| --- | --- | ---: | --- | --- | --- |
| [MOZA Universal Mounting Plate](https://mozaracing.com/products/universal-mounting-plate) | published | 0 | 1 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [Table Clamp](https://mozaracing.com/products/table-clamp) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [CRP2 Full Length Throttle Replacement Plate](https://mozaracing.com/products/crp2-full-length-plate) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [mBooster Base Extension Plate](https://mozaracing.com/products/mbooster-extension-plate) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [mBooster Base Plate](https://mozaracing.com/products/mbooster-base-plate) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA Brake Tuning Kit (CRP2, SRP2 & SRP Lite2)](https://mozaracing.com/products/brake-kit) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA CRP2 Inversion Kit](https://mozaracing.com/products/crp2-inversion) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA CRP2 Load Cell Clutch Pedal](https://mozaracing.com/products/crp2-clutch) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA Pedal Haptic Feedback Kit](https://mozaracing.com/products/phf-kit) | published | 0 | 6 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [MOZA PHF Pedal Haptic Feedback Module](https://mozaracing.com/products/phf-module) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA SR-P Clutch Pedal](https://mozaracing.com/products/srp-clutch) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA SR-P Lite Clutch Pedal](https://mozaracing.com/products/srp-lite-clutch) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA SR-P Lite Clutch Pedal (Refurbished)](https://mozaracing.com/products/srp-lite-clutch-refurbished) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA SRP Lite2 Brake Performance Kit](https://mozaracing.com/products/srp-lite2-brake-performance-kit) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA SRP Lite2 Clutch Pedal](https://mozaracing.com/products/srp-lite2-clutch-pedal) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA SRP Lite2 Throttle/Clutch Performance kit](https://mozaracing.com/products/srp-lite2-throttle-clutch-performance-kit) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA SRP2 Clutch Pedal](https://mozaracing.com/products/srp2-clutch) | published | 0 | 2 (source list recorded) | 1 / 0 / 0 | INCOMPLETE |
| [MOZA SRP2 Rear Support Bracket](https://mozaracing.com/products/srp2-rear-support-bracket) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [Performance Kit for SR-P Lite](https://mozaracing.com/products/srp-lite-kit) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA Active Shifter Knob](https://mozaracing.com/products/active-shifter-knob) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [Multi-function Stalks](https://mozaracing.com/products/multi-function-stalks) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [Formula Wheel Mod for ES, ES Lite & ESX](https://mozaracing.com/products/esx-formula-mod) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA 12-inch Round Wheel Mod for ES Series](https://mozaracing.com/products/esx-12inch-mod) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA 70mm Quick Release Adapter](https://mozaracing.com/products/moza-qr) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA Paddles Add-on Kit](https://mozaracing.com/products/paddles-add-on-kit) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA Universal Hub Kit](https://mozaracing.com/products/universal-hub) | published | 2 | 6 (source list recorded) | 4 / 0 / 0 | PARTIALLY COMPLETE |
| [E-Stop Switch](https://mozaracing.com/products/estop-switch) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA Base Extension Rod](https://mozaracing.com/products/extension-rod) | published | 0 | unrecorded | 0 / 0 / 0 | INCOMPLETE |
| [MOZA SR-P Accessory Kit](https://support.mozaracing.com/en/support/solutions/articles/70000645179-sr-p-sr-p-lite-pedals-compatibility) | draft / availability unverified | 0 | unrecorded | 1 / 0 / 0 | INCOMPLETE |

### Bundles

| Record and official source | Publication / lifecycle | Specs | Box items | Compatible / optional / required | Status |
| --- | --- | ---: | --- | --- | --- |
| [MOZA R16S Ultra Racing Simulator](https://mozaracing.com/products/r16s-bundle) | published | 0 | 2 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [MOZA R3 Racing Wheel and Pedals for PC](https://mozaracing.com/products/r3-racing-bundle-pc) | published | 3 | 10 (source list recorded) | 0 / 0 / 0 | PARTIALLY COMPLETE |
| [MOZA R3 Racing Wheel and Pedals for Xbox & PC](https://mozaracing.com/products/r3-racing-bundle-xbox) | published | 3 | 10 (source list recorded) | 0 / 0 / 0 | PARTIALLY COMPLETE |
| [MOZA R5 Bundle (Refurbished)](https://mozaracing.com/products/r5-racing-bundle-refurbished) | published | 0 | 10 (source list recorded) | 0 / 0 / 0 | INCOMPLETE |
| [MOZA R5 Pro Racing Simulator](https://mozaracing.com/products/r5-pro-bundle) | published | 3 | 10 (source list recorded) | 0 / 3 / 0 | PARTIALLY COMPLETE |
| [MOZA R5S Pro Racing Simulator](https://mozaracing.com/products/r5s-pro) | published | 3 | 10 (source list recorded) | 13 / 3 / 0 | PARTIALLY COMPLETE |
| [R12 V2 and CS V2P Bundle](https://mozaracing.com/products/r12-cs-bundle) | published | 0 | 8 (source list recorded) | 0 / 0 / 0 | INCOMPLETE |
| [R12 V2 and CS V2P with SRP2 Bundle](https://mozaracing.com/products/r12-v2-and-cs-v2p-with-srp2-bundle) | published | 0 | 3 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [R12 V2 and FSR2 Bundle](https://mozaracing.com/products/r12-fsr2-bundle) | published | 0 | 8 (source list recorded) | 0 / 0 / 0 | INCOMPLETE |
| [R12 V2 and GS V2P Bundle](https://mozaracing.com/products/r12-gs-bundle) | published | 0 | 8 (source list recorded) | 0 / 0 / 0 | INCOMPLETE |
| [R12 V2 and KS Bundle](https://mozaracing.com/products/r12-ks-bundle) | published | 0 | 8 (source list recorded) | 0 / 0 / 0 | INCOMPLETE |
| [R12 V2 and KS with SRP2 Bundle](https://mozaracing.com/products/r12-v2-and-ks-with-srp2-bundle) | published | 0 | 3 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [R12 V2 and RS V2 Bundle](https://mozaracing.com/products/r12-rs-bundle) | published | 0 | 8 (source list recorded) | 0 / 0 / 0 | INCOMPLETE |
| [R12 V2 and Vision GS Bundle](https://mozaracing.com/products/r12-vgs-bundle) | published | 0 | 8 (source list recorded) | 0 / 0 / 0 | INCOMPLETE |
| [R21 Ultra and FSR2 with CRP2 Bundle](https://mozaracing.com/products/r21-ultra-fsr2-crp2-bundle) | published | 0 | 3 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [R21 Ultra and GS V2P with CRP2 Bundle](https://mozaracing.com/products/r21-ultra-gs-v2p-crp2-bundle) | published | 0 | 3 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [R21 Ultra and RS V2 with CRP2 Bundle](https://mozaracing.com/products/r21-ultra-rs-v2-crp2-bundle) | published | 0 | 3 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [R25 Ultra and FSR2 with CRP2 Bundle](https://mozaracing.com/products/r25-ultra-fsr2-crp2-bundle) | published | 0 | 3 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [R25 Ultra and GS V2P with CRP2 Bundle](https://mozaracing.com/products/r25-ultra-gs-v2p-crp2-bundle) | published | 0 | 3 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [R25 Ultra and RS V2 with CRP2 Bundle](https://mozaracing.com/products/r25-ultra-rs-v2-crp2-bundle) | published | 0 | 3 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [R9 V3 and CS V2P Bundle](https://mozaracing.com/products/r9-cs-bundle) | published | 0 | 8 (source list recorded) | 0 / 1 / 0 | INCOMPLETE |
| [R9 V3 and CS V2P with SRP2 Bundle](https://mozaracing.com/products/r9-v3-and-cs-with-srp2-bundle) | published | 0 | 3 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [R9 V3 and FSR2 Bundle](https://mozaracing.com/products/r9-fsr2-bundle) | published | 0 | 8 (source list recorded) | 0 / 0 / 0 | INCOMPLETE |
| [R9 V3 and GS V2P Bundle](https://mozaracing.com/products/r9-gs-bundle) | published | 0 | 8 (source list recorded) | 0 / 0 / 0 | INCOMPLETE |
| [R9 V3 and KS Bundle](https://mozaracing.com/products/r9-ks-bundle) | published | 0 | 5 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [R9 V3 and KS with SRP2 Bundle](https://mozaracing.com/products/r9-v3-and-ks-with-srp2-bundle) | published | 0 | 3 (partial) | 0 / 0 / 0 | INCOMPLETE |
| [R9 V3 and RS V2 Bundle](https://mozaracing.com/products/r9-rs-bundle) | published | 0 | 8 (source list recorded) | 0 / 0 / 0 | INCOMPLETE |
| [R9 V3 and Vision GS Bundle](https://mozaracing.com/products/r9-vgs-bundle) | published | 0 | 8 (source list recorded) | 0 / 0 / 0 | INCOMPLETE |
