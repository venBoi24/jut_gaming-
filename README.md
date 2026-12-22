# JUT GAMING — Project Master README

**Project Name:** JUT GAMING<br>
**Project Identity:** Gaming Portfolio + Gaming Equipment Store<br>
**Repository:** [venBoi24/jut_gaming-](https://github.com/venBoi24/jut_gaming-)<br>
**Local Project Path:** `C:\Users\COLLINS\Desktop\Jut Gaming`<br>
**Active Development Branch:** `development`<br>
**Production Branch:** `main`<br>
**Current Status:** Stages 1–4.6 are merged into `main` and deployed at [jutgaming.vercel.app](https://jutgaming.vercel.app). The Global Skeleton Loading System is implemented and validated; its verification is recorded in Sections 21 and 24.

This README is the authoritative project master guide for JUT GAMING. Follow it before major implementation work.

---

## 1. Project Vision

JUT GAMING is a premium gaming creator portfolio combined with a gaming equipment showcase and store.

The website represents JUT's gaming identity, gaming activities, gameplay content, simulation experience, gaming setup, mods, maps and gaming equipment sold by JUT.

### A. JUT GAMING — Creator Portfolio

- About JUT
- Games played by JUT
- Gameplay videos and highlights
- Euro Truck Simulator 2 content
- ETS2 maps and mods
- Gaming setup
- Gaming equipment used by JUT
- Contact and social media

### B. JUT GAMING — Gaming Store

- Racing simulation equipment
- MOZA equipment and components
- PXN racing wheels and components
- Gaming keyboards
- Gaming mice
- Flash drives
- Gaming headsets
- Other confirmed gaming accessories
- Games available for purchase, subject to authorized supply

The two areas share one brand identity but remain clearly organized.

The website must not become a generic online shopping template. The creator identity remains central.

---

## 2. Project Goals

1. Build a premium gaming website.
2. Give JUT GAMING a professional online identity.
3. Showcase games that JUT actually plays.
4. Present authentic gameplay footage.
5. Showcase impressive ETS2 maps and modifications.
6. Present gaming equipment and accessories sold by JUT.
7. Display accurate product prices.
8. Make product discovery and enquiries easy.
9. Create a responsive desktop and mobile experience.
10. Use advanced but purposeful animations.
11. Maintain good performance, accessibility and security.
12. Keep the project easy to extend and maintain.

---

## 3. Brand Identity

Official identity:

- JUT GAMING
- JUT SHOT IT

Existing official assets:

- `public/branding/logo.png`
- `public/branding/jut shot.png`

These are existing user-provided assets.

### Branding Rules

- Preserve the original branding files.
- Do not redraw or replace the logo with an AI-generated logo.
- Do not distort or stretch logo proportions.
- Do not arbitrarily recolor the logo.
- Use suitable variants on dark backgrounds.
- Keep branding consistent across all pages.

### Brand Colors

| Name | Hex |
|---|---|
| Deep background | `#0B0C10` |
| Surface black | `#15151E` |
| Primary red | `#EE3E37` |
| White | `#FAFAF8` |
| Silver | `#B9BDC4` |
| Racing cyan | `#39C7FF` |
| Racing blue | `#1F5EFF` |
| Magenta | `#FF3BA7` |

Red is the main accent color. Cyan, blue and magenta may be used sparingly in simulation-related sections. Avoid excessive neon and glow effects.

---

## 4. Design Direction

The desired design is premium, cinematic, modern, interactive and professionally art-directed.

Design inspiration:

- Premium gaming portfolios
- Cinematic creator websites
- High-end automotive and racing websites
- Premium product presentation websites
- Editorial layouts
- Modern websites with advanced scroll animations

Reference: [details.so](https://www.details.so/inspo). Use it for motion and design inspiration only. Do not copy its identity, content or layout.

### Visual Principles

- Large visual elements
- Strong typography
- Intentional spacing
- Cinematic backgrounds
- Authentic gaming imagery
- High-quality product images
- Clear visual hierarchy
- Smooth transitions
- Controlled animations
- Consistent design language

### Avoid

- Generic AI website templates
- Excessive neon
- Unnecessary glow
- Repetitive card layouts
- Fake statistics
- Fake testimonials
- Fabricated achievements
- Invented personal information
- Excessive animations
- Unnecessary visual clutter

The website must feel like a real gaming creator's professionally designed digital platform.

---

## 5. Technology Stack

### Installed and in use

- React 18
- React DOM 18
- TypeScript 5.7
- Vite 6
- React Router 6
- Tailwind CSS 3
- GSAP 3 with ScrollTrigger
- Framer Motion 11
- Lucide React
- PostCSS and Autoprefixer

### Package scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Run TypeScript build checks and produce the Vite production build |
| `npm run preview` | Preview the production build locally |
| `npm run typecheck` | Run TypeScript build checks |

### Windows development commands

```powershell
npm.cmd ci
npm.cmd run dev
npm.cmd run typecheck
npm.cmd run build
npm.cmd run preview
```

`npm.cmd ci` restores the locked dependencies. The development server is normally available at `http://localhost:5173/`.

### Potential future backend

- Supabase PostgreSQL
- Supabase Authentication
- Supabase Storage
- Supabase Row Level Security

Supabase is not currently configured or implemented.

### Technical Rules

- Preserve the React + TypeScript + Vite architecture.
- Do not migrate to Next.js.
- Do not replace the current stack.
- Inspect installed packages before installing new dependencies.
- Avoid unnecessary libraries.
- Maintain strict TypeScript correctness.
- Use reusable components.
- Keep the application maintainable.

---

## 6. Existing Project Structure

```text
Jut Gaming/
├── public/
│   ├── branding/
│   ├── images/
│   └── videos/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/
│   │   └── ui/
│   ├── data/                 # currently reserved
│   ├── hooks/
│   ├── layouts/
│   ├── lib/
│   ├── pages/
│   └── styles/
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── README.md
├── tailwind.config.ts
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vercel.json              # Vercel history fallback for React Router routes
└── vite.config.ts
```

This is the actual top-level structure currently relevant to the project. Inspect the repository before changing or extending it. Preserve existing assets and source files.

Current implementation files include:

- `src/App.tsx` — React Router route declarations.
- `src/layouts/SiteLayout.tsx` — shared navigation, route outlet, focus-on-route-change, reduced-motion-aware hash scrolling and footer layout.
- `src/components/layout/Navigation.tsx` and `Footer.tsx` — shared desktop/mobile navigation and site footer.
- `src/components/ui/SectionHeading.tsx` and `PageSkeleton.tsx` — shared headings and reusable route-loading skeletons.
- `src/components/ui/BrandLogo.tsx` — shared navbar and About logo rendering; a presentation-only filter suppresses black pixels in the opaque approved asset.
- `src/components/layout/ScrollScenes.tsx` — route-scoped, reversible scroll reveals with reduced-motion and keyboard-focus support.
- `src/components/games/` — reusable game artwork slot and clickable game card.
- `src/data/games.ts` — centralized game profiles, verified platform/store links, requirements and replaceable media fields.
- `src/data/store/` and `src/components/store/` — racing catalogue data, filters and product cards with rights-gated image slots.
- `src/hooks/usePageMetadata.ts` — per-page document title and description management.
- `src/lib/gsap.ts` — shared GSAP/ScrollTrigger setup.
- `src/pages/` — homepage, dedicated portfolio pages, contact support, legal drafts and 404 page.
- `src/styles/global.css` — shared palette, typography, focus treatment and reduced-motion CSS.

---

## 7. Website Navigation and Routes

### Current implementation

| Route | Description |
|---|---|
| `/` | Homepage |
| `/about` | About JUT creator page |
| `/games` | Responsive three-game portfolio cards |
| `/games/euro-truck-simulator-2` | ETS2 editorial game profile |
| `/games/ghost-recon-breakpoint` | Ghost Recon Breakpoint editorial game profile |
| `/games/grand-theft-auto-v` | GTA V editorial game profile |
| `/gameplay` | Verified JUT gameplay gallery with an explicit no-footage state |
| `/maps-mods` | ETS2 map interests, mod categories and compatibility guidance |
| `/setup` | Racing-simulation interests and an unverified equipment inventory framework |
| `/store` | Unified Store catalogue, starting with Gaming Wheels |
| `/store/product/:id` | Shared product detail with verified components and compatibility |
| `/contact` | Contact pathways and verified TikTok link; no form or inbox |
| `/info/contact` | Contact / General Support |
| `/info/privacy` | Privacy Policy draft |
| `/info/terms` | Terms of Service draft |
| `/info/cookies` | Cookie Policy draft |
| `/info/account-data` | Account & Data Requests draft |
| `/info/copyright` | Copyright / DMCA draft |
| `*` | Dedicated 404 page |

Production routing is configured in the root `vercel.json`: Vercel serves the SPA entry point for direct route requests so React Router can resolve URLs such as `/games` on first load and refresh. This is a hosting fallback; it does not add or change application routes.

### Dedicated page implementation

- **About JUT (`/about`)** — creator introduction, three verified gaming interests, racing/setup interest, verified TikTok profile and closing route links.
- **Games (`/games`)** — responsive cards for Euro Truck Simulator 2, Tom Clancy's Ghost Recon Breakpoint and Grand Theft Auto V. Each card routes to a shared data-driven detail template with verified platforms, stores, editions, PC requirements and official media links.
- **Game details (`/games/:slug`)** — reusable editorial profile for game overview, JUT's creator-focused framing, game information, platform availability, edition-specific PC requirements, gameplay-media status and verified add-on/mod sources. Real publisher artwork is not embedded until its reuse permission is confirmed.
- **Gameplay (`/gameplay`)** — native-controls video gallery structure for future local clips. The current media folder has no videos, so the page explains that no JUT footage is available and does not substitute trailers.
- **Maps & Mods (`/maps-mods`)** — Eldorado, EAA, Brazil map expansions and ProMods interests; all compatibility is marked unverified, no files are distributed, and no external project URL is shown unless it can be verified.
- **Gaming Setup (`/setup`)** — confirmed racing-simulation interest and MOZA as a brand interest only. No equipment ownership, model, specification or photograph is claimed.
- **Store (`/store`)** — Gaming Wheels catalogue browsable by brand, category and verified platform, with shared product details, owner-controlled prices, supplied images and placeholders where needed. MOZA relationships are limited to verified evidence; other categories are coming soon. The catalogue does not assert stock, and compatibility must be confirmed. See `docs/store/MOZA_FINAL_IMAGE_AUDIT.md` and `docs/store/PLATFORM_COMPATIBILITY_REPORT.md`.
- **Contact (`/contact`)** — pathways for general questions, gaming content, store enquiries, privacy/account requests and problem reports. TikTok is the only confirmed public profile; there is no email, phone number, form or fake submission flow.

The dedicated pages use page-specific document titles and descriptions. The shared `SiteLayout` supplies the existing navigation and responsive footer. At the existing `md` breakpoint (768px), the desktop footer uses a three-panel, dark-charcoal card layout inspired by the broad visual direction of Steve Gaming's footer: JUT branding and copyright, Explore route chips with Support & Legal links, and Community Channels. Its background matches the site's existing `--color-ink` (`#0b0b10`), with panels using the site's charcoal surface palette. It uses JUT's own copy, destinations, and `jut shot.png` branding asset rather than another site's assets or content. At tablet widths from 768px to 1279px, the first two panels sit side by side and the Community Channels panel spans the row; at 1280px and wider, all three panels align in one row. Below 768px, a separate compact footer shows only branding (`logo.png` JT emblem, wordmark and tagline), the verified TikTok social tile, the six existing Support & Legal routes, and copyright with a red bottom accent. Explore and its links are intentionally absent from the mobile footer. TikTok is the only verified profile linked in either variant; YouTube, Instagram and X are shown only as unavailable, non-clickable rows on desktop and are omitted on mobile. The mobile footer reserves bottom safe-area/navigation clearance.

Legal and account/data information routes visibly state `DRAFT — NOT YET PUBLISHED`; they are not final policies or active request-submission systems.

### Further route proposals

| Route | Description |
|---|---|
| `/ets2-maps` | ETS2 Maps |
| `/ets2-mods` | ETS2 Mods |
| `/store/racing` | Racing equipment |
| `/store/accessories` | Gaming accessories |
| `/store/product/:slug` | Product details |
| `/games-for-purchase` | Games available for purchase |

These are future proposals. The three game detail routes above are implemented; inspect existing routes before adding other routes and avoid duplicates.

### Desktop Navigation

The current route-aware top navigation contains Home, About, Games, Gameplay, Maps & Mods, Setup, Store and Contact. The active route receives a visible red indicator. No dropdown navigation is currently implemented.

### Mobile Navigation

- A compact branded top header keeps the JUT logo left and hamburger right.
- The hamburger opens a compact upper-right glass drawer with all primary routes. Its width is 65vw, constrained to 220–270px and the available viewport; its scrollable height is limited to 75dvh and clears the bottom navigation. At 768px and above, the existing horizontal navigation remains in use.
- Escape closes the drawer; opening it moves focus to the first link, keyboard focus stays within the modal drawer, and closing restores focus to the trigger.
- While the drawer is open, background controls are inert and page scrolling is locked.
- Selecting a drawer route closes the drawer immediately.
- The floating glass bottom navigation contains exactly Home, Games, Gameplay, Setup and Store.
- The active route expands to show its label; the bar hides on downward scroll and returns on upward scroll.
- Safe-area insets, accessible labels, keyboard focus and reduced-motion behavior are supported.

All links must navigate to actual pages. Store categories without products are shown as coming soon, not as links to unfinished routes.

---

## 8. Homepage Requirements

The homepage is the main introduction to JUT GAMING.

### 8.1 Cinematic Hero

Required elements:

- JUT GAMING branding
- Strong headline
- Short creator introduction
- Authentic gameplay background where available
- Explore Games action
- Watch Gameplay action
- Cinematic transitions
- Responsive layout

Use authentic JUT gameplay. Do not fabricate JUT gameplay or present unrelated gameplay as JUT's own content. Any temporary generated concept image must be explicitly labeled and must not be presented as a photograph of JUT's actual setup.

The current hero uses a balanced desktop split: creator copy on the left and the configured temporary racing concept image on the right, with a restrained diagonal red seam. Tablet layouts stack that image after the introductory content. Below 768px, a separate truck concept forms the backdrop to the mobile introduction. Both generated concepts are described in their alt text and are not authentic JUT gameplay or equipment photographs. Their sources and intrinsic dimensions are centralized in `src/data/heroMedia.ts` for straightforward replacement with approved authentic media.

The hero must not force visitors to wait through a long intro.

### 8.2 About JUT

Introduce JUT GAMING and confirmed gaming interests only.

Do not invent biography, age, real-world achievements, gaming statistics, equipment specifications or personal information.

### 8.3 Featured Games

Confirmed initial games:

1. Euro Truck Simulator 2
2. Ghost Recon Breakpoint
3. Grand Theft Auto V

Each game should have authentic or officially permitted artwork, title, description, category and dedicated page link.

### 8.4 ETS2 Maps & Mods Preview

Introduce the ETS2 map and mod collection using authentic screenshots and approved sources.

### 8.5 Gameplay Highlights

Display selected videos and gameplay clips using real JUT content only.

### 8.6 Gaming Setup Preview

Showcase JUT's real setup only. Do not invent equipment details.

### 8.7 Gaming Store Preview

Show selected products with real images and verified prices.

### 8.8 Contact

Include verified social media and contact information.

Known TikTok: https://www.tiktok.com/@jutshotit

Do not invent other accounts or contact details.

---

## 9. Games Played by JUT

The Games page is a portfolio showcase, not automatically a game shop.

Initial confirmed games:

### Euro Truck Simulator 2

Category: Truck Simulation.

Potential content:

- Truck gameplay
- Maps
- Trucks and trailers
- Graphics modifications
- Weather modifications
- Environmental modifications
- Gameplay highlights

### Ghost Recon Breakpoint

Category: Tactical Action / Open World.

Potential content:

- Missions
- Tactical gameplay
- Highlights
- Screenshots
- Videos

### Grand Theft Auto V

Category: Action / Open World.

Potential content:

- Gameplay
- Highlights
- Screenshots
- Selected videos

Only add genuinely available content. Additional games require confirmation.

### Current portfolio implementation

The homepage and `/games` use reusable cards backed by `src/data/games.ts`; `/games/:slug` renders the matching shared detail template. Platform and store availability are taken from the linked publisher/store listings and are edition-specific. PC system requirements are shown only for the corresponding OS and edition, with source links beside each panel. GTA V Legacy and Enhanced are kept separate; the original GTA V launch date remains marked unverified because the publisher page reviewed did not confirm it.

The gameplay gallery contains only authentic local JUT clips. Until clips are supplied, the page displays an honest “coming soon” state and links to publisher media without embedding it as JUT gameplay. ETS2 links to its Steam Workshop but does not endorse individual mods or claim version compatibility; compatibility and dependencies must be verified on each author’s source page. Ghost Recon and GTA link only to official store editions/add-ons; no unverified mod catalog is presented.

Game-art and factual research, platform/requirements sources and licensing decisions are recorded in [`docs/games/GAME_MEDIA_SOURCES.md`](./docs/games/GAME_MEDIA_SOURCES.md). No publisher artwork is used until its website reuse permission is established.

---

## 10. ETS2 Maps and Mods

This is a major content section focused on visually impressive Euro Truck Simulator 2 maps and modifications.

The website must not make Tanzanian maps the main showcase.

Priority map interests:

- Eldorado
- EAA
- Brazil map expansions
- Promods
- Other high-quality compatible maps

These names indicate interests, not confirmed installations or support.

### Map Content

Every map entry should include:

- Map name
- Authentic screenshots
- Description
- Developer or publisher
- Official source link
- Compatibility information
- Supported ETS2 version, if verified
- Dependencies, if applicable
- Download or information link, where authorized

### Image Presentation

Prefer large landscape screenshots showing roads, mountains, forests, cities, bridges, countryside, vegetation, weather and environmental details. Avoid using only map-menu screenshots.

### Mod Categories

Possible categories:

- Maps
- Trucks
- Trailers
- Graphics
- Weather
- Sound
- Environment
- Other modifications

Only publish categories with actual verified content.

### Compatibility

Do not invent compatibility information. Verify game versions and dependencies from developers or trusted sources. Do not redistribute paid mod files or imply that paid mods are free.

**Current Stage 4.4 implementation:** `/maps-mods` lists the named map interests and general mod categories. No compatibility has been verified, no map screenshots or official project URLs were available for this implementation, and the website does not host or distribute mod files.

---

## 11. Gameplay Page

The Gameplay page is a media showcase.

Possible content:

- Gameplay videos
- Highlights
- Live-stream clips
- Featured moments
- Game-specific video categories

Use authentic JUT videos. Known potential source: JUT's TikTok account, https://www.tiktok.com/@jutshotit.

Each video entry may include:

- Thumbnail
- Title
- Game
- Description
- Duration, if known
- Original video link

Do not invent views, likes or video performance. Optimize loading and use lazy loading where appropriate.

**Current Stage 4.3 implementation:** `/gameplay` has a data-driven native `<video controls>` gallery structure. `public/videos/` currently contains only `.gitkeep`, so the page displays an intentional no-footage state. It does not show third-party trailers as JUT content.

---

## 12. Gaming Setup Page

The Setup page showcases JUT's real equipment.

Possible categories:

- Gaming laptop or desktop
- Monitor
- Racing wheel
- Wheel base
- Pedals
- Shifter
- Racing cockpit
- Gaming keyboard
- Mouse
- Headset
- Other gaming equipment

These are possible categories, not confirmed ownership. Only show confirmed equipment and authentic photos.

Do not invent hardware models, specifications or prices. Use professional image galleries and restrained animations.

**Current Stage 4.5 implementation:** `/setup` documents racing simulation as a confirmed interest and MOZA as a brand interest only. No specific equipment ownership or specifications are confirmed; no setup photographs are present.

---

## 13. Gaming Store

The Gaming Store is a separate commercial section.

### 13.1 Racing and Simulation Equipment

Potential products:

- MOZA steering wheels
- MOZA wheel bases
- MOZA pedals
- MOZA shifters
- MOZA accessories
- PXN racing wheels
- PXN pedals
- PXN shifters
- Racing simulation components
- Other verified racing equipment

### 13.2 PC Gaming Accessories

Potential products:

- Gaming keyboards
- Gaming mice
- Flash drives
- Gaming headsets
- Controllers
- Other PC accessories

Only publish products confirmed by JUT.

### 13.3 Product Cards

Every product card should include:

- Real product image
- Product name
- Brand
- Price
- Availability
- Short description
- View Details action
- Enquiry or order action

### 13.4 Product Details

Each product page should include:

- Product name
- Brand
- Product gallery
- Accurate price
- Description
- Specifications
- Availability
- Enquiry or order action
- Related products

### 13.5 Product Prices

All prices must be confirmed. Do not invent prices. Use the correct currency. Display prices clearly and explain delivery fees separately.

### 13.6 Product Availability

Possible statuses:

- In Stock
- Available on Order
- Out of Stock
- Contact for Availability

Use only accurate statuses.

---

## 14. Games for Purchase

The Games page showcases JUT's interests. The Games for Purchase section lists games customers may obtain through authorized sources.

Potential listings:

- Euro Truck Simulator 2
- Ghost Recon Breakpoint
- Grand Theft Auto V
- Other confirmed titles

Each listing may include official artwork, title, platform, description, verified price and authorized purchase source.

Prefer official stores and authorized sellers. Do not sell pirated games, unauthorized copies or stolen keys. Do not invent prices or availability. Make external purchase destinations clear.

---

## 15. Image and Media Sourcing

### ETS2 Imagery

Priority sources:

- Official map developer websites
- Official mod pages
- Authorized community pages
- Sources permitting the intended website use

Search for authentic gameplay screenshots of Eldorado, EAA, Brazil map expansions, Promods and other verified maps.

### Product Imagery

Prefer:

- Official MOZA website
- Official PXN website
- Other official equipment manufacturers
- Authorized distributors with image usage permission

### JUT Gameplay Imagery

Only JUT's own authentic gameplay may be represented as JUT's content. Never misrepresent third-party gameplay as JUT's.

### Image Rules

- Do not use generated images as representations of JUT's actual gameplay, setup or products. Any explicitly approved temporary generated concept imagery must be visibly identified as concept art.
- Do not fabricate gameplay screenshots.
- Do not fabricate product images.
- Do not use unrelated stock images as authentic content.
- Do not hotlink fragile URLs when approved local copies are possible.
- Respect copyright and licensing.
- Preserve attribution information.
- If usage permission is unclear, do not publish the image.

### Game Media Research

`docs/games/GAME_MEDIA_SOURCES.md` records the official publisher/store pages researched for the initial three-game portfolio, verified platform and PC-requirement sources, and the current artwork-rights status. Official artwork is visible on publisher/store pages, but no reuse grant for this website was established during research; no game artwork was downloaded, hosted, hotlinked or represented as licensed. The reusable `GameArtwork` component accepts an approved local image and descriptive alt text when permission is documented. Until then, it renders a clearly labeled rights-pending state rather than a substitute game cover.

### Asset Organization

Suggested organization:

```text
public/
├── branding/
├── images/
│   ├── games/
│   ├── ets2/
│   │   ├── maps/
│   │   ├── trucks/
│   │   ├── mods/
│   │   └── graphics/
│   ├── gameplay/
│   ├── setup/
│   └── store/
│       ├── moza/
│       ├── pxn/
│       ├── keyboards/
│       ├── mice/
│       └── other/
└── videos/
    ├── hero/
    ├── gameplay/
    └── highlights/
```

This is suggested only. Inspect existing files before creating or moving directories.

### Asset Attribution

Maintain an attribution record containing:

- Filename
- Source URL
- Creator or manufacturer
- Associated game or product
- Usage permission
- Date obtained

**Inspected current inventory:** `public/branding/logo.png` and `public/branding/jut shot.png` are present. `public/images/` contains the supplied game images and the generated concepts `Cinematic Red-Lit Sim Racing Setup.png` and `Black Scania Truck at Sunset.png`; `public/videos/` contains only `.gitkeep`. The homepage hero loads the concepts through `src/data/heroMedia.ts`, describes them in alt text, and does not present them as authentic JUT equipment or gameplay. No authentic gameplay video, highlight clips, map screenshots or setup photographs are available.

---

## 16. Motion and Interactions

Use the installed GSAP, ScrollTrigger and Framer Motion.

**Current implementation:** route-scoped GSAP/ScrollTrigger reveals play and reverse as content crosses viewport boundaries, with shorter movements on mobile and no reveals when reduced motion is requested. Scrolling remains native; triggers and listeners are cleaned up on route changes. No gameplay video is autoplayed; local clips, when added, use native controls.

### Reusing scroll reveals

`ScrollScenes` runs once in the shared site layout. Existing section headings, paragraphs, images, figures, articles and marked game cards retain their automatic reveals. Future content inside the layout can opt in without creating a ScrollTrigger:

```tsx
<section>
  <h2 data-reveal="left">A new section</h2>
  <div data-reveal-stagger>
    <article data-reveal="image">First card</article>
    <article data-reveal="scale">Second card</article>
    <article data-reveal="up">Third card</article>
  </div>
</section>
```

`data-reveal` supports `up`, `left`, `right`, `image` (mask and subtle scale), and `scale`; use `none` to prevent independent reveals on an element and its descendants. An animated ancestor can still move or hide that subtree. `data-reveal-stagger` reveals its direct children with the existing short stagger; each child can choose a variant. Explicit targets can also be used outside sections, within the shared main content. Avoid adding separate reveal attributes to descendants unless a nested animation is intentional.

The shared system observes added and removed content and changes to reveal attributes, so dynamically rendered content participates without route reloads. It cleans up each target when removed, and cleans up all observers and triggers on route changes or reduced-motion changes. Focused content is made visible immediately.

### Hero Motion

- Logo reveal
- Typography entrance
- Gameplay transitions
- Controlled parallax
- Smooth CTA interactions

### Page Transitions

- Smooth route transitions
- Consistent navigation behavior
- No unnecessary loading delays

### Games

- Image reveals
- Subtle hover effects
- Smooth visual transitions

### ETS2 Maps

- Large image reveals
- Gallery transitions
- Controlled horizontal scrolling where appropriate

### Gaming Store

- Product image transitions
- Hover interactions
- Gallery navigation
- Smooth detail-page transitions

### Mobile

Simplify complex motion and do not sacrifice performance.

### Motion Restrictions

- No scroll hijacking
- No excessive parallax
- No constant distracting movement
- No long forced intro
- No blocked navigation
- Respect `prefers-reduced-motion`

---

## 17. Responsive Design

All pages must work on desktop, laptop, tablet and mobile.

Test navigation, dropdowns, hero, games, image galleries, video players, product grids, product details, forms, contact links and footer.

Requirements:

- No horizontal overflow
- No overlapping elements
- No broken layouts
- Accessible controls
- Proper image ratios
- Optimized loading
- Appropriate touch targets

Mobile must be intentionally designed, not simply scaled down.

---

## 18. Ordering Model — Pending Approval

The final ordering workflow has not been selected.

### Option A — WhatsApp Enquiries

Visitors view products and contact JUT through WhatsApp.

### Option B — Website Order Request

Visitors submit product enquiries or order requests through a website form.

### Option C — Full E-commerce

Visitors use cart, checkout and online payments.

Do not implement checkout or payment systems until the owner explicitly approves the model. Initial product presentation can be implemented independently.

---

## 19. Backend and Supabase

Supabase is a possible future backend.

Potential capabilities:

- Product management
- Product categories
- Product images
- Product pricing
- Product availability
- Order enquiries
- Customer contact information
- Content management

Backend implementation requires a separate approved specification.

Rules:

- Do not create unnecessary database tables.
- Do not delete database records.
- Do not alter schemas without approval.
- Do not expose service-role keys.
- Never hardcode credentials.
- Use environment variables.
- Apply Row Level Security.
- Validate and authorize backend operations.

The public portfolio must remain accessible without login. Do not introduce authentication unless approved.

---

## 20. Security and Privacy

- Validate user inputs.
- Sanitize submitted content.
- Secure API routes.
- Protect secrets.
- Validate file uploads.
- Limit upload sizes and allowed formats.
- Apply appropriate authorization.
- Avoid collecting unnecessary personal information.
- Avoid exposing private information.

Never commit `.env` files or credentials.

---

## 21. SEO and Performance

- Unique page titles
- Meta descriptions
- Open Graph metadata
- Semantic HTML
- Accessible image descriptions
- Optimized image formats
- Lazy loading
- Video loading optimization
- Responsive media
- Proper heading hierarchy
- Descriptive page URLs

Do not add fake SEO claims or structured data. Use accurate creator and website information.

**Current implementation:** `usePageMetadata` sets a page-specific `<title>` and meta description for About, Games, Gameplay, Maps & Mods, Setup, Contact and `/info/contact`. Open Graph metadata and performance analytics are not implemented.

### Global skeleton loading

All page modules are lazy-loaded in `src/App.tsx`. Their Suspense boundary is inside `SiteLayout`, so route loading preserves the shared navigation and footer instead of replacing the whole application with a generic loading message.

`src/components/ui/PageSkeleton.tsx` provides `SkeletonBlock`, `SkeletonText`, `SkeletonCircle`, `SkeletonImage`, `SkeletonCard`, `SkeletonGrid` and `PageSkeleton`. Route-specific compositions cover the homepage, About, Games, Gameplay, Maps & Mods, Gaming Setup, Store, Contact, Contact Support, each legal/account information route, and the 404 page. Skeleton shapes use the existing dark surfaces, responsive content widths and media ratios; they're decorative, non-focusable and hidden from assistive technology while a contextual live status and `aria-busy` communicate loading. A restrained CSS shimmer stops under `prefers-reduced-motion`.

These skeletons appear only while a lazy route module is pending. Store data is local, with approved product images where available and placeholders otherwise; its skeleton does not invent products or prices. Local branding images continue to render as normal content.

---

## 22. Git and Deployment Policy

Repository: https://github.com/venBoi24/jut_gaming-

Branches:

- `main` — production
- `development` — active development

Mandatory rules:

1. Always inspect the current branch.
2. Work on `development`.
3. Never create another repository.
4. For every approved and completed website task, review the complete diff, run required checks, and commit the reviewed changes on `development`.
5. Fetch remote branches and confirm `main` has no unexpected changes or unsafe divergence before merging.
6. Merge `development` into `main` with a normal merge; stop if conflicts or unexpected changes occur.
7. Push `main` and verify the Vercel Production deployment reaches `Ready` before reporting release success.
8. Stop and report if checks fail or deployment fails; never bypass branch protection or force-push.
9. Preserve existing user changes and do not discard uncommitted work.
10. Do not expose credentials.
11. Do not rewrite Git history.
12. Do not perform destructive Git commands.

---

## 23. Development Workflow

### Before Editing

1. Inspect the repository.
2. Check the current branch.
3. Check Git status.
4. Inspect relevant files.
5. Inspect existing components.
6. Inspect installed dependencies.
7. Identify existing functionality.
8. Identify missing assets.
9. Identify unclear requirements.

### During Implementation

1. Work only within approved scope.
2. Reuse existing components.
3. Preserve existing functionality.
4. Avoid unnecessary dependencies.
5. Keep code organized.
6. Avoid unrelated refactoring.
7. Preserve user data.
8. Stop if a destructive or unapproved change is required.

### After Implementation

1. Run TypeScript checks.
2. Run lint where available.
3. Run production build.
4. Test desktop.
5. Test mobile.
6. Test navigation.
7. Test interactions.
8. Check console errors.
9. Check image and video loading.
10. Report unresolved issues.

Do not claim that tests passed unless they were executed.

---

## 24. Project Phases and Priorities

### Implementation status

| Stage | Status | Scope |
|---|---|---|
| Stage 1 — Routing & Shared Layout | Complete; merged to `main` | React Router paths, shared site layout, footer and 404 route |
| Stage 2 — Desktop & Mobile Navigation | Complete; merged to `main` | Route-aware desktop nav; mobile header, five-item glass nav and drawer |
| Stage 3 — Homepage Redesign | Complete; merged to `main` | Cinematic homepage using verified creator information and branded fallbacks |
| Stage 3A — Full-width Desktop Refinement | Complete; merged to `main` | Responsive desktop content width up to the shared 1720px maximum |
| Stage 3B — Footer & Support/Legal Foundations | Complete; merged to `main` | Shared footer, contact support route and clearly marked legal drafts |
| Stage 4.1 — About JUT | Complete; merged to `main`; browser QA verified | Verified creator interests, TikTok link and route links |
| Stage 4.2 — Games | Complete; merged to `main`; browser QA verified | ETS2, Ghost Recon Breakpoint and GTA V profiles |
| Stage 4.3 — Gameplay | Complete; merged to `main`; browser QA verified | Data-driven local-video gallery and honest no-footage state |
| Stage 4.4 — Maps & Mods | Complete; merged to `main`; browser QA verified | Map interests, mod categories and unverified compatibility notes |
| Stage 4.5 — Gaming Setup | Complete; merged to `main`; browser QA verified | Racing-simulation interest and unverified equipment inventory framework |
| Stage 4.6 — Contact | Complete; merged to `main`; browser QA verified | Contact pathways and verified TikTok profile; no fake form |
| Stage 4.7 — Games Portfolio | Implemented locally; artwork approval pending | Responsive game cards, three shared-template detail routes, verified store/platform facts, edition-specific PC requirements and rights-pending artwork slots |
| Global Skeleton Loading System | Implemented and browser-validated | Context-aware route fallbacks, shared layout preservation and reduced-motion support |
| Glass Navigation & Cinematic Homepage Refinement | Implemented locally; browser QA pending | Desktop/mobile glass navigation, five-item mobile bottom bar, 50/50 cinematic racing hero with diagonal seam, four-item feature bar and Google Font loading |

### Phase 1 — Project Foundation

**Status: COMPLETED**

Included:

- React and TypeScript setup
- Vite
- Tailwind CSS
- Core layout
- Initial navigation
- Footer
- Initial homepage structure
- GSAP foundation

Known commit: `ab40516`<br>
Branch: `development`

### Phase 2 — Homepage Foundation

**Status: IMPLEMENTED — RELEASED TO MAIN**

Implemented:

- Hero
- About JUT
- Games
- Gameplay Highlights
- Mods & Maps
- Gaming Setup
- Gaming Equipment
- Contact
- Footer

Relevant files:

- `src/pages/HomePage.tsx`
- `src/components/layout/Navigation.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/ui/SectionHeading.tsx`
- `src/components/ui/Reveal.tsx`
- `src/styles/global.css`
- `tailwind.config.ts`

The homepage uses the clearly labeled temporary racing concept image in `public/images/Cinematic Red-Lit Sim Racing Setup.png`, configured in `src/data/heroMedia.ts`. It is not authentic JUT setup photography or gameplay footage.

Phase 2 is included in the Stage 1–4 release merged to `main`; it has no separate Phase 2-only release commit. Phase 2 work must not be discarded.

### Phase 3 — Visual Review and Homepage Refinement

**Status: COMPLETED — RELEASED TO MAIN**

- Homepage redesign and full-width desktop refinement are implemented.
- Homepage visual sections use verified information and branded fallbacks where media is absent.
- Footer, support information and legal draft foundations are present.
- Dedicated page work is tracked as Stages 4.1–4.6 above.

### Phase 6 — Gaming Store

**Status: PLANNED — NOT IMPLEMENTED**

- Store homepage
- MOZA category
- PXN category
- PC accessories category
- Product details
- Product galleries
- Verified prices
- Availability

Ordering workflow remains pending approval.

### Phase 7 — Games for Purchase

**Status: PLANNED**

- Authorized game listings
- Official game artwork
- Platform information
- Purchase links
- Verified pricing

### Phase 8 — Backend and Ordering

**Status: PLANNED ONLY AFTER APPROVAL**

- Supabase integration
- Product data
- Storage
- Order enquiries
- Security policies

### Phase 9 — Quality Assurance and Launch

**Status: Stage 4 QA and production release complete; broader review remains pending**

- Stage 4 route, responsive, navigation and link QA is recorded below.
- The Stage 1–4 implementation was merged into `main`, pushed to GitHub and deployed by Vercel at [jutgaming.vercel.app](https://jutgaming.vercel.app).
- Full production security and performance review remain pending. Approved and completed website tasks follow the default release workflow in Section 22; report production success only after Vercel status is verified.

### Stage 4 verification record

**Executed:** 2026-12-19 against the local Vite development server using the browser/Playwright. No screenshots were captured, as requested.

- Loaded all 13 requested routes (`/`, `/about`, `/games`, `/gameplay`, `/maps-mods`, `/setup`, `/contact`, `/info/contact`, `/info/privacy`, `/info/terms`, `/info/cookies`, `/info/account-data` and `/info/copyright`) at 320, 360, 390, 430, 768, 1024, 1280, 1366, 1440, 1600 and 1920px: 143 route/viewport checks. Every route returned successfully and rendered an H1; no horizontal page overflow, heading extending beyond the viewport, or broken `<img>` was found. `/store` was additionally smoke-tested at desktop width as the existing foundation route.
- Checked desktop hero copy/artwork placement on the homepage and six dedicated pages at 1024, 1280, 1366, 1440, 1600 and 1920px: 42 combinations, with no detected overlap.
- Checked local navigation targets across the routes, including eight in-page/contact support fragment links: every route and fragment target exists, and the contact support links scroll their target into view.
- Confirmed the desktop navigation renders its route links. At mobile width, confirmed the bottom navigation route activation, drawer open, first-link focus, Tab/Shift+Tab focus wrapping, Escape close and focus restoration, and drawer close after route selection. Scrolling down hides the mobile header and bottom navigation; scrolling up restores both.
- Verified the Contact page's TikTok links point to `https://www.tiktok.com/@jutshotit` and open with `rel="noopener noreferrer"`. WhatsApp is not an anchor, and the Contact page has no submission form.
- Emulated reduced motion and confirmed the homepage logo remains static. The reveal/navigation and hash-scroll code paths respect reduced-motion preferences.
- Browser run reported zero console errors, uncaught page errors, failed HTTP responses, or broken image assets. React Router v7 future-flag notices were present; reduced-motion emulation also produced the Framer Motion reduced-motion informational warning.
- `npm.cmd run typecheck`: passed.
- `npm.cmd run build`: passed.
- `git diff --check`: passed.

The browser checks found and corrected responsive and interaction issues: the homepage hero heading overlapped its visual at medium desktop widths; the legal-draft heading, homepage “Maps and modifications” heading and Maps & Mods compatibility heading overflowed at narrow widths; and Contact support links did not scroll to their hash targets after client-side navigation. The mobile drawer was also updated to keep keyboard focus within its modal and reliably close after Escape or route selection.

### Global skeleton loading verification

**Executed:** 2026-12-19 in the browser against the local Vite server. No screenshots were captured.

- Audited the route tree and found one shared Suspense boundary around all routes, including the shared layout; all route components are lazy-loaded. No application data-fetch loading states or `loading="lazy"` page images are currently implemented.
- Observed the contextual page skeleton while fresh lazy routes loaded. The shared navigation and footer remained available; route skeletons exposed an accessible status, marked their content busy, and disappeared when the route rendered. Contact support hash navigation was checked after lazy loading.
- Checked all 15 route outcomes, including the catch-all 404, at 320, 360, 390, 430, 768, 1024, 1280, 1366, 1440, 1600 and 1920px: 165 route/viewport combinations. Every route rendered its heading and shared navigation/footer; no horizontal overflow or broken images were found. No skeleton remained after route loading completed.
- Browser listeners reported zero console errors, uncaught page errors or failed requests. Existing React Router v7 future-flag warnings remain informational.
- Emulated reduced motion: the skeleton shimmer pseudo-element reported `animation-name: none`; with no preference it reported `skeleton-shimmer` at 1.7 seconds. An About-to-Setup client-side transition recorded no Layout Shift entries.
- A network-throttled run was not completed. The local site currently has no remote data/image loading paths; route skeletons cover lazy JavaScript module loading only.
- `npm.cmd run typecheck`: passed.
- `npm.cmd run build`: passed.
- `git diff --check`: passed.

### Premium cinematic footer verification

**Original mobile footer release:** 2026-12-19 against the local Vite server. This record describes the initial unified-footer release; the viewport-specific correction and latest checks follow.

- The initial footer used the `logo.png` JT emblem above a JUT GAMING wordmark and tagline, with a TikTok tile, Support & Legal links, and copyright.
- The subsequent viewport-specific correction kept that compact design on mobile only and restored the exact pre-redesign desktop footer from Git history at 768px and wider.

**Mobile/desktop footer correction:** 2026-12-19, local Vite browser QA. No screenshot files were saved.

- Restored the desktop footer from the parent of commit `3e604fa` (before the unified footer redesign), including its contact banner, social row, branding, Explore and Support & Legal columns, copyright and desktop spacing. Its TikTok URL and all eight Explore and six Support & Legal destinations remain unchanged.
- Kept the four-section compact design exclusively below 768px; the mobile footer omits Explore, unverified social platforms and the WhatsApp teaser. TikTok links to `https://www.tiktok.com/@jutshotit` in a new tab with `rel="noopener noreferrer"`.
- Verified responsive rendering at 320, 390, 430, 768, 1024, 1280, 1440 and 1920px. Below 768px, only the mobile footer is displayed; at and above 768px, only the restored desktop footer is displayed. The 768px tablet breakpoint intentionally uses the desktop layout, matching the existing `md` navigation breakpoint.
- No horizontal overflow; the mobile logo loads, six mobile Support & Legal links fit their two-column layout, and the footer ends after its accent with only the intentional safe-area/mobile-navigation clearance. Desktop Explore and support links remain present and use their pre-redesign destinations.
- Click-tested all 14 desktop Explore and Support & Legal destinations and all six mobile Support & Legal destinations. Browser listeners reported no console errors, uncaught page errors or failed requests. Existing React Router future-flag messages remain informational warnings.
- `npm.cmd run typecheck`, `npm.cmd run build` and `git diff --check`: passed.

**Desktop reference-inspired restyle:** The desktop-only footer adapts the broad rounded-panel composition of [Steve Gaming](https://www.stevegaming.com/) using JUT's branding, copy, existing routes and verified social destination, while matching the site's dark-charcoal background and surfaces. It contains branding/copyright, Explore and Support & Legal, and Community Channels panels. TikTok remains the only clickable social profile; YouTube, Instagram and X remain explicitly unlinked. The mobile footer and its 768px visibility breakpoint are unchanged. Browser QA confirmed that only the mobile footer is visible at 320, 390 and 430px, while only the desktop footer is visible at 768, 1024, 1280, 1440 and 1920px. The desktop layout uses two panels plus a full-width Community Channels panel from 768px through 1279px, and three columns at 1280px and wider; neither footer variant has horizontal overflow at those test widths. The eight Explore and six Support & Legal destinations remain present; TikTok uses the verified profile in a new tab with `noopener noreferrer`. Reduced-motion styling disables channel transitions. `npm.cmd run typecheck`, `npm.cmd run build` and `git diff --check` passed.

---

## 25. Current Asset Status

### Confirmed branding assets

- `public/branding/logo.png`
- `public/branding/jut shot.png`

### Inspected media directories

- `public/images/Cinematic Red-Lit Sim Racing Setup.png` — temporary generated racing setup concept, visibly labeled in the homepage hero; not authentic JUT equipment photography or gameplay
- `public/videos/` — contains only `.gitkeep`; no confirmed media files

### Missing or unconfirmed assets

- Authentic hero gameplay video
- Authentic gameplay highlights
- Confirmed ETS2 map screenshots
- Publisher game artwork with verified reuse permission or user-provided licensed alternatives; see `docs/games/GAME_MEDIA_SOURCES.md`
- Authentic setup photographs
- Confirmed product photographs
- Confirmed product names
- Confirmed product specifications
- Confirmed product prices
- Confirmed product availability
- Additional verified social links

Do not fabricate missing content.

---

## 26. Coding Agent Rules

The Coding Agent must follow this master guide.

### Mandatory Behavior

- Read this README before every major task.
- Inspect existing implementation before editing.
- Ask questions when requirements are unclear.
- Use only confirmed information.
- Preserve all existing work.
- Preserve branding.
- Preserve the technology stack.
- Use authentic media.
- Verify image permissions.
- Verify product details.
- Verify map compatibility.
- Maintain responsive layouts.
- Maintain TypeScript correctness.
- Report blockers honestly.
- Ask before destructive changes.
- Ask before database changes.
- Follow the default release workflow in Section 22 for approved, completed website changes.

### Prohibited Behavior

- Do not invent JUT's identity.
- Do not invent gameplay.
- Do not fabricate product prices.
- Do not invent product availability.
- Do not invent map compatibility.
- Do not use AI-generated images as authentic media.
- Do not redistribute paid mods.
- Do not use unauthorized game copies.
- Do not introduce unnecessary admin dashboards.
- Do not introduce unapproved payment systems.
- Do not replace the existing project architecture.
- Do not delete user data.
- Do not release untested or broken changes, bypass branch protection, or force-push.

If a task conflicts with this guide, stop and ask for clarification. Stop before release if required checks fail, `main` has unexpected divergence, a merge conflict occurs, or Vercel reports a failed deployment.

---

## Mobile Experience & Glassmorphism Navigation

This is an additional mandatory design requirement for the entire JUT GAMING website.

### 1. App-like Mobile Experience

The mobile website must feel like a premium modern mobile application, not merely a compressed desktop website.

Requirements:

- Mobile-first responsive design.
- Dedicated mobile layouts.
- Smooth page transitions.
- Touch-friendly controls.
- Optimized image and video presentation.
- No horizontal overflow.
- Proper mobile spacing and typography.
- Respect device safe areas.
- Maintain excellent performance.

### 2. Glassmorphism Floating Bottom Navigation

Implement a floating bottom navigation experience on mobile.

Visual requirements:

- Translucent glass background.
- Backdrop blur.
- Subtle border.
- Restrained shadow.
- Rounded pill or floating rounded-container shape.
- Dark glass appearance consistent with JUT GAMING branding.
- Primary red active-state accent (`#EE3E37`).

### 3. Expanding Active Labels

The bottom navigation must support animated expanding labels.

Behavior:

- Inactive navigation items display compact icons.
- The currently active item expands to reveal its text label.
- The active label expands and collapses smoothly.
- Active page must be visually obvious.
- Use appropriate accessibility labels.
- Navigation must remain usable on narrow mobile screens.
- Avoid excessive movement or layout instability.

### 4. Navigation Behavior

- Use dedicated website routes.
- Active state must follow the current route.
- Navigation must work across all relevant pages.
- Ensure navigation does not cover page content.
- Respect mobile safe-area insets.
- Support keyboard and screen-reader accessibility where applicable.

### 5. Desktop and Tablet Behavior

- Keep the desktop top navigation.
- Do not unnecessarily introduce the floating mobile bottom bar on desktop.
- Use appropriate tablet navigation depending on available width.

### 6. Technical Requirements

- Reuse the existing React, TypeScript, Tailwind CSS and Framer Motion stack.
- Do not introduce unnecessary dependencies.
- Respect `prefers-reduced-motion`.
- Ensure smooth scrolling and page navigation.
- Test at narrow mobile viewport widths.

### 7. Design Quality

The result should resemble a premium mobile gaming application.

Avoid:

- Cheap-looking glass effects.
- Excessive blur.
- Oversized navigation.
- Too many navigation items competing for space.
- Labels that overlap.
- Navigation covering important content.

---

## 27. Pending Business and Design Decisions

| Decision | Status |
|---|---|
| Product ordering workflow | PENDING |
| WhatsApp vs website order form vs checkout | PENDING |
| Product currency | PENDING |
| Actual product prices | PENDING |
| Product inventory and availability | PENDING |
| Confirmed MOZA product models | PENDING |
| Confirmed PXN product models | PENDING |
| Other products sold | PENDING |
| Product shipping/delivery arrangements | PENDING |
| Games available for purchase | PENDING |
| Additional game list | PENDING |
| Authentic JUT hero video | PENDING |
| Actual setup photographs | PENDING |
| Final page design approval | PENDING |
| Supabase backend requirements | PENDING |

Do not resolve pending decisions through assumptions.

---

## 28. Final Project Standard

The final JUT GAMING platform must combine:

### Creator Portfolio

- Professional JUT identity
- Games played
- Authentic gameplay
- Gaming setup
- Contact and social media

### ETS2 Community Content

- High-quality maps
- EAA
- Eldorado
- Brazil expansions
- Promods
- Trucks
- Mods
- Graphics and weather content

### Gaming Store

- MOZA racing equipment
- PXN racing equipment
- Steering wheels
- Wheel bases
- Pedals
- Shifters
- Gaming keyboards
- Gaming mice
- Flash drives
- Other verified accessories

The finished website must be cinematic, modern, responsive, fast, accessible and professionally designed.

Most important principles:

**Authenticity over fabricated content.**

**Quality over speed.**

**Motion with purpose.**

**Clear separation between portfolio and store.**

**Preservation of existing work.**

**Owner approval before consequential changes.**

This document is the authoritative JUT GAMING Project Master Guide.
