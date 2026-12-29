export interface GamePlatform {
  name: string
  details: string
  storeUrl?: string
}

export interface GameRequirementTier {
  operatingSystem: string
  processor: string
  memory: string
  graphics: string
  storage: string
}

export interface GameRequirementSet {
  edition: string
  minimum: GameRequirementTier
  recommended: GameRequirementTier
  sourceUrl: string
}

export interface GameProfile {
  slug: string
  number: string
  title: string
  category: string
  description: string
  about: string
  whyJut: string
  developer: string
  publisher: string
  initialRelease: string
  engine: string
  platforms: GamePlatform[]
  storeLinks: { label: string; url: string }[]
  officialMediaUrl: string
  artwork?: { src: string; alt: string; width: number; height: number }
  screenshots: { src: string; alt: string }[]
  requirements: GameRequirementSet[]
  addOns?: { label: string; description: string; url: string }[]
  modifications?: { label: string; description: string; url: string }[]
}

const ets2Steam = 'https://store.steampowered.com/app/227300/Euro_Truck_Simulator_2/'
const breakpointSteam =
  'https://store.steampowered.com/app/2231380/Tom_Clancys_Ghost_Recon_Breakpoint/'
const gtaLegacySteam = 'https://store.steampowered.com/app/271590/Grand_Theft_Auto_V_Legacy/'
const gtaEnhancedSteam = 'https://store.steampowered.com/app/3240220/Grand_Theft_Auto_V_Enhanced/'
const ubisoftBreakpoint =
  'https://www.ubisoft.com/en-gb/games/tom-clancys-ghost-recon-breakpoint'
const rockstarGta = 'https://www.rockstargames.com/gta-v'

export const gameProfiles: GameProfile[] = [
  {
    slug: 'euro-truck-simulator-2',
    number: '01',
    title: 'Euro Truck Simulator 2',
    category: 'Driving simulation',
    description:
      'Take to the long roads, plan freight journeys and explore a broad European map in SCS Software’s trucking simulator.',
    about:
      'Euro Truck Simulator 2 is a driving and business simulation. Players deliver cargo across a large network of European roads, build a trucking company and expand a fleet while exploring cities and routes.',
    whyJut:
      'ETS2 brings together the slower pace of simulation, route planning and the satisfaction of a long journey. Its maps and creator-made modifications also make it a natural fit for the driving and simulation side of JUT GAMING.',
    developer: 'SCS Software',
    publisher: 'SCS Software',
    initialRelease: '18 October 2012',
    engine: 'Prism3D',
    platforms: [
      {
        name: 'PC',
        details: 'Windows, macOS and SteamOS + Linux (Steam listings).',
        storeUrl: ets2Steam,
      },
    ],
    storeLinks: [
      { label: 'Buy on Steam', url: ets2Steam },
      { label: 'Official SCS game site', url: 'https://eurotrucksimulator2.com/' },
    ],
    officialMediaUrl: 'https://eurotrucksimulator2.com/',
    artwork: {
      src: '/images/games/ets2/ets%202.jpg',
      alt: 'Euro Truck Simulator 2 game image supplied by JUT GAMING.',
      width: 682,
      height: 386,
    },
    screenshots: [],
    requirements: [
      {
        edition: 'Windows PC · base game',
        sourceUrl: ets2Steam,
        minimum: {
          operatingSystem: 'Windows 10 64-bit',
          processor: 'Intel Core i5-6400 or AMD Ryzen 3 1200 or similar',
          memory: '8 GB RAM',
          graphics: 'NVIDIA GeForce GTX 660, AMD Radeon RX 460 or Intel HD 630 (2 GB VRAM)',
          storage: '25 GB available space',
        },
        recommended: {
          operatingSystem: 'Windows 10 64-bit',
          processor: 'Intel Core i5-9600 or AMD Ryzen 5 3600 or similar',
          memory: '12 GB RAM',
          graphics: 'NVIDIA GeForce GTX 1660 or AMD Radeon RX 590 (2 GB VRAM)',
          storage: '25 GB available space',
        },
      },
      {
        edition: 'macOS · base game',
        sourceUrl: ets2Steam,
        minimum: {
          operatingSystem: 'macOS 11 (Big Sur)',
          processor: 'Quad-core CPU, 3.3 GHz',
          memory: '8 GB RAM',
          graphics: 'Intel HD 630 or similar (2 GB VRAM)',
          storage: '25 GB available space',
        },
        recommended: {
          operatingSystem: 'macOS 11 (Big Sur)',
          processor: 'Quad-core CPU, 4.6 GHz',
          memory: '12 GB RAM',
          graphics: 'NVIDIA GeForce GTX 1660 or similar (2 GB VRAM)',
          storage: '25 GB available space',
        },
      },
      {
        edition: 'Linux · base game',
        sourceUrl: ets2Steam,
        minimum: {
          operatingSystem: 'Ubuntu 12.04',
          processor: 'Quad-core CPU, 3.3 GHz',
          memory: '8 GB RAM',
          graphics: 'Intel HD 630 or similar (2 GB VRAM)',
          storage: '25 GB available space',
        },
        recommended: {
          operatingSystem: 'Ubuntu 12.04',
          processor: 'Quad-core CPU, 4.6 GHz',
          memory: '12 GB RAM',
          graphics: 'NVIDIA GeForce GTX 1660 or similar (2 GB VRAM)',
          storage: '25 GB available space',
        },
      },
    ],
    modifications: [
      {
        label: 'Steam Workshop',
        description:
          'Community-created content is available through the game’s Steam Workshop. Check each creator’s notes for current-version compatibility and dependencies; no individual mod is endorsed here.',
        url: 'https://steamcommunity.com/app/227300/workshop/',
      },
    ],
    addOns: [
      {
        label: 'Official DLC catalogue',
        description: 'Browse current map expansions and other add-ons on the official store page.',
        url: ets2Steam,
      },
    ],
  },
  {
    slug: 'ghost-recon-breakpoint',
    number: '02',
    title: 'Tom Clancy’s Ghost Recon Breakpoint',
    category: 'Tactical action',
    description:
      'A tactical third-person shooter built around survival, stealth, strategic choices and open-world missions.',
    about:
      'Ghost Recon Breakpoint is a tactical third-person shooter set in an open world. Its official product descriptions highlight solo and cooperative play, stealth, strategy, gear customization and missions across varied terrain.',
    whyJut:
      'Breakpoint adds a different rhythm to the JUT GAMING line-up: tactical movement, open-world discovery and missions that reward deliberate choices. It gives the portfolio a focused action experience alongside simulation and sandbox play.',
    developer: 'Ubisoft Paris',
    publisher: 'Ubisoft',
    initialRelease: '4 October 2019',
    engine: 'Not confirmed in the publisher/store sources reviewed',
    platforms: [
      {
        name: 'PC',
        details: 'Windows PC; Steam and Ubisoft Connect availability.',
        storeUrl: breakpointSteam,
      },
      {
        name: 'PlayStation 4',
        details: 'Listed by Ubisoft for the original console release.',
        storeUrl: ubisoftBreakpoint,
      },
      {
        name: 'Xbox One',
        details: 'Listed by Ubisoft for the original console release.',
        storeUrl: ubisoftBreakpoint,
      },
    ],
    storeLinks: [
      { label: 'Buy on Steam', url: breakpointSteam },
      { label: 'Official Ubisoft game page', url: ubisoftBreakpoint },
    ],
    officialMediaUrl: ubisoftBreakpoint,
    artwork: {
      src: '/images/games/ghost-recon/breakpoint.jpg',
      alt: 'Ghost Recon Breakpoint game image supplied by JUT GAMING.',
      width: 3840,
      height: 2160,
    },
    screenshots: [],
    requirements: [
      {
        edition: 'Windows PC · Steam listing',
        sourceUrl: breakpointSteam,
        minimum: {
          operatingSystem: 'Windows 10 64-bit',
          processor: 'AMD Ryzen 3 1200 at 3.1 GHz or Intel Core i5-4460 at 3.2 GHz',
          memory: '8 GB RAM',
          graphics:
            'AMD Radeon R9 280X or NVIDIA GeForce GTX 960 (4 GB VRAM, Shader Model 5.0)',
          storage: '67 GB available space',
        },
        recommended: {
          operatingSystem: 'Windows 10 64-bit',
          processor: 'AMD Ryzen 5 1600 at 3.2 GHz or Intel Core i7-6700K at 4.0 GHz',
          memory: '8 GB RAM',
          graphics:
            'AMD Radeon RX 480 or NVIDIA GeForce GTX 1060 (6 GB VRAM, Shader Model 5.0)',
          storage: '67 GB available space',
        },
      },
    ],
    addOns: [
      {
        label: 'Official editions and add-ons',
        description:
          'The Steam listing identifies the available editions and Year 1 Pass. Check the current publisher/store listing for regional availability and contents.',
        url: breakpointSteam,
      },
    ],
  },
  {
    slug: 'grand-theft-auto-v',
    number: '03',
    title: 'Grand Theft Auto V',
    category: 'Action · open world',
    description:
      'Explore Los Santos and Blaine County through a story-led open world and a wide range of player-directed activities.',
    about:
      'Grand Theft Auto V follows three protagonists whose lives intersect in Los Santos. Its open-world structure combines story missions, exploration, driving and optional online play. PC store listings now distinguish the Legacy and Enhanced editions.',
    whyJut:
      'GTA V brings open-world freedom and variety to the collection. The city setting leaves room to explore, drive and choose different activities, making it a clear contrast to ETS2’s routes and Breakpoint’s tactical missions.',
    developer: 'Rockstar North',
    publisher: 'Rockstar Games',
    initialRelease:
      'Original date not verified; Steam PC releases: Legacy (14 April 2015) and Enhanced (4 March 2025)',
    engine: 'Not confirmed in the publisher/store sources reviewed',
    platforms: [
      {
        name: 'PC',
        details:
          'Steam lists both Legacy and Enhanced editions; system requirements below are separated by edition.',
        storeUrl: gtaEnhancedSteam,
      },
      {
        name: 'PlayStation 5',
        details: 'Current-generation console version featured by Rockstar.',
        storeUrl: rockstarGta,
      },
      {
        name: 'Xbox Series X|S',
        details: 'Current-generation console version featured by Rockstar.',
        storeUrl: rockstarGta,
      },
    ],
    storeLinks: [
      { label: 'GTA V Enhanced on Steam', url: gtaEnhancedSteam },
      { label: 'GTA V Legacy on Steam', url: gtaLegacySteam },
      { label: 'Official Rockstar game page', url: rockstarGta },
    ],
    officialMediaUrl: rockstarGta,
    artwork: {
      src: '/images/games/gta-v/gta%20v.jfif',
      alt: 'Grand Theft Auto V game image supplied by JUT GAMING.',
      width: 736,
      height: 426,
    },
    screenshots: [],
    requirements: [
      {
        edition: 'Windows PC · Legacy edition (Steam)',
        sourceUrl: gtaLegacySteam,
        minimum: {
          operatingSystem: 'Windows 10 64-bit',
          processor:
            'Intel Core 2 Quad Q6600 at 2.40 GHz or AMD Phenom 9850 Quad-Core at 2.5 GHz',
          memory: '4 GB RAM',
          graphics: 'NVIDIA 9800 GT 1 GB or AMD HD 4870 1 GB',
          storage: '125 GB available space',
        },
        recommended: {
          operatingSystem: 'Windows 10 64-bit',
          processor: 'Intel Core i5-3470 at 3.2 GHz or AMD X8 FX-8350 at 4 GHz',
          memory: '8 GB RAM',
          graphics: 'NVIDIA GTX 660 2 GB or AMD HD 7870 2 GB',
          storage: '125 GB available space',
        },
      },
      {
        edition: 'Windows PC · Enhanced edition (Steam)',
        sourceUrl: gtaEnhancedSteam,
        minimum: {
          operatingSystem: 'Windows 10 (latest service pack)',
          processor: 'Intel Core i7-4770 or AMD FX-9590',
          memory: '8 GB RAM',
          graphics: 'NVIDIA GeForce GTX 1630 4 GB or AMD Radeon RX 6400 4 GB',
          storage: '105 GB available space; SSD required',
        },
        recommended: {
          operatingSystem: 'Windows 11',
          processor: 'Intel Core i5-9600K or AMD Ryzen 5 3600',
          memory: '16 GB RAM',
          graphics: 'NVIDIA GeForce RTX 3060 8 GB or AMD Radeon RX 6600 XT 8 GB',
          storage: '105 GB available space; SSD with DirectStorage compatibility',
        },
      },
    ],
    addOns: [
      {
        label: 'Official PC editions',
        description:
          'Legacy and Enhanced have different PC requirements and features. Review the matching store listing before purchasing or installing.',
        url: gtaEnhancedSteam,
      },
    ],
  },
]

export function getGameProfile(slug: string | undefined) {
  return gameProfiles.find((game) => game.slug === slug)
}
