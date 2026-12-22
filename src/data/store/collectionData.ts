import type { StoreProduct } from './catalogue'

export const platforms = ['PC', 'PlayStation', 'Xbox'] as const
export type Platform = typeof platforms[number]
export type PlatformInfo = {
  supported: Platform[]
  note?: string
  source: string
}

const moza = (supported: Platform[], source: string, note?: string): PlatformInfo => ({ supported, source, note })
const pxn = (model: string): PlatformInfo => ({
  supported: ['PC', 'PlayStation', 'Xbox'],
  note: 'PlayStation support is PS4 only. Check the game, controller and connection requirements; PS3 and Switch support is not confirmed here.',
  source: `https://www.e-pxn.com/products/racing-wheel/${model}`,
})

// Console claims for standalone components do not imply that a complete setup is included.
const verifiedPlatforms: Record<string, PlatformInfo> = {
  'astro-a20': {
    supported: ['PC', 'PlayStation'],
    note: 'The pictured blue/white version is for PlayStation and PC/Mac. An additional transmitter is required for Xbox.',
    source: 'https://www.logitechg.com/en-us/shop/p/a20-gen-2',
  },
  'hyperx-cloud-iii': {
    supported: ['PC', 'PlayStation', 'Xbox'],
    note: 'Also compatible with Nintendo Switch, Mac and mobile devices; connection requirements vary.',
    source: 'https://row.hyperx.com/products/hyperx-cloud-iii-wired-gaming-headset',
  },
  'sony-dualsense-edge': {
    supported: ['PC', 'PlayStation'],
    note: 'PlayStation support is PS5. PC features vary by game and connection.',
    source: 'https://www.playstation.com/en-us/accessories/dualsense-edge-wireless-controller/',
  },
  'razer-wolverine-v3-pro': {
    supported: ['PC', 'Xbox'],
    source: 'https://www.razer.com/console-controllers/razer-wolverine-v3-pro',
  },
  'xbox-wireless-controller-carbon-black': {
    supported: ['PC', 'Xbox'],
    note: 'Xbox also lists iOS and Android support; check device and game compatibility.',
    source: 'https://www.xbox.com/en-US/accessories/controllers/xbox-wireless-controller',
  },
  'pxn-v9-gen2': pxn('v9-gen2'),
  'pxn-v900-gen2': pxn('v900-gen2'),
  'pxn-v99': { ...pxn('v99'), note: 'PlayStation support is PS4 only; PS5 is not supported. Check game and connection requirements. PC X-input mode has no feedback.' },
  'moza-r3-racing-bundle-pc': moza(['PC'], 'https://mozaracing.com/products/r3-racing-bundle-pc'),
  'moza-r3-racing-bundle-xbox': moza(['PC', 'Xbox'], 'https://mozaracing.com/products/r3-racing-bundle-xbox'),
  'moza-r5-pro-bundle': moza(['PC'], 'https://mozaracing.com/products/r5-pro-bundle'),
  'moza-r5s-pro': moza(['PC', 'PlayStation'], 'https://mozaracing.com/products/r5s-pro', 'PlayStation game and peripheral support varies; PC compatibility is not tested or endorsed by Sony.'),
  'moza-r16s-bundle': moza(['PlayStation'], 'https://mozaracing.com/products/r16s-bundle', 'PlayStation game and peripheral support varies; check the complete configuration with MOZA.'),
  'moza-r9-cs-bundle': moza(['PC'], 'https://mozaracing.com/products/r9-cs-bundle'),
  'moza-r9-v3-and-cs-with-srp2-bundle': moza(['PC'], 'https://mozaracing.com/products/r9-v3-and-cs-with-srp2-bundle'),
  'moza-r9-v3-and-ks-with-srp2-bundle': moza(['PC'], 'https://mozaracing.com/products/r9-v3-and-ks-with-srp2-bundle'),
  'moza-r9-fsr2-bundle': moza(['PC'], 'https://mozaracing.com/products/r9-fsr2-bundle'),
  'moza-r9-gs-bundle': moza(['PC'], 'https://mozaracing.com/products/r9-gs-bundle'),
  'moza-r9-ks-bundle': moza(['PC'], 'https://mozaracing.com/products/r9-ks-bundle'),
  'moza-r9-rs-bundle': moza(['PC'], 'https://mozaracing.com/products/r9-rs-bundle'),
  'moza-r9-vgs-bundle': moza(['PC'], 'https://mozaracing.com/products/r9-vgs-bundle'),
  'moza-r12-cs-bundle': moza(['PC'], 'https://mozaracing.com/products/r12-cs-bundle'),
  'moza-r12-fsr2-bundle': moza(['PC'], 'https://mozaracing.com/products/r12-fsr2-bundle'),
  'moza-r12-gs-bundle': moza(['PC'], 'https://mozaracing.com/products/r12-gs-bundle'),
  'moza-r12-ks-bundle': moza(['PC'], 'https://mozaracing.com/products/r12-ks-bundle'),
  'moza-r12-rs-bundle': moza(['PC'], 'https://mozaracing.com/products/r12-rs-bundle'),
  'moza-r12-vgs-bundle': moza(['PC'], 'https://mozaracing.com/products/r12-vgs-bundle'),
  'moza-r9-wheelbase': moza(['PC'], 'https://mozaracing.com/products/r9-wheelbase', 'Xbox support is disputed in MOZA documentation; confirm with MOZA.'),
  'moza-r12-wheelbase': moza(['PC'], 'https://mozaracing.com/products/r12-wheelbase', 'Xbox support is disputed in MOZA documentation; confirm with MOZA.'),
  'moza-r16-ultra': moza(['PC', 'Xbox'], 'https://mozaracing.com/products/r16-ultra', 'Xbox requires a compatible ESX wheel, sold separately; game and peripheral support varies.'),
  'moza-r16s-ultra': moza(['PC', 'PlayStation', 'Xbox'], 'https://mozaracing.com/products/r16s-ultra', 'A compatible wheel is required. Xbox requires an ESX wheel sold separately; PlayStation game and peripheral support varies.'),
  'moza-r21-ultra': moza(['PC', 'Xbox'], 'https://mozaracing.com/products/r21-ultra', 'Xbox requires a compatible ESX wheel, sold separately; game and peripheral support varies.'),
  'moza-r25-ultra': moza(['PC', 'Xbox'], 'https://mozaracing.com/products/r25-ultra', 'Xbox requires a compatible ESX wheel, sold separately; game and peripheral support varies.'),
  'moza-esx-steering-wheel': moza(['PC', 'Xbox'], 'https://mozaracing.com/products/esx-steering-wheel', 'Requires a compatible wheel base; game and peripheral support varies.'),
  'moza-srp-pedals': moza(['PC'], 'https://mozaracing.com/products/srp-pedals'),
  'moza-srp2-pedals': moza(['PC'], 'https://mozaracing.com/products/srp2-pedals'),
  'moza-crp2-pedals': moza(['PC'], 'https://mozaracing.com/products/crp2-pedals', 'Connects to PC via USB; console use depends on a compatible setup.'),
  'moza-mbooster-pedal-set': moza(['PC'], 'https://mozaracing.com/products/mbooster-pedal-set', 'The active pedal requires its external power supply and USB connection.'),
  'moza-hgp-shifter': moza(['PC'], 'https://mozaracing.com/products/hgp-shifter'),
  'moza-sgp-shifter': moza(['PC'], 'https://mozaracing.com/products/sgp-shifter'),
  'moza-hbp-handbrake': moza(['PC'], 'https://mozaracing.com/products/hbp-handbrake'),
  'moza-phf-kit': moza(['PC'], 'https://mozaracing.com/products/phf-kit', 'Connect the control box to PC or to a compatible MOZA base, not both simultaneously.'),
  'moza-multi-function-stalks': moza(['PC'], 'https://mozaracing.com/products/multi-function-stalks'),
}

export function getPlatformInfo(product: StoreProduct): PlatformInfo | undefined {
  return verifiedPlatforms[product.id]
}

const wheelbaseSeries: Record<string, string> = {
  'moza-r9-wheelbase': 'R9',
  'moza-r12-wheelbase': 'R12',
  'moza-r16-ultra': 'R16',
  'moza-r16s-ultra': 'R16',
  'moza-r21-ultra': 'R21',
  'moza-r25-ultra': 'R25',
}
const includedBaseNames: Record<string, string> = {
  'R3 direct-drive wheel base': 'R3',
  'R5 Pro wheel base': 'R5',
  'R5S Pro wheel base': 'R5',
}

export function getWheelbaseSeries(product: StoreProduct): string[] {
  if (product.brand !== 'MOZA') return []
  const series = new Set<string>()
  if (wheelbaseSeries[product.id]) series.add(wheelbaseSeries[product.id])
  product.includedComponents?.forEach((component) => {
    const value = (component.productId && wheelbaseSeries[component.productId]) || includedBaseNames[component.name]
    if (value) series.add(value)
  })
  return [...series]
}

const pxnModels: Record<string, string> = {
  'pxn-v9-gen2': 'V9 Gen2',
  'pxn-v900-gen2': 'V900 Gen2',
  'pxn-v99': 'V99',
}

export function getPxnModel(product: StoreProduct): string | undefined {
  return pxnModels[product.id]
}
