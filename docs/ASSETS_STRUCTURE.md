# JUT GAMING Public Assets

This guide describes the existing `public/` layout. Keep the owner's directory
structure intact; empty page folders are intentional and should not be filled
with placeholders.

## Current inventory

The public tree currently contains 248 files: 246 visual assets and two
`.gitkeep` files. The visual files include 150 WebP, 62 PNG, 32 JPEG, one JFIF,
and one ICO. No public video or font files, web manifest, Android icons, or
other PWA icons are currently present.

The About, Gameplay, and Setup image folders are intentionally empty. The
videos folder currently contains only its `.gitkeep`.

The code-to-disk reference scan matched all 174 unique local image paths to
existing files. It found 72 additional files under `images/store/products/`
that are not statically referenced by application source; they were retained
because they may be reserved product assets or have uncertain usage.

## Directory purposes

```text
public/
├── images/
│   ├── about/                         # Future About-page images
│   ├── branding/                      # JUT GAMING logo and brand marks
│   ├── gameplay/                      # Authentic gameplay thumbnails/screenshots
│   ├── games/
│   │   ├── ets2/                      # Euro Truck Simulator 2 artwork
│   │   ├── ghost-recon/               # Ghost Recon artwork
│   │   └── gta-v/                     # Grand Theft Auto V artwork
│   ├── homepage/
│   │   ├── desktop/                   # Desktop-specific homepage hero
│   │   └── mobile/                    # Mobile-specific homepage hero
│   ├── icons/                         # Favicon and Apple touch icon files
│   ├── setup/                         # Future setup photographs
│   └── store/
│       └── products/                  # Product originals and generated WebP tiers
└── videos/                            # Public video files, when supplied
```

The product folder has existing category and maker subfolders (including
`MOZA`, `PXN`, and peripheral categories). Preserve their current names and
capitalization unless a coordinated asset migration is explicitly planned.

## Homepage images

The desktop and mobile heroes deliberately use separate sources:

- Desktop: `public/images/homepage/Neon MOZA Racing Sim Studio.png`
- Mobile: `public/images/homepage/mobile/Black Scania Truck at Sunset.png`

The desktop source is selected at the 768px breakpoint in
`src/pages/HomePage.tsx`. Keep the existing mobile file and its source
unchanged when updating the desktop hero. Update the matching entry in
`src/data/heroMedia.ts` when either file is intentionally replaced.

## Adding assets

- Add desktop homepage images to `images/homepage/` and mobile images to
  `images/homepage/mobile/` according to the intended responsive experience.
- Add game artwork under the matching `images/games/<game>/` folder.
- Add genuine gameplay screenshots and thumbnails to `images/gameplay/`.
- Add products and their image variants under `images/store/products/`.
- Add logos and brand marks to `images/branding/`.
- Add favicon and Apple/mobile browser icon files to `images/icons/`.
- Add public video files to `videos/`; use a poster image in the relevant
  image folder when one is supplied.
- Add page-specific images to `about/` or `setup/` only when the owner supplies
  those assets.

Use lowercase kebab-case for new filenames where practical. Existing filenames
may contain spaces, uppercase letters, or legacy punctuation; preserve their
exact names unless all references are updated together.

## Updating references

Public URLs start at the `public/` root, not at `/public`. For example,
`public/images/branding/JUT Gaming Logo.png` is served as
`/images/branding/JUT%20Gaming%20Logo.png`.

When replacing or adding a file:

1. Confirm the file exists and use its exact case and extension.
2. Update the relevant React data/component, CSS, HTML metadata, or manifest
   reference.
3. Search the repository for the previous path and check dynamically built
   paths and `srcset` entries.
4. For store product images, update the source data and regenerate the variant
   map with `node tools/image-variants.mjs` when variant files change.
5. Check the browser network panel and test the affected desktop/mobile
   breakpoint.

`src/lib/media.ts` preserves local `/images/...` URLs for application image
references. Homepage heroes use responsive `<picture>` sources directly.
Favicon references are maintained in `index.html`; currently they point to
the five existing files in `images/icons/`. There is no manifest to update
until one is added.

Assets managed by Supabase Storage are separate from this public directory.
Do not move or alter Storage objects or database records as part of a local
public-asset change.

Older generated inventory and verification exports under `docs/media/` preserve
paths captured before the current folder organization. They are archival
records, not application references; regenerate those reports before using
them as a current path inventory.
