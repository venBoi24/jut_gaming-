# Product catalogue image inventory

[The complete file inventory](./CATALOGUE_IMAGE_INVENTORY.csv) lists every file
under `public/images/products`, its published product ID and whether it is a
primary image, gallery image or unassigned. Unassigned does not necessarily mean
unidentifiable: it can also mean the supplied image needs a quality or package
review before use. No assets were changed.

| Category | Files | Published products | Unassigned files |
| --- | ---: | ---: | ---: |
| Gaming Mice | 7 | 1 | 6 |
| Gaming Keyboards | 6 | 5 | 1 |
| Gaming Headsets | 8 | 2 | 6 |
| Gaming Microphones | 6 | 4 | 2 |
| Controllers | 5 | 3 | 2 |
| Gaming Accessories | 10 | 3 | 7 |
| Gaming Wheels | 95 | 76 | 13 |

The wheel catalogue includes 73 MOZA and three PXN products. PXN V99 is an
existing published listing without an assigned image; it is not evidence that
the four unassigned V99 files accurately represent that product. For historical
wheel work and its limitations, see [the MOZA audit](./MOZA_FINAL_IMAGE_AUDIT.md).

## New individual listings

Each link is relative to the site's origin. The image counts below include the
primary image. No additional peripheral gallery views were confidently matched.

| Product | URL | Images |
| --- | --- | ---: |
| HyperX Alloy Origins Core | `/store/product/hyperx-alloy-origins-core` | 1 |
| SteelSeries Apex Pro Gen 3 | `/store/product/steelseries-apex-pro-gen-3` | 1 |
| SteelSeries Apex Pro TKL Gen 3 | `/store/product/steelseries-apex-pro-tkl-gen-3` | 1 |
| Razer Huntsman V3 Pro TKL | `/store/product/razer-huntsman-v3-pro-tkl` | 1 |
| HyperX Cloud III | `/store/product/hyperx-cloud-iii` | 1 |
| FIFINE AM8 | `/store/product/fifine-am8` | 1 |
| FIFINE K688 | `/store/product/fifine-k688` | 1 |
| HyperX QuadCast 2 | `/store/product/hyperx-quadcast-2` | 1 |
| Sony DualSense Edge | `/store/product/sony-dualsense-edge` | 1 |
| Razer Wolverine V3 Pro | `/store/product/razer-wolverine-v3-pro` | 1 |
| CORSAIR ST100 RGB | `/store/product/corsair-st100-rgb` | 1 |
| SanDisk Ultra Luxe | `/store/product/sandisk-ultra-luxe` | 1 |

The file named `Gaming-Keyboard-Unverified-01.jpg` depicts the full-size
SteelSeries Apex Pro Gen 3, not the TKL model. The image named
`RGB-Headset-Stand-Model-Unverified.jpg` matches the CORSAIR ST100. The
HyperX Cloud III image matches the manufacturer's product image, with the
detachable microphone depicted separately.

## Unassigned images needing review

The inventory names each file; the following explains why it is not assigned.

- **Mice:** two explicitly unidentified images and four named PNGs need exact
  model checks. Some named artwork has controls or shapes inconsistent with
  the model in its filename. The other SUPERLIGHT 2 JPG is already assigned.
- **Keyboards:** `Logitech-G-PRO-X-TKL-RAPID-Angle-2.jpg` appears to show a
  different keyboard: the RAPID's upper media controls and roller are absent.
  It is not treated as an additional angle.
- **Headsets:** four files are explicitly unidentified. The Logitech PRO X 2
  image has extensive masking damage; the PRO X SE image needs an exact variant
  check. Neither is used as another headset's gallery image.
- **Microphones:** the Blue Yeti and Elgato Wave:3 PNGs are stylized images
  whose details do not reliably establish the exact physical product.
- **Controllers:** the 8BitDo and GameSir PNGs are stylized and differ from
  the named physical models; exact identity and appearance need confirmation.
- **Accessories:** the Kingston NV2, WD Blue, UGREEN cable and Xbox charging
  dock artwork requires exact model/variant confirmation. The cooling pad,
  Samsung SSD and Seagate HDD have no verified model.
- **Wheels:** nine MOZA and four PXN files are not assigned. Several depict
  truck equipment or stylized V99 components; they were not added to the
  established wheel catalogue without matching product and package review.

The Huntsman source image is already cropped at its right edge; the SanDisk
image contains a masking artifact. They are not altered here. The FIFINE
images show boom arms for context, not confirmed package contents.

Product publication is not a stock claim. No JUT store enquiry number or
WhatsApp ordering process is configured, so an enquiry action cannot be added
without confirmed contact details. Manufacturer prices are not used.

The Store landing page links to separate category pages at `/store/gaming-wheels`,
`/store/gaming-mice`, `/store/gaming-keyboards`, `/store/gaming-headsets`,
`/store/gaming-microphones`, `/store/controllers` and `/store/gaming-accessories`.
