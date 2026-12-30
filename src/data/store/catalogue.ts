import mozaProducts from './moza-products.json'

export const wheelCategories = [
  'Wheel Bases', 'Steering Wheels', 'Pedals', 'Shifters',
  'Handbrakes', 'Dashboards', 'Accessories', 'Bundles',
] as const

export type WheelCategory = typeof wheelCategories[number]

export type ProductComponent = {
  name: string
  productId?: string
  note?: string
  sourceUrl?: string
}

export type ProductImage = {
  src: string
  alt: string
  identity: 'verified'
  rights: 'confirmed'
}

export type ColorVariant = {
  name: string
  image: ProductImage
}

export type StoreProduct = {
  id: string
  name: string
  brand: string
  category: WheelCategory | PeripheralCategory
  model: string
  productType: string
  publicationStatus: 'published' | 'draft'
  lifecycleStatus?: 'historical' | 'end-of-life' | 'availability unverified'
  subcategory: string
  sourceUrl: string
  description?: string
  specifications: string[]
  platforms?: string
  compatibility?: string
  includedComponents?: ProductComponent[]
  includedComponentsComplete?: boolean
  compatibleComponents?: ProductComponent[]
  optionalAccessories?: ProductComponent[]
  requiredAccessories?: ProductComponent[]
  sellingPriceTZS?: number
  priceUsd?: number
  mobileImageZoom?: boolean
  image?: ProductImage
  gallery?: ProductImage[]
  variants?: ColorVariant[]
}

export type WheelProduct = StoreProduct & { brand: 'MOZA' | 'PXN'; category: WheelCategory }

function getWheelCategory(subcategory: string): WheelCategory {
  switch (subcategory) {
    case 'Wheel Bases': return 'Wheel Bases'
    case 'Steering Wheels':
    case 'Racing Wheels': return 'Steering Wheels'
    case 'Pedals': return 'Pedals'
    case 'Shifters': return 'Shifters'
    case 'Handbrakes': return 'Handbrakes'
    case 'Digital Dashes': return 'Dashboards'
    case 'Racing Bundles': return 'Bundles'
    default: return 'Accessories'
  }
}

export const storeCategories = [
  'Gaming Wheels',
  'Gaming Mice',
  'Gaming Keyboards',
  'Gaming Headsets',
  'Gaming Microphones',
  'Controllers',
  'Gaming Accessories',
] as const

export type PeripheralCategory = Exclude<typeof storeCategories[number], 'Gaming Wheels'>
export type StoreCategory = typeof storeCategories[number]

export function storeCategoryPath(category: StoreCategory): string {
  return `/store/${category.toLowerCase().replace(/ /g, '-')}`
}

type ProductDetails = Partial<Pick<StoreProduct, 'description' | 'specifications' | 'platforms' | 'compatibility' | 'includedComponents' | 'includedComponentsComplete' | 'compatibleComponents' | 'optionalAccessories' | 'requiredAccessories'>>

const productImage = (path: string, alt: string): ProductImage => ({
  src: `/images/store/products/${path}`, alt, identity: 'verified', rights: 'confirmed',
})

const mozaImage = (category: string, filename: string, alt: string) =>
  productImage(`MOZA/${category}/MOZA_${filename}.webp`, alt)
const mozaBundleImage = (filename: string, alt: string) =>
  productImage(`MOZA/RACING BUNDLES/${filename}.png`, alt)
const pxnImage = (model: 'V9' | 'V900', view: string, alt: string) =>
  productImage(`PXN/${model} GEN 2/PXN_${model}_GEN2_${view}.png`, alt)
const pxnV99Image = (filename: string, alt: string) =>
  productImage(`PXN/V99/${filename}.png`, alt)

const ownerProductSettings: Record<string, Partial<Pick<StoreProduct, 'sellingPriceTZS' | 'priceUsd' | 'image' | 'gallery' | 'publicationStatus'>>> = {
  'moza-r12-wheelbase': { image: mozaImage('WHEEL BASES', 'R12_V2_Wheel_Base', 'MOZA R12 V2 wheel base') },
  'moza-r16-ultra': { image: mozaImage('WHEEL BASES', 'R16_Ultra_Wheel_Base', 'MOZA R16 Ultra wheel base') },
  'moza-r16s-ultra': { image: mozaImage('WHEEL BASES', 'R16S_Ultra_Wheel_Base', 'MOZA R16S Ultra wheel base') },
  'moza-r21-ultra': { image: mozaImage('WHEEL BASES', 'R21_Ultra_Wheel_Base', 'MOZA R21 Ultra wheel base') },
  'moza-r25-ultra': { image: mozaImage('WHEEL BASES', 'R25_Ultra_TrueTorque_Wheel_Base', 'MOZA R25 Ultra True Torque wheel base') },
  'moza-r9-wheelbase': { image: mozaImage('WHEEL BASES', 'R9_V3_Wheel_Base', 'MOZA R9 V3 wheel base') },
  'moza-cs-pro-wheel': { image: mozaImage('STEERING WHEEL', 'CS_Pro_Steering_Wheel', 'MOZA CS Pro steering wheel') },
  'moza-cs-v2p-wheel': { image: mozaImage('STEERING WHEEL', 'CS_V2P_Steering_Wheel', 'MOZA CS V2P steering wheel') },
  'moza-esx-steering-wheel': { image: mozaImage('STEERING WHEEL', 'ESX_Steering_Wheel', 'MOZA ESX steering wheel') },
  'moza-ford-gtd-wheel': { image: mozaImage('STEERING WHEEL', 'Ford_Mustang_GTD_Steering_Wheel', 'MOZA Ford Mustang GTD steering wheel') },
  'moza-fsr2-formula-wheel': { image: mozaImage('STEERING WHEEL', 'FSR2_Formula_Wheel', 'MOZA FSR2 Formula wheel') },
  'moza-gs-v2p-gt-wheel': { image: mozaImage('STEERING WHEEL', 'GS_V2P_GT_Wheel', 'MOZA GS V2P GT wheel') },
  'moza-ks-pro-wheel': { image: mozaImage('STEERING WHEEL', 'KS_Pro_GT_Steering_Wheel', 'MOZA KS Pro GT steering wheel') },
  'moza-ks-gt-wheel': { image: mozaImage('STEERING WHEEL', 'KS_Steering_Wheel', 'MOZA KS steering wheel') },
  'moza-lamborghini-essenza-scv12-wheel': { image: mozaImage('STEERING WHEEL', 'Lamborghini_Essenza_SCV12_Steering_Wheel', 'MOZA Essenza SCV12 steering wheel') },
  'moza-porsche-mission-r-wheel': { image: mozaImage('STEERING WHEEL', 'Porsche_Mission_R_Steering_Wheel', 'MOZA Porsche Mission R steering wheel') },
  'moza-rs-v2-wheel': { image: mozaImage('STEERING WHEEL', 'RS_V2_Steering_Wheel', 'MOZA RS V2 steering wheel') },
  'moza-vision-gs-wheel': { image: mozaImage('STEERING WHEEL', 'Vision_GS_Wheel', 'MOZA Vision GS wheel') },
  'moza-revuelto-sim-wheel': { image: mozaImage('STEERING WHEEL', 'x_Revluelto_Sim_Racing_Steering_Wheel', 'MOZA Revuelto sim racing steering wheel') },
  'moza-crp2-pedals': { image: mozaImage('PEDALS', 'CRP2_Load_Cell_Pedals', 'MOZA CRP2 throttle and brake pedals') },
  'moza-mbooster-active-pedal': { image: mozaImage('PEDALS', 'mBooster_Active_Pedal', 'MOZA mBooster active pedal') },
  'moza-mbooster-pedal-set': { image: mozaImage('PEDALS', 'mBooster_Pedal_Set_with_CRP2_Throttle', 'MOZA mBooster pedal set with CRP2 throttle') },
  'moza-srp-pedals': { image: mozaImage('PEDALS', 'SR_P_Pedals', 'MOZA SR-P throttle and brake pedals') },
  'moza-srp2-pedals': { image: mozaImage('PEDALS', 'SR_P2_Pedals', 'MOZA SRP2 throttle and brake pedals') },
  'moza-crp2-clutch': { image: mozaImage('PEDALS', 'CRP2_Load_Cell_Clutch_Pedal', 'MOZA CRP2 clutch pedal') },
  'moza-srp-clutch': { image: mozaImage('PEDALS', 'SR_P_Clutch_Pedal', 'MOZA SR-P clutch pedal') },
  'moza-srp2-clutch': { image: mozaImage('PEDALS', 'SR_P2_Clutch_Pedal', 'MOZA SRP2 clutch pedal') },
  'moza-srp-lite-clutch': { image: mozaImage('PEDALS', 'SR_P_Lite_Clutch_Pedal', 'MOZA SR-P Lite clutch pedal') },
  'moza-srp-lite2-clutch-pedal': { image: mozaImage('PEDALS', 'SR_P_Lite2_Clutch_Pedal', 'MOZA SRP Lite2 clutch pedal') },
  'moza-hgp-shifter': { image: mozaImage('SHIFTERS', 'HGP_Shifter', 'MOZA HGP shifter') },
  'moza-sgp-shifter': { image: mozaImage('SHIFTERS', 'SGP_Sequential_Shifter', 'MOZA SGP sequential shifter') },
  'moza-active-shifter': { image: mozaImage('SHIFTERS', 'Active_Shifter', 'MOZA Active Shifter shown with two interchangeable levers') },
  'moza-active-shifter-knob': { image: mozaImage('SHIFTERS', 'Active_Shifter_Knob', 'MOZA Active Shifter knob') },
  'moza-tsw-truck-wheel': { image: mozaImage('STEERING WHEEL', 'TSW_Truck_Wheel', 'MOZA TSW truck steering wheel with RGB button clusters and shift lights') },
  'moza-truck-wheel-clamp': { image: mozaImage('RACING ACCESSORIES', 'Truck_Wheel_Clamp', 'MOZA clamp for the truck wheel') },
  'moza-desktop-mounting-bundle': { image: mozaImage('RACING ACCESSORIES', 'Desktop_Shifter_Handbrake_Mount', 'MOZA desktop shifter and handbrake mounting bundle') },
  'moza-trucking-bundle': { image: mozaBundleImage('moza_truck_bundle_1', 'MOZA Trucking Bundle with truck wheel, R5 base, pedals and clamp') },
  'moza-r5-pro-truck-bundle': { image: mozaBundleImage('r5_pro_truck_bundle_1', 'MOZA R5 Pro truck driving simulator bundle') },
  'moza-hbp-handbrake': { image: mozaImage('HANDBRAKES', 'HANDBRAKE', 'MOZA HBP handbrake') },
  'moza-cm2-dash': { image: mozaImage('RACING DASHBOARDS', 'CM2_HD_Racing_Dashboard', 'MOZA CM2 HD racing dashboard') },
  'moza-universal-mounting-plate': { image: mozaImage('RACING ACCESSORIES', 'Universal_Mounting_Plate', 'MOZA universal mounting plate shown with equipment for context') },
  'moza-table-clamp': { image: mozaImage('RACING ACCESSORIES', 'R5_R9_Table_Clamp', 'MOZA table clamp') },
  'moza-mbooster-extension-plate': { image: mozaImage('RACING ACCESSORIES', 'mBooster_Base_Extension_Plate', 'MOZA mBooster base extension plate') },
  'moza-mbooster-base-plate': { image: mozaImage('RACING ACCESSORIES', 'mBooster_Base_Plate', 'MOZA mBooster base plate') },
  'moza-phf-kit': { image: mozaImage('RACING ACCESSORIES', 'Haptic_Feedback_Kit', 'MOZA pedal haptic feedback kit') },
  'moza-phf-module': { image: mozaImage('RACING ACCESSORIES', 'Passive_Haptic_Feedback_Kit', 'MOZA pedal haptic feedback module') },
  'moza-srp-lite2-brake-performance-kit': { image: mozaImage('RACING ACCESSORIES', 'SR_P_Lite2_Brake_Performance_Kit', 'MOZA SRP Lite2 brake performance kit') },
  'moza-srp-lite2-throttle-clutch-performance-kit': { image: mozaImage('RACING ACCESSORIES', 'SRP_Lite2_Throttle_Clutch_Performance_Kit', 'MOZA SRP Lite2 throttle and clutch performance kit') },
  'moza-srp2-rear-support-bracket': { image: mozaImage('RACING ACCESSORIES', 'SRP2_Rear_Support_Bracket', 'MOZA SRP2 rear support bracket shown on pedals') },
  'moza-srp-lite-kit': { image: mozaImage('RACING ACCESSORIES', 'SR_P_Lite_Performance_Kit', 'MOZA SR-P Lite performance kit') },
  'moza-esx-formula-mod': { image: mozaImage('RACING ACCESSORIES', 'ES_Formula_Wheel_Mod', 'MOZA ES formula wheel mod shown on a steering wheel') },
  'moza-esx-12inch-mod': { image: mozaImage('RACING ACCESSORIES', 'ESX_12_Inch_Wheel_Mod', 'MOZA ES series 12-inch wheel mod shown on a steering wheel') },
  'moza-moza-qr': { image: mozaImage('RACING ACCESSORIES', 'Quick_Release_Adapter', 'MOZA quick release adapter shown on a wheel') },
  'moza-paddles-add-on-kit': { image: mozaImage('RACING ACCESSORIES', 'Paddles_Add_on_Kit', 'MOZA paddles add-on kit') },
  'moza-universal-hub': { image: mozaImage('RACING ACCESSORIES', 'Universal_Hub_Kit', 'MOZA universal hub kit') },
  'moza-crp2-inversion': { image: productImage('MOZA/RACING ACCESSORIES/MOZA-CRP2-Inversion-Kit-_1000x1000_1_converted.png', 'MOZA CRP2 inversion kit with pedals shown for context') },
  'moza-multi-function-stalks': {
    image: productImage('MOZA/RACING ACCESSORIES/Multi-function-Stalks-1.png', 'MOZA multi-function stalks'),
    gallery: [productImage('MOZA/RACING ACCESSORIES/Multi-function-Stalks-4-png.png', 'MOZA multi-function stalks installed on a wheel and base, shown for context')],
  },
  'moza-r16s-bundle': { image: mozaBundleImage('R16S_Ultra_Bundle', 'MOZA R16S Ultra racing simulator') },
  'moza-r3-racing-bundle-pc': { image: mozaBundleImage('r3_bundle_pc_0803', 'MOZA R3 racing wheel and pedals for PC') },
  'moza-r3-racing-bundle-xbox': { image: mozaBundleImage('R3_Xbox_PC-1_0803', 'MOZA R3 racing wheel and pedals for Xbox and PC') },
  'moza-r5-pro-bundle': { image: mozaBundleImage('moza_r5_pro_bundle_1', 'MOZA R5 Pro racing simulator') },
  'moza-r5s-pro': { image: mozaBundleImage('moza-r5s-pro-product-01', 'MOZA R5S Pro racing simulator') },
  'moza-r12-cs-bundle': { image: mozaBundleImage('R12CSV2P_082_1eac3e3a-6000-4a38-824d-abb56e29745f', 'MOZA R12 V2 and CS V2P bundle') },
  'moza-r12-fsr2-bundle': { image: mozaBundleImage('R12-V2-b_7da1cfd3-cf3a-47ed-9db5-7fd2ad29dd65', 'MOZA R12 V2 and FSR2 bundle') },
  'moza-r12-gs-bundle': { image: mozaBundleImage('R12GSV2P_082_cb364481-ebb0-42f1-8a15-1bbba75ea907', 'MOZA R12 V2 and GS V2P bundle') },
  'moza-r12-ks-bundle': { image: mozaBundleImage('R12KS_9b75beb3-8e00-4561-b705-04ceaf26223a', 'MOZA R12 V2 and KS bundle') },
  'moza-r12-rs-bundle': { image: mozaBundleImage('R12RSV2_082_366d78d9-7fa1-48a9-9e47-f9501a09ed6c', 'MOZA R12 V2 and RS V2 bundle') },
  'moza-r12-vgs-bundle': { image: mozaBundleImage('5-VGS_R12_65242e64-e3f5-4c21-ad14-25ff87782bbd', 'MOZA R12 V2 and Vision GS bundle') },
  'moza-r21-ultra-fsr2-crp2-bundle': { image: mozaBundleImage('R21_FSR2_CRP2-2064', 'MOZA R21 Ultra and FSR2 with CRP2 bundle') },
  'moza-r25-ultra-fsr2-crp2-bundle': { image: mozaBundleImage('R25_FSR2_CRP2-2065', 'MOZA R25 Ultra and FSR2 with CRP2 bundle') },
  'moza-r25-ultra-gs-v2p-crp2-bundle': { image: mozaBundleImage('R25_GSV2P_CRP2', 'MOZA R25 Ultra and GS V2P with CRP2 bundle') },
  'moza-r25-ultra-rs-v2-crp2-bundle': { image: mozaBundleImage('R25_RSV2_CRP2', 'MOZA R25 Ultra and RS V2 with CRP2 bundle') },
  'moza-r9-cs-bundle': { image: mozaBundleImage('R9CSV2P_0829', 'MOZA R9 V3 and CS V2P bundle') },
  'moza-r9-v3-and-cs-with-srp2-bundle': { image: mozaBundleImage('r9-v3-and-cs-v2p-with-srp2-bundle', 'MOZA R9 V3 and CS V2P with SRP2 bundle') },
  'moza-r9-fsr2-bundle': { image: mozaBundleImage('R9-V3-b_d78d75dc-d732-4b2e-9b4f-384d3da34825', 'MOZA R9 V3 and FSR2 bundle') },
  'moza-r9-gs-bundle': { image: mozaBundleImage('R9GSV2P_082_57b78918-e332-47c4-905a-a0804a31a0fd', 'MOZA R9 V3 and GS V2P bundle') },
  'moza-r9-ks-bundle': { image: mozaBundleImage('R9KS_6fc5b181-64af-41fe-a4f8-d357eba410da', 'MOZA R9 V3 and KS bundle') },
  'moza-r9-v3-and-ks-with-srp2-bundle': { image: mozaBundleImage('R9V3_ks_SRP2_1', 'MOZA R9 V3 and KS with SRP2 bundle') },
  'moza-r9-rs-bundle': { image: mozaBundleImage('R9RSV2', 'MOZA R9 V3 and RS V2 bundle') },
  'moza-r9-vgs-bundle': { image: mozaBundleImage('6-VGS_R9_226cb299-117e-4894-a755-0998ce68aec8', 'MOZA R9 V3 and Vision GS bundle') },
  'pxn-v99': {
    sellingPriceTZS: 495000,
    image: pxnV99Image('COMPLETE', 'PXN V99 steering wheel, three-pedal set and H-pattern shifter in a red-lit studio render'),
    gallery: [
      pxnV99Image('PXN Racing Wheel in Red Glow', 'PXN V99 steering wheel and wheel base in a red-lit studio render'),
      pxnV99Image('PXN V99 Racing Pedals with Blue Accent Lighting', 'PXN V99 pedal set in a blue-lit studio render'),
      pxnV99Image('PXN Shifter in Red Studio Light', 'PXN V99 H-pattern shifter in a red-lit studio render'),
    ],
  },
  'pxn-v9-gen2': {
    sellingPriceTZS: 500000,
    image: pxnImage('V9', 'Complete_Set', 'PXN V9 Gen 2 wheel, pedals and shifter'),
    gallery: [
      pxnImage('V9', 'Steering_Wheel', 'PXN V9 Gen 2 steering wheel'),
      pxnImage('V9', 'Pedals', 'PXN V9 Gen 2 pedals'),
      pxnImage('V9', 'Shifter', 'PXN V9 Gen 2 shifter'),
    ],
  },
  'pxn-v900-gen2': {
    sellingPriceTZS: 350000,
    image: pxnImage('V900', 'Complete_Set', 'PXN V900 Gen 2 wheel and pedals'),
    gallery: [
      pxnImage('V900', 'Steering_Wheel', 'PXN V900 Gen 2 steering wheel'),
      pxnImage('V900', 'Pedals', 'PXN V900 Gen 2 pedals'),
      pxnImage('V900', 'Desk_Clamps', 'PXN V900 Gen 2 desk clamps'),
    ],
  },
}

// Verified USD selling prices from international retailers. Provenance for every figure
// (retailer, URL, date seen, stock status) lives in docs/store/PRICE_RESEARCH_RECORD.md and is
// never rendered. The TSh equivalent is a conversion, not a Tanzanian retail price.
const usdVerifiedPrices: Record<string, Pick<StoreProduct, 'priceUsd'>> = {
  'moza-r9-wheelbase': { priceUsd: 249 },
  'moza-r12-wheelbase': { priceUsd: 339 },
  'moza-r16-ultra': { priceUsd: 529 },
  'moza-r16s-ultra': { priceUsd: 649 },
  'moza-r21-ultra': { priceUsd: 639 },
  'moza-r25-ultra': { priceUsd: 829 },
  'moza-esx-steering-wheel': { priceUsd: 129 },
  'moza-cs-pro-wheel': { priceUsd: 329 },
  'moza-cs-v2p-wheel': { priceUsd: 229 },
  'moza-ks-gt-wheel': { priceUsd: 189 },
  'moza-ks-pro-wheel': { priceUsd: 329 },
  'moza-rs-v2-wheel': { priceUsd: 339 },
  'moza-gs-v2p-gt-wheel': { priceUsd: 339 },
  'moza-vision-gs-wheel': { priceUsd: 699 },
  'moza-fsr2-formula-wheel': { priceUsd: 599 },
  'moza-ford-gtd-wheel': { priceUsd: 429 },
  'moza-porsche-mission-r-wheel': { priceUsd: 1299 },
  'moza-lamborghini-essenza-scv12-wheel': { priceUsd: 1299 },
  'moza-revuelto-sim-wheel': { priceUsd: 399 },
  'moza-tsw-truck-wheel': { priceUsd: 229 },
  'moza-active-shifter-knob': { priceUsd: 39 },
  'moza-esx-formula-mod': { priceUsd: 35 },
  'moza-esx-12inch-mod': { priceUsd: 59 },
  'moza-paddles-add-on-kit': { priceUsd: 39 },
  'moza-crp2-inversion': { priceUsd: 159 },
  'moza-r3-racing-bundle-pc': { priceUsd: 259 },
  'moza-r3-racing-bundle-xbox': { priceUsd: 319 },
  'moza-r5-pro-bundle': { priceUsd: 369 },
  'moza-r5s-pro': { priceUsd: 469 },
  'moza-r5-pro-truck-bundle': { priceUsd: 499 },
  'moza-r9-cs-bundle': { priceUsd: 478 },
  'moza-r9-ks-bundle': { priceUsd: 438 },
  'moza-r9-gs-bundle': { priceUsd: 588 },
  'moza-r9-rs-bundle': { priceUsd: 588 },
  'moza-r9-fsr2-bundle': { priceUsd: 848 },
  'moza-r9-v3-and-cs-with-srp2-bundle': { priceUsd: 559 },
  'moza-r9-v3-and-ks-with-srp2-bundle': { priceUsd: 539 },
  'moza-r12-cs-bundle': { priceUsd: 568 },
  'moza-r12-ks-bundle': { priceUsd: 528 },
  'moza-r12-gs-bundle': { priceUsd: 678 },
  'moza-r12-rs-bundle': { priceUsd: 678 },
  'moza-r21-ultra-fsr2-crp2-bundle': { priceUsd: 1577 },
  'moza-r25-ultra-fsr2-crp2-bundle': { priceUsd: 1767 },
  'moza-r25-ultra-gs-v2p-crp2-bundle': { priceUsd: 1507 },
  'moza-r25-ultra-rs-v2-crp2-bundle': { priceUsd: 1507 },
  'moza-crp2-pedals': { priceUsd: 339 },
  'moza-srp2-pedals': { priceUsd: 129 },
  'moza-srp-pedals': { priceUsd: 129 },
  'moza-mbooster-active-pedal': { priceUsd: 759 },
  'moza-mbooster-pedal-set': { priceUsd: 949 },
  'moza-crp2-clutch': { priceUsd: 99 },
  'moza-srp2-clutch': { priceUsd: 45.9 },
  'moza-srp-lite2-clutch-pedal': { priceUsd: 39 },
  'moza-srp-lite2-brake-performance-kit': { priceUsd: 35 },
  'moza-srp-lite2-throttle-clutch-performance-kit': { priceUsd: 25 },
  'moza-srp-lite-kit': { priceUsd: 29 },
  'moza-srp2-rear-support-bracket': { priceUsd: 25 },
  'moza-phf-kit': { priceUsd: 39 },
  'moza-phf-module': { priceUsd: 19 },
  'moza-hgp-shifter': { priceUsd: 149 },
  'moza-sgp-shifter': { priceUsd: 129 },
  'moza-hbp-handbrake': { priceUsd: 99 },
  'moza-cm2-dash': { priceUsd: 199 },
  'moza-table-clamp': { priceUsd: 39 },
  'moza-universal-mounting-plate': { priceUsd: 25 },
  'moza-mbooster-base-plate': { priceUsd: 119 },
  'moza-mbooster-extension-plate': { priceUsd: 35 },
  'moza-multi-function-stalks': { priceUsd: 199 },
  'moza-universal-hub': { priceUsd: 39 },
  'moza-moza-qr': { priceUsd: 49 },
  'moza-truck-wheel-clamp': { priceUsd: 49 },
}

const compatibilityChart = 'https://support.mozaracing.com/en/support/solutions/articles/70000645133-moza-racing-products-compatibility'
const xboxWheel: ProductComponent = {
  name: 'ESX steering wheel',
  productId: 'moza-esx-steering-wheel',
  note: 'Required only for Xbox use; sold separately. Game and peripheral support varies.',
  sourceUrl: 'https://mozaracing.com/collections/wheel-bases',
}
const chartComponents: ProductComponent[] = [
  ['KS Steering Wheel', 'moza-ks-gt-wheel'],
  ['KS Pro Steering Wheel', 'moza-ks-pro-wheel'],
  ['CS V2P Steering Wheel', 'moza-cs-v2p-wheel'],
  ['CS Pro Steering Wheel', 'moza-cs-pro-wheel'],
  ['RS V2 Steering Wheel', 'moza-rs-v2-wheel'],
  ['GS V2P GT Wheel', 'moza-gs-v2p-gt-wheel'],
  ['Vision GS Wheel', 'moza-vision-gs-wheel'],
  ['FSR2 Formula Wheel', 'moza-fsr2-formula-wheel'],
  ['Essenza SCV12 Wheel', 'moza-lamborghini-essenza-scv12-wheel'],
  ['Porsche Mission R Wheel', 'moza-porsche-mission-r-wheel'],
  ['SR-P Pedals', 'moza-srp-pedals'],
  ['CRP2 Pedals', 'moza-crp2-pedals'],
  ['CM2 Racing Dash', 'moza-cm2-dash'],
  ['HGP Shifter', 'moza-hgp-shifter'],
  ['SGP Sequential Shifter', 'moza-sgp-shifter'],
  ['HBP Handbrake', 'moza-hbp-handbrake'],
].map(([name, productId]) => ({ name, productId, sourceUrl: compatibilityChart }))

const verifiedMozaSpecifications: Record<string, string[]> = {
  'moza-universal-mounting-plate': ['High-strength steel', '200 × 220 × 55 mm', '1.3 kg'],
  'moza-table-clamp': ['5 mm CNC-machined steel', 'Supports desktops up to 50 mm thick', 'For MOZA R5, R9 and R12 bases'],
  'moza-mbooster-extension-plate': ['Connects the mBooster extension plate to a CRP2 pedal base', 'M6 × 10 and M12 × 20 mounting screws'],
  'moza-mbooster-base-plate': ['High-strength steel base plate', 'For mBooster and CRP or CRP2 pedals', 'Mounts to a rig with 4–6 M8 bolts'],
  'moza-crp2-inversion': ['Aluminum alloy inverted pedal mount for CRP2', '20° angle adjustment and adjustable pedal spacing'],
  'moza-crp2-clutch': ['Add-on clutch for CRP2 pedals', 'Three-stage feel with adjustable dual-spring tension'],
  'moza-phf-kit': ['One PHF module and control box', '0–100 Hz customizable haptic feedback', 'Control box connects to PC or a compatible MOZA base'],
  'moza-phf-module': ['Single pedal haptic module', '0–100 Hz customizable feedback', 'PHF control box required and sold separately'],
  'moza-srp-clutch': ['Add-on clutch for SR-P pedals', 'High-strength steel and 15-bit angle sensor', 'Not compatible with SR-P Lite'],
  'moza-srp-lite-clutch': ['Clutch add-on for SR-P Lite pedals in R3 and R5 Racing bundles', 'Not compatible with SR-P pedals'],
  'moza-srp-lite2-brake-performance-kit': ['Brake performance upgrade for SRP Lite2 pedals', 'Not compatible with SRP2 pedals'],
  'moza-srp-lite2-clutch-pedal': ['Clutch add-on for SRP Lite2 pedals', 'Pit House travel and signal-curve adjustment', 'Not compatible with SRP2 pedals'],
  'moza-srp-lite2-throttle-clutch-performance-kit': ['Throttle and clutch performance upgrade for SRP Lite2', 'Not compatible with SRP2 pedals'],
  'moza-srp2-clutch': ['Clutch add-on for SRP2 pedals', 'Adjustable pedal height, angle and two-stage preload', 'Not compatible with R3 or R5 simulator series'],
  'moza-srp2-rear-support-bracket': ['High-strength steel support for floor-mounted SRP2 pedals', 'Adjustable lateral position; braces against a wall'],
  'moza-srp-lite-kit': ['Brake performance kit for SR-P Lite', 'Spring and damping block increase braking resistance', 'Not compatible with SR-P pedals'],
  'moza-mbooster-active-pedal': ['Active force-feedback pedal', 'Aluminum alloy body and 0–200 kg pressure sensor range', '15-bit angle sensor'],
  'moza-mbooster-pedal-set': ['Includes mBooster Active Pedal and CRP2 throttle', 'Includes CRP2 plate, extension plate and active-pedal power supply', 'Active pedal connects to PC by USB'],
  'moza-multi-function-stalks': ['Wiper, headlight and cruise-control levers', '28 programmable switches', 'PC connection via USB'],
  'moza-esx-formula-mod': ['280 mm formula-style replacement rim', 'Aluminum construction with rubber grips', 'For ES, ES Lite and ESX wheels'],
  'moza-esx-12inch-mod': ['12-inch round replacement rim', 'Aluminum rim with microfiber leather grips', 'For ES, ES Lite and ESX wheels'],
  'moza-moza-qr': ['70 mm quick-release adapter', 'Aviation-grade aluminum alloy housing', 'Third-party wheels support steering function only'],
  'moza-paddles-add-on-kit': ['Paddle expansion for CS Pro steering wheel', 'Expands the wheel to a six-paddle configuration'],
  'moza-lamborghini-essenza-scv12-wheel': ['310 × 164 × 175 mm', '4.3-inch 800 × 480 touchscreen', 'Carbon-fiber face plate and suede leather grips'],
  'moza-cs-pro-wheel': ['325 mm wheel', '2.99-inch customizable display', 'Magnetic forged-carbon paddles with Hall sensors'],
  'moza-cs-v2p-wheel': ['13-inch round wheel', 'Aluminum alloy face and back plates', 'Two forged-carbon magnetic shifters'],
  'moza-ford-gtd-wheel': ['330 mm D-shaped wheel', '2.99-inch HD display', 'Customizable RGB telemetry and dual-mode toggle switches'],
  'moza-fsr2-formula-wheel': ['280 mm formula-style wheel', '4.3-inch customizable touchscreen', 'Carbon-fiber magnetic shift and dual-clutch paddles'],
  'moza-gs-v2p-gt-wheel': ['300 mm GT wheel', '5 mm forged-carbon rim and face plate', 'Two magnetic shift paddles and two clutch paddles'],
  'moza-ks-pro-wheel': ['300 mm GT wheel', '2.99-inch customizable display', 'Magnetic forged-carbon shift and dual-clutch paddles'],
  'moza-ks-gt-wheel': ['300 mm GT wheel', 'Two magnetic shift paddles and two clutch paddles', 'MOZA quick release'],
  'moza-porsche-mission-r-wheel': ['320 mm wheel', '5.4-inch flexible OLED display', 'Aluminum magnetic shift and dual-clutch paddles'],
  'moza-rs-v2-wheel': ['13-inch wheel', 'Genuine leather grips and forged-carbon face plate', 'Magnetic shift paddles'],
  'moza-vision-gs-wheel': ['310 mm wheel', '2.85-inch customizable circular display', 'Carbon-fiber magnetic shift and dual-clutch paddles'],
  'moza-revuelto-sim-wheel': ['340 mm wheel', 'Aluminum alloy frame and microfiber leather grips', 'Carbon-fiber Hall-effect shift and dual-clutch paddles'],
  'moza-r16s-bundle': ['Includes R16S Ultra wheel base and ES Pro wheel', 'ES Pro wheel: 300 mm diameter', 'PlayStation game and peripheral support varies'],
  'moza-r12-cs-bundle': ['Includes R12 V2 base and CS V2P wheel', 'R12 V2 base: 12 Nm peak direct drive', 'CS V2P wheel: 13-inch diameter'],
  'moza-r12-fsr2-bundle': ['Includes R12 V2 base and FSR2 wheel', 'R12 V2 base: 12 Nm peak direct drive', 'FSR2 wheel: 280 mm formula-style rim'],
  'moza-r12-gs-bundle': ['Includes R12 V2 base and GS V2P wheel', 'R12 V2 base: 12 Nm peak direct drive', 'GS V2P wheel: 300 mm diameter'],
  'moza-r12-ks-bundle': ['Includes R12 V2 base and KS wheel', 'R12 V2 base: 12 Nm peak direct drive', 'KS wheel: 300 mm diameter'],
  'moza-r12-rs-bundle': ['Includes R12 V2 base and RS V2 wheel', 'R12 V2 base: 12 Nm peak direct drive', 'RS V2 wheel: 13-inch diameter'],
  'moza-r12-vgs-bundle': ['Includes R12 V2 base and Vision GS wheel', 'R12 V2 base: 12 Nm peak direct drive', 'Vision GS wheel: 2.85-inch display'],
  'moza-r21-ultra-fsr2-crp2-bundle': ['Includes R21 Ultra base, FSR2 wheel and CRP2 throttle and brake', 'FSR2 wheel: 280 mm formula-style rim', 'CRP2 brake: 200 kg load cell'],
  'moza-r25-ultra-fsr2-crp2-bundle': ['Includes R25 Ultra base, FSR2 wheel and CRP2 throttle and brake', 'FSR2 wheel: 280 mm formula-style rim', 'CRP2 brake: 200 kg load cell'],
  'moza-r25-ultra-gs-v2p-crp2-bundle': ['Includes R25 Ultra base, GS V2P wheel and CRP2 throttle and brake', 'GS V2P wheel: 300 mm diameter', 'CRP2 brake: 200 kg load cell'],
  'moza-r25-ultra-rs-v2-crp2-bundle': ['Includes R25 Ultra base, RS V2 wheel and CRP2 throttle and brake', 'RS V2 wheel: 13-inch diameter', 'CRP2 brake: 200 kg load cell'],
  'moza-r9-cs-bundle': ['Includes R9 V3 base and CS V2P wheel', 'R9 V3 base: 9 Nm peak direct drive', 'CS V2P wheel: 13-inch diameter'],
  'moza-r9-v3-and-cs-with-srp2-bundle': ['Includes R9 V3 base, CS V2P wheel and SRP2 throttle and brake', 'R9 V3 base: 9 Nm peak direct drive', 'SRP2 brake: 100 kg load cell'],
  'moza-r9-fsr2-bundle': ['Includes R9 V3 base and FSR2 wheel', 'R9 V3 base: 9 Nm peak direct drive', 'FSR2 wheel: 280 mm formula-style rim'],
  'moza-r9-gs-bundle': ['Includes R9 V3 base and GS V2P wheel', 'R9 V3 base: 9 Nm peak direct drive', 'GS V2P wheel: 300 mm diameter'],
  'moza-r9-ks-bundle': ['Includes R9 V3 base and KS wheel', 'R9 V3 base: 9 Nm peak direct drive', 'KS wheel: 300 mm diameter'],
  'moza-r9-v3-and-ks-with-srp2-bundle': ['Includes R9 V3 base, KS wheel and SRP2 throttle and brake', 'R9 V3 base: 9 Nm peak direct drive', 'SRP2 brake: 100 kg load cell'],
  'moza-r9-rs-bundle': ['Includes R9 V3 base and RS V2 wheel', 'R9 V3 base: 9 Nm peak direct drive', 'RS V2 wheel: 13-inch diameter'],
  'moza-r9-vgs-bundle': ['Includes R9 V3 base and Vision GS wheel', 'R9 V3 base: 9 Nm peak direct drive', 'Vision GS wheel: 2.85-inch display'],
}

const mozaDetails: Record<string, ProductDetails> = {
  'moza-trucking-bundle': {
    description: 'MOZA describes this as a trucking bundle built around the R5 direct drive base and the TSW truck wheel, named for Euro Truck Simulator 2 and American Truck Simulator.',
    specifications: ['R5 direct drive base rated 5.5 Nm', 'TSW truck wheel', 'SR-P Lite pedals without clutch'],
    includedComponents: [
      { name: 'R5 DD Base (5.5 Nm)' }, { name: 'TSW Truck Wheel' }, { name: 'SR-P Lite Pedals (no clutch)' },
      { name: 'Clamp for Truck Wheel' }, { name: 'Power adapter' }, { name: 'Power cord' }, { name: 'USB cable' },
    ],
    includedComponentsComplete: true,
  },
  'moza-r5-pro-truck-bundle': {
    description: 'MOZA describes this bundle as the 6 Nm R5 Pro base with the 400 mm TSW truck wheel and SR-P Lite2 pedals.',
    specifications: ['R5 Pro base rated 6 Nm with a 21-bit encoder', '400 mm TSW truck wheel', 'SR-P Lite2 pedals'],
    includedComponents: [
      { name: 'R5 Pro wheel base' }, { name: 'TSW Truck Wheel' }, { name: 'SR-P Lite2 pedals' },
    ],
    compatibility: 'MOZA does not publish a full box list or a clamp for this bundle page, so mounting hardware and cables are unconfirmed.',
  },
  'moza-truck-wheel-clamp': {
    description: 'MOZA describes a high-strength steel clamp for the TSW truck wheel with adjustable mounting angles.',
    specifications: ['Steel construction', 'Adjustable from 0 to 75 degrees'],
    compatibility: 'MOZA positions this clamp for the truck wheel within the MOZA ecosystem.',
  },
  'moza-desktop-mounting-bundle': {
    description: 'MOZA describes this bundle as a desktop mounting set for a shifter and handbrake.',
    specifications: ['Combines the universal mounting plate with a flight base table clamp'],
    includedComponents: [{ name: 'MOZA universal mounting plate' }, { name: 'Flight base table clamp' }],
    includedComponentsComplete: true,
  },
  'moza-active-shifter': {
    description: 'MOZA describes an active shifter with dual servo motors and switchable H-pattern, sequential and handbrake modes.',
    specifications: ['Dual servo motors', '12 N·m peak torque', '±20° lever travel', 'H-pattern, sequential and handbrake modes', '15-bit magnetic encoder', '1000 Hz USB refresh rate', 'Power and USB connections'],
    platforms: 'PC',
    compatibility: 'MOZA lists a desktop clamp, a mounting plate or direct cockpit installation as fitting options; the clamp and plate are shown as optional. Box contents are not published on the product page.',
  },
  'moza-active-shifter-knob': {
    description: 'A replacement knob for the MOZA Active Shifter. MOZA states the knob is sold without the shifter base.',
    specifications: ['Replacement shifter knob', 'Screwed into the Active Shifter base connector by hand'],
    platforms: 'PC',
    compatibility: 'MOZA pairs this accessory with the Active Shifter and states it ships without the AB9 base. Thread size and fitment to other shifters are not published.',
    includedComponents: [{ name: 'Active Shifter Knob × 1' }],
    includedComponentsComplete: true,
  },
  'moza-tsw-truck-wheel': {
    description: 'A 400 mm truck-style steering wheel that MOZA describes as purpose-built for truck simulation, with truck-specific button icons.',
    specifications: ['400 mm diameter', '14 RGB backlit short-travel buttons', '2 aluminium thumbwheels', '2 ultra-thin joysticks', '10 RGB LED light beads', 'Built-in all-aluminium quick release', 'Wireless and wired communication'],
    compatibility: 'MOZA states the wheel works with all MOZA wheel bases and with third-party bases through the MOZA hub, for which the universal adapter is sold separately.',
    includedComponents: [{ name: 'TSW Truck Wheel × 1' }, { name: 'Toolkit × 1' }, { name: 'MOZA sticker' }],
    includedComponentsComplete: true,
  },
  'moza-cs-pro-wheel': {
    includedComponents: ['CS Pro steering wheel', 'Tool kit', 'MOZA sticker', 'User manual', 'Warranty card'].map((name) => ({ name })),
  },
  'moza-cs-v2p-wheel': {
    includedComponents: ['CS V2P steering wheel', 'Toolkit', 'MOZA sticker'].map((name) => ({ name })),
  },
  'moza-fsr2-formula-wheel': {
    includedComponents: ['FSR2 Formula Wheel', 'Toolkit', 'MOZA sticker'].map((name) => ({ name })),
  },
  'moza-gs-v2p-gt-wheel': {
    includedComponents: ['GS V2P GT Wheel', 'Toolkit', 'MOZA sticker'].map((name) => ({ name })),
  },
  'moza-ks-gt-wheel': {
    includedComponents: ['KS steering wheel', 'MOZA sticker', 'Toolkit'].map((name) => ({ name })),
  },
  'moza-ks-pro-wheel': {
    includedComponents: ['KS Pro GT Wheel', 'Tool kit', 'MOZA stickers', 'User manual', 'Warranty card'].map((name) => ({ name })),
  },
  'moza-lamborghini-essenza-scv12-wheel': {
    includedComponents: ['Essenza SCV12 Sim-Racing Steering Wheel', 'Custom packaging box', 'MOZA sticker'].map((name) => ({ name })),
  },
  'moza-porsche-mission-r-wheel': {
    includedComponents: ['Porsche Mission R steering wheel', 'User manual', 'MOZA sticker', 'Warranty card'].map((name) => ({ name })),
  },
  'moza-revuelto-sim-wheel': {
    includedComponents: ['Revuelto Sim-Racing Steering Wheel', 'Toolkit', 'User manual', 'Warranty card', 'MOZA stickers'].map((name) => ({ name })),
  },
  'moza-rs-v2-wheel': {
    includedComponents: ['RS V2 steering wheel', 'Toolkit', 'MOZA sticker'].map((name) => ({ name })),
  },
  'moza-vision-gs-wheel': {
    includedComponents: ['Vision GS wheel', 'MOZA sticker', 'Toolkit'].map((name) => ({ name })),
  },
  'moza-phf-kit': {
    includedComponents: [
      { name: 'PHF Pedal Haptic Feedback Module', productId: 'moza-phf-module' },
      ...['PHF control box', 'Power adapter', 'USB cable', 'RJ11 cable', 'RJ45 cable'].map((name) => ({ name })),
    ],
  },
  'moza-universal-mounting-plate': {
    includedComponents: [{ name: 'Universal Mounting Plate' }],
  },
  'moza-universal-hub': {
    specifications: ['Four input ports: three expansion and one pedal', '50 mm and 70 mm bolt patterns'],
    includedComponents: [
      { name: 'Wheelbase mount adapter' }, { name: 'Extension hub' },
      { name: 'Retractable coil cord for FSR (3 m)' }, { name: 'USB Type-B cable (1.8 m)' },
      { name: 'USB Type-C cable (1.8 m)' }, { name: '3M adhesive' },
    ],
    includedComponentsComplete: true,
    compatibleComponents: [
      { name: 'KS Steering Wheel', productId: 'moza-ks-gt-wheel' },
      { name: 'FSR2 Formula Wheel', productId: 'moza-fsr2-formula-wheel' },
      { name: 'Vision GS Wheel', productId: 'moza-vision-gs-wheel' },
      { name: 'SR-P Lite Pedals' },
    ].map((component) => ({
      ...component,
      sourceUrl: 'https://support.mozaracing.com/en/support/solutions/articles/70000684327-moza-universal-hub-kit-product-support',
    })),
    compatibility: 'MOZA lists these devices for use with the hub. Check the manufacturer guide for specific cables, ports, platform and wheelbase requirements.',
  },
  'moza-r9-wheelbase': {
    specifications: ['9 Nm peak direct-drive force feedback', '21-bit magnetic encoder', 'USB connection'],
    platforms: 'PC; Xbox compatibility is disputed in MOZA documentation',
    includedComponents: [
      { name: 'R9 V3 wheel base' }, { name: 'Power supply' }, { name: 'USB cable' },
      { name: 'Toolkit' }, { name: 'User manual' }, { name: 'Warranty card' },
    ],
    includedComponentsComplete: true,
    compatibleComponents: chartComponents,
    optionalAccessories: [
      { name: 'Table Clamp', productId: 'moza-table-clamp' },
    ],
    compatibility: 'Four-hole bottom mounting; table clamp and side mounting are optional. MOZA’s collection says Xbox requires an ESX wheel, but its R9 support FAQ says Xbox is unsupported. Confirm with MOZA before purchasing for Xbox.',
  },
  'moza-r12-wheelbase': {
    specifications: ['12 Nm peak direct-drive force feedback', '21-bit magnetic encoder', 'USB connection'],
    platforms: 'PC; Xbox compatibility is disputed in MOZA documentation',
    includedComponents: [
      { name: 'R12 V2 wheel base' }, { name: 'Power adapter' }, { name: 'Data cable' },
      { name: 'Tool kit' }, { name: 'User manual' }, { name: 'Warranty card' },
    ],
    includedComponentsComplete: true,
    compatibleComponents: chartComponents,
    optionalAccessories: [
      { name: 'Table Clamp', productId: 'moza-table-clamp' },
    ],
    compatibility: 'Four-hole bottom mounting; desk clamp and E-stop are optional. MOZA’s R12 support table says PC only, but its FAQ says Xbox requires a separately purchased ESX wheel. Confirm with MOZA before purchasing for Xbox.',
  },
  'moza-hgp-shifter': {
    specifications: ['Seven forward gears and reverse', 'USB-B to USB-A and RJ11 cables included'],
    compatibility: 'Connects to PC via USB or a wheel base with a compatible shifter port.',
    includedComponents: [
      { name: 'HGP shifter' }, { name: 'Shifter knob' }, { name: 'USB-B to USB-A cable (1.8 m)' },
      { name: 'RJ11 cable (1.5 m)' }, { name: 'M6 screws and spacers' }, { name: 'Allen key' },
    ],
    includedComponentsComplete: true,
  },
  'moza-sgp-shifter': {
    specifications: ['Sequential shifting', 'USB to PC or compatible MOZA base', 'Adjustable damper'],
    includedComponents: [
      { name: 'Sequential shifter' }, { name: 'Shifter handle' }, { name: 'USB Type-B to Type-A data cable' },
      { name: 'RJ11 data cable' }, { name: 'M6 screws and washers' }, { name: 'Hex wrench' }, { name: 'External hex wrench' },
    ],
    includedComponentsComplete: true,
    compatibility: 'Connect directly to PC via USB or to a compatible MOZA base through its shifter port.',
  },
  'moza-hbp-handbrake': {
    specifications: ['15-bit position sensor', 'Adjustable pressure and travel', 'USB connection to PC'],
    includedComponents: [{ name: 'Handbrake base' }, { name: 'Handbrake lever' }, { name: 'Toolkit' }],
    includedComponentsComplete: true,
    compatibility: 'Horizontal and vertical lever mounting supported; compatible desk mounting requires additional equipment.',
  },
  'moza-cm2-dash': {
    specifications: ['5-inch 720p touchscreen', '10 RGB shift indicators', '6 flag lights'],
    compatibility: 'MOZA describes use with MOZA and third-party setups; verify connections and game telemetry support.',
  },
  'moza-srp-pedals': {
    specifications: ['Throttle and brake; clutch sold separately', '100 kg load-cell brake', 'USB connection to PC'],
    platforms: 'PC',
    includedComponents: [{ name: 'SR-P pedals without clutch' }, { name: 'USB Type-A to Type-B cable' }, { name: 'Toolkit' }],
    includedComponentsComplete: true,
    optionalAccessories: [
      { name: 'SR-P Clutch Pedal', productId: 'moza-srp-clutch', sourceUrl: 'https://mozaracing.com/products/srp-clutch' },
    ],
    compatibility: 'Not compatible with the SR-P Lite clutch or SR-P Lite brake performance kit.',
  },
  'moza-crp2-pedals': {
    specifications: ['Throttle and brake; clutch sold separately', '200 kg load-cell brake', '15-bit angle sensor'],
    includedComponents: [{ name: 'CRP2 throttle and brake pedals' }, { name: 'Toolkit' }, { name: 'Warranty card' }],
    includedComponentsComplete: true,
    optionalAccessories: [
      { name: 'CRP2 Clutch Pedal', productId: 'moza-crp2-clutch', sourceUrl: 'https://mozaracing.com/products/crp2-clutch' },
      { name: 'CRP2 Inversion Kit', productId: 'moza-crp2-inversion', sourceUrl: 'https://mozaracing.com/products/crp2-inversion' },
    ],
    compatibility: 'Connects to PC via USB; Xbox support depends on a compatible setup. Inverted mounting requires the separate inversion kit.',
  },
  'moza-mbooster-pedal-set': {
    includedComponents: [
      { name: 'mBooster Active Pedal', productId: 'moza-mbooster-active-pedal' },
      { name: 'CRP2 throttle pedal' }, { name: 'CRP2 pedal plate' },
      { name: 'Extended plate' }, { name: 'Active pedal power supply' },
    ],
    compatibility: 'MOZA states that the active pedal needs its external power supply and that other pedals cannot connect through the active pedal; check platform and connection requirements.',
  },
  'moza-srp2-pedals': {
    specifications: ['Throttle and brake; clutch sold separately', '100 kg load-cell brake', 'USB connection to PC'],
    platforms: 'PC',
    includedComponents: [{ name: 'SRP2 throttle and brake pedals' }, { name: 'Toolkit' }, { name: 'Warranty card' }],
    includedComponentsComplete: true,
    optionalAccessories: [
      { name: 'SRP2 Clutch Pedal', productId: 'moza-srp2-clutch' },
      { name: 'SRP2 Rear Support Bracket', productId: 'moza-srp2-rear-support-bracket', sourceUrl: 'https://mozaracing.com/products/srp2-pedals' },
    ],
    compatibility: 'The SRP2 clutch product page states it is not compatible with R3 or R5 simulator series; verify the complete configuration before purchase.',
  },
  'moza-r3-racing-bundle-xbox': {
    specifications: ['3.9 Nm peak direct drive', 'ESX wheel and SR-P Lite throttle and brake', 'Table clamp included'],
    platforms: 'PC, Xbox One, Xbox Series X|S',
    includedComponents: [
      { name: 'R3 direct-drive wheel base' },
      { name: 'ESX steering wheel', productId: 'moza-esx-steering-wheel' },
      { name: 'SR-P Lite pedals (no clutch)' }, { name: 'Table clamp' },
      { name: 'Power adapter' }, { name: 'Power cord' }, { name: 'USB cable' },
      { name: 'Toolkit' }, { name: 'User manual' }, { name: 'Warranty card' },
    ],
    includedComponentsComplete: true,
  },
  'moza-r3-racing-bundle-pc': {
    specifications: ['3.9 Nm peak direct drive', 'ES Lite wheel and SR-P Lite pedals', 'Table clamp included'],
    platforms: 'PC (Windows 10/11)',
    includedComponents: [
      { name: 'R3 direct-drive wheel base' }, { name: 'ES Lite steering wheel' },
      { name: 'SR-P Lite pedals (no clutch)' }, { name: 'Table clamp' },
      { name: 'Power adapter' }, { name: 'Power cord' }, { name: 'USB cable' },
      { name: 'Toolkit' }, { name: 'User manual' }, { name: 'Warranty card' },
    ],
    includedComponentsComplete: true,
  },
  'moza-r5-pro-bundle': {
    specifications: ['6 Nm peak direct drive', '21-bit magnetic encoder', 'SRP Lite2 throttle and brake'],
    platforms: 'Windows PC',
    includedComponents: [
      { name: 'R5 Pro wheel base' }, { name: 'ES Lite steering wheel' },
      { name: 'SRP Lite2 throttle and brake pedals' }, { name: 'Table clamp' },
      { name: 'Power adapter' }, { name: 'Power cord' }, { name: 'USB cable' },
      { name: 'Toolkit' }, { name: 'User manual' }, { name: 'Warranty card' },
    ],
    includedComponentsComplete: true,
    optionalAccessories: [
      { name: 'SRP Lite2 Clutch Pedal', productId: 'moza-srp-lite2-clutch-pedal' },
      { name: 'SRP Lite2 Brake Performance Kit', productId: 'moza-srp-lite2-brake-performance-kit' },
      { name: 'SRP Lite2 Throttle/Clutch Performance Kit', productId: 'moza-srp-lite2-throttle-clutch-performance-kit' },
    ],
    compatibility: 'Clutch is not included. Base supports bottom, front and desktop mounting.',
  },
  'moza-r5s-pro': {
    specifications: ['6 Nm peak direct drive', 'ES Pro wheel', 'SRP Lite2 throttle and brake'],
    platforms: 'PC, PS4, PS5',
    includedComponents: [
      { name: 'R5S Pro wheel base' }, { name: 'ES Pro steering wheel' },
      { name: 'SRP Lite2 throttle and brake pedals' }, { name: 'Table clamp' },
      { name: 'Power adapter' }, { name: 'Power cord' }, { name: 'USB cable' },
      { name: 'Toolkit' }, { name: 'User manual' }, { name: 'Warranty card' },
    ],
    includedComponentsComplete: true,
    compatibleComponents: [
      ['Ford Mustang GTD Wheel', 'moza-ford-gtd-wheel'],
      ['Revuelto Sim-Racing Steering Wheel', 'moza-revuelto-sim-wheel'],
      ['Essenza SCV12 Sim-Racing Steering Wheel', 'moza-lamborghini-essenza-scv12-wheel'],
      ['Porsche Mission R Steering Wheel', 'moza-porsche-mission-r-wheel'],
      ['CS Pro Steering Wheel', 'moza-cs-pro-wheel'],
      ['KS Pro Steering Wheel', 'moza-ks-pro-wheel'],
      ['FSR2 Formula Wheel', 'moza-fsr2-formula-wheel'],
      ['ESX Steering Wheel', 'moza-esx-steering-wheel'],
      ['Vision GS Wheel', 'moza-vision-gs-wheel'],
      ['KS Steering Wheel', 'moza-ks-gt-wheel'],
      ['RS V2 Steering Wheel', 'moza-rs-v2-wheel'],
      ['CS V2P Steering Wheel', 'moza-cs-v2p-wheel'],
      ['GS V2P GT Wheel', 'moza-gs-v2p-gt-wheel'],
    ].map(([name, productId]) => ({
      name,
      productId,
      note: 'Replacement wheel for the included R5S Pro base; game and platform support varies.',
      sourceUrl: 'https://support.mozaracing.com/en/support/solutions/articles/70000689353',
    })),
    optionalAccessories: [
      { name: 'SRP Lite2 Clutch Pedal', productId: 'moza-srp-lite2-clutch-pedal' },
      { name: 'SRP Lite2 Brake Performance Kit', productId: 'moza-srp-lite2-brake-performance-kit' },
      { name: 'SRP Lite2 Throttle/Clutch Performance Kit', productId: 'moza-srp-lite2-throttle-clutch-performance-kit' },
    ],
    compatibility: 'PlayStation game and peripheral support varies; consult MOZA’s game compatibility list. PC compatibility is not tested or endorsed by Sony.',
  },
  'moza-r9-cs-bundle': {
    platforms: 'PC',
    includedComponents: [
      { name: 'R9 V3 direct-drive wheel base', productId: 'moza-r9-wheelbase' },
      { name: 'CS V2P steering wheel', productId: 'moza-cs-v2p-wheel' },
      { name: 'Adapter' }, { name: 'USB cable' }, { name: 'Toolkit × 2' },
      { name: 'User manual' }, { name: 'Warranty card' }, { name: 'MOZA stickers' },
    ],
    includedComponentsComplete: true,
    optionalAccessories: [{ name: 'Table Clamp', productId: 'moza-table-clamp' }],
  },
  'moza-r9-v3-and-cs-with-srp2-bundle': {
    includedComponents: [
      { name: 'R9 V3 direct-drive wheel base', productId: 'moza-r9-wheelbase' },
      { name: 'CS V2P steering wheel', productId: 'moza-cs-v2p-wheel' },
      { name: 'SRP2 dual pedals', productId: 'moza-srp2-pedals' },
    ],
  },
  'moza-srp2-clutch': {
    includedComponents: [{ name: 'SRP2 clutch pedal' }, { name: 'Tool kit' }],
    includedComponentsComplete: true,
    compatibleComponents: [{ name: 'SRP2 Pedals', productId: 'moza-srp2-pedals' }],
    compatibility: 'MOZA states this clutch is not compatible with R3 or R5 simulator series.',
  },
  'moza-srp-lite2-clutch-pedal': {
    compatibility: 'For the SRP Lite2 pedal set. MOZA states it is not compatible with the SRP2 series.',
  },
  'moza-esx-steering-wheel': {
    specifications: ['280 mm wheel', '22 buttons', 'MOZA quick release'],
    platforms: 'PC, Xbox One, Xbox Series X|S',
    includedComponents: [{ name: 'ESX steering wheel' }, { name: 'MOZA sticker' }],
    includedComponentsComplete: true,
    optionalAccessories: [
      { name: 'Formula Wheel Mod for ES, ES Lite & ESX', productId: 'moza-esx-formula-mod' },
      { name: '12-inch Round Wheel Mod for ES Series', productId: 'moza-esx-12inch-mod' },
    ],
    compatibility: 'Xbox use requires a compatible MOZA base; game and peripheral support varies.',
  },
  'moza-r16s-ultra': {
    specifications: ['Direct drive', '21-bit magnetic encoder', 'USB-B connection'],
    platforms: 'PC, PS4, PS5; Xbox with ESX wheel',
    includedComponents: [
      { name: 'R16S Ultra wheel base' }, { name: 'Power adapter' }, { name: 'Power cord' },
      { name: 'Data cord' }, { name: 'Bolt kit' }, { name: 'MOZA sticker' },
    ],
    includedComponentsComplete: true,
    compatibleComponents: [
      { name: 'HGP Shifter', productId: 'moza-hgp-shifter', note: 'Supported in Gran Turismo 7 when connected directly to the base.' },
      { name: 'SGP Sequential Shifter', productId: 'moza-sgp-shifter', note: 'Supported in Gran Turismo 7 when connected directly to the base.' },
      { name: 'HBP Handbrake', productId: 'moza-hbp-handbrake', note: 'Supported in Gran Turismo 7 when connected directly to the base.' },
    ],
    requiredAccessories: [xboxWheel],
    compatibility: 'PlayStation game and peripheral support varies. In Gran Turismo 7, supported peripherals must connect directly to the base; wheel-screen telemetry and active-pedal telemetry effects are not currently supported. PC compatibility is not tested or endorsed by Sony.',
  },
  'moza-r16-ultra': {
    specifications: ['Direct drive', '21-bit magnetic encoder', 'Power, PC, pedal, dashboard, shifter, handbrake and E-stop ports'],
    platforms: 'Windows PC; Xbox with ESX wheel sold separately',
    includedComponents: [
      { name: 'R16 Ultra wheel base' }, { name: 'Power adapter' }, { name: 'Power cord' },
      { name: 'Data cord' }, { name: 'Bolt kit' },
    ],
    includedComponentsComplete: true,
    requiredAccessories: [xboxWheel],
    compatibility: 'Bottom, front and side mounting supported. PlayStation is not officially supported. Confirm specific peripherals and mounting hardware before purchase.',
  },
  'moza-r21-ultra': {
    specifications: ['Direct drive', '21-bit magnetic encoder', 'Power, PC, pedal, dashboard, shifter, handbrake and E-stop ports'],
    platforms: 'PC; Xbox with ESX wheel sold separately',
    includedComponents: [
      { name: 'R21 Ultra wheel base' }, { name: 'Power adapter' }, { name: 'Power cord' },
      { name: 'Data cord' }, { name: 'Bolt kit' },
    ],
    compatibleComponents: chartComponents,
    requiredAccessories: [xboxWheel],
    compatibility: 'Front, side and bottom mounting supported; an adjustable bracket is optional. MOZA product and bundle pages disagree on torque.',
  },
  'moza-r25-ultra': {
    specifications: ['Direct drive with built-in torque sensor', '21-bit magnetic encoder', 'Power, PC, pedal, dashboard, shifter, handbrake and E-stop ports'],
    platforms: 'PC; Xbox with ESX wheel sold separately',
    includedComponents: [
      { name: 'R25 Ultra wheel base' }, { name: 'Power adapter' }, { name: 'Power cord' },
      { name: 'Data cord' }, { name: 'Bolt kit' },
    ],
    compatibleComponents: chartComponents,
    requiredAccessories: [xboxWheel],
    compatibility: 'Front, side and bottom mounting supported; an adjustable bracket is optional. MOZA product and bundle pages disagree on torque.',
  },
}

const r9 = { name: 'R9 V3 wheel base', productId: 'moza-r9-wheelbase' }
const r12 = { name: 'R12 V2 wheel base', productId: 'moza-r12-wheelbase' }
const r21 = { name: 'R21 Ultra wheel base', productId: 'moza-r21-ultra' }
const r25 = { name: 'R25 Ultra wheel base', productId: 'moza-r25-ultra' }
const cs = { name: 'CS V2P steering wheel', productId: 'moza-cs-v2p-wheel' }
const fsr2 = { name: 'FSR2 Formula Wheel', productId: 'moza-fsr2-formula-wheel' }
const gs = { name: 'GS V2P GT Wheel', productId: 'moza-gs-v2p-gt-wheel' }
const ks = { name: 'KS Steering Wheel', productId: 'moza-ks-gt-wheel' }
const rs = { name: 'RS V2 steering wheel', productId: 'moza-rs-v2-wheel' }
const vision = { name: 'Vision GS Wheel', productId: 'moza-vision-gs-wheel' }
const srp2 = { name: 'SRP2 dual pedals', productId: 'moza-srp2-pedals' }
const crp2 = { name: 'CRP2 throttle and brake pedals', productId: 'moza-crp2-pedals' }

const verifiedBundleComponents: Record<string, ProductComponent[]> = {
  'moza-r16s-bundle': [{ name: 'R16S Ultra wheel base', productId: 'moza-r16s-ultra' }, { name: 'ES Pro steering wheel' }],
  'moza-r12-cs-bundle': [r12, cs],
  'moza-r12-fsr2-bundle': [r12, fsr2],
  'moza-r12-gs-bundle': [r12, gs],
  'moza-r12-ks-bundle': [r12, ks],
  'moza-r12-rs-bundle': [r12, rs],
  'moza-r12-vgs-bundle': [r12, vision],
  'moza-r9-fsr2-bundle': [r9, fsr2],
  'moza-r9-gs-bundle': [r9, gs],
  'moza-r9-ks-bundle': [r9, ks],
  'moza-r9-v3-and-ks-with-srp2-bundle': [r9, ks, srp2],
  'moza-r9-rs-bundle': [r9, rs],
  'moza-r9-vgs-bundle': [r9, vision],
  'moza-r21-ultra-fsr2-crp2-bundle': [r21, fsr2, crp2],
  'moza-r25-ultra-fsr2-crp2-bundle': [r25, fsr2, crp2],
  'moza-r25-ultra-gs-v2p-crp2-bundle': [r25, gs, crp2],
  'moza-r25-ultra-rs-v2-crp2-bundle': [r25, rs, crp2],
}

const verifiedBundleBoxExtras: Record<string, string[]> = {
  'moza-r12-cs-bundle': ['Power adapter', 'USB/power cable', 'Tool kit', 'User manual', 'Warranty card', 'MOZA stickers'],
  'moza-r12-fsr2-bundle': ['Power adapter', 'Data cable', 'Toolkit', 'User manual', 'Warranty card', 'MOZA stickers'],
  'moza-r12-gs-bundle': ['Power adapter', 'Data cable', 'Toolkit', 'User manual', 'Warranty card', 'MOZA stickers'],
  'moza-r12-ks-bundle': ['Adapter', 'USB cable', 'Toolkit', 'User manual', 'Warranty card', 'MOZA stickers'],
  'moza-r12-rs-bundle': ['Power adapter', 'USB/power cable', 'Tool kit', 'User manual', 'Warranty card', 'MOZA stickers'],
  'moza-r12-vgs-bundle': ['Power adapter', 'Data cable', 'Toolkit', 'User manual', 'Warranty card', 'MOZA stickers'],
  'moza-r9-fsr2-bundle': ['Adapter', 'USB cable', 'Toolkit', 'User manual', 'Warranty card', 'MOZA sticker'],
  'moza-r9-gs-bundle': ['Adapter', 'USB cable', 'Toolkit × 2', 'User manual', 'Warranty card', 'MOZA sticker'],
  'moza-r9-ks-bundle': ['Toolkit', 'User manual', 'Warranty card'],
  'moza-r9-rs-bundle': ['Power adapter', 'Power cord', 'USB cable', 'Toolkit', 'User manual', 'Warranty card'],
  'moza-r9-vgs-bundle': ['Adapter', 'USB cable', 'Toolkit', 'User manual', 'Warranty card', 'MOZA sticker'],
}

const moza: WheelProduct[] = mozaProducts.map((product) => ({
  ...product,
  brand: 'MOZA',
  category: getWheelCategory(product.subcategory),
  model: product.name,
  productType: product.subcategory,
  publicationStatus: 'published',
  ...mozaDetails[product.id],
  specifications: mozaDetails[product.id]?.specifications ?? verifiedMozaSpecifications[product.id] ?? [],
  includedComponents: mozaDetails[product.id]?.includedComponents
    ?? verifiedBundleComponents[product.id]?.map((component) => ({ ...component, sourceUrl: product.sourceUrl }))
      .concat((verifiedBundleBoxExtras[product.id] ?? []).map((name) => ({ name, sourceUrl: product.sourceUrl }))),
  includedComponentsComplete: mozaDetails[product.id]?.includedComponentsComplete
    ?? (verifiedBundleBoxExtras[product.id] && product.id !== 'moza-r9-ks-bundle' ? true : undefined),
  ...ownerProductSettings[product.id],
  ...usdVerifiedPrices[product.id],
}))

type PxnEntry = {
  slug: string
  name: string
  subcategory: string
  source?: string
  description?: string
  specifications?: string[]
  platforms?: string
  compatibility?: string
  includedComponents?: ProductComponent[]
  optionalAccessories?: ProductComponent[]
}

const pc = 'PC'
const multi = 'PC, PS4, Xbox One, Xbox Series X|S'
const legacyMulti = `${multi}, PS3, Nintendo Switch`
// Draft entries are never listed, so production builds must not ship them.
// Publishing one means moving it outside these guarded blocks.
const includeDrafts = import.meta.env.DEV
const pxnEntries: PxnEntry[] = [
  ...(includeDrafts ? [
  {
    slug: 'gt-one', name: 'PXN GT ONE Steering Wheel', subcategory: 'Steering Wheels',
    source: 'https://us.e-pxn.com/products/pxn-gt-one-steering-wheel',
    specifications: ['300 mm wheel', '78 input signals', 'USB coiled cable', 'Magnetic shift and clutch paddles'],
    platforms: pc,
    compatibility: 'PXN VD and V12 series; V12 requires USB connection to PC. Not compatible with V99, V10 Pro or V10 Ultra.',
  },
  {
    slug: 'gt-one-ruby', name: 'PXN GT ONE Ruby Steering Wheel', subcategory: 'Steering Wheels',
    source: 'https://us.e-pxn.com/products/pxn-gt-one-steering-wheel-ruby',
    specifications: ['300 mm wheel', '78 programmable controls', 'USB coiled cable'], platforms: pc,
    compatibility: 'PXN VD and V12 series; V12 requires USB connection to PC.',
  },
  { slug: 'w-cs-r2', name: 'PXN W CS R2 Steering Wheel', subcategory: 'Steering Wheels', platforms: pc },
  { slug: 'w-ds-r2', name: 'PXN W DS R2 Steering Wheel', subcategory: 'Steering Wheels', platforms: pc },
  { slug: 'w', name: 'PXN W AS Steering Wheel', subcategory: 'Steering Wheels', platforms: pc },
  {
    slug: 'w-v10f', name: 'PXN W V10F Formula Wheel Mod', subcategory: 'Steering Wheel Accessories',
    source: 'https://shop.e-pxn.com/products/pxn-w-v10f-formula-wheel-mod',
    specifications: ['270 mm replacement rim', 'Quick release'], platforms: multi,
    compatibility: 'For PXN V10 Pro and V10 Ultra bases.',
  },
  {
    slug: 'w-as-f', name: 'PXN W AS-F Formula Wheel Mod', subcategory: 'Steering Wheel Accessories',
    source: 'https://shop.e-pxn.com/products/pxn-w-as-f-formula-wheel-mod',
    specifications: ['Formula-style replacement rim', 'Hub and buttons not included'],
    compatibility: 'For the PXN W AS steering wheel and its existing hub.',
  },
  {
    slug: 'vd6-wheel-base', name: 'PXN VD6 Wheel Base', subcategory: 'Wheel Bases',
    source: 'https://shop.e-pxn.com/products/pxn-vd6-wheel-base',
    specifications: ['Direct-drive force feedback', '6 Nm constant / 7 Nm peak', 'Wired connection'], platforms: pc,
  },
  { slug: 'vd10', name: 'PXN VD10 Wheel Base', subcategory: 'Wheel Bases', platforms: pc },
  {
    slug: 'vd6-bundle', name: 'PXN VD6 Bundle', subcategory: 'Racing Bundles',
    specifications: ['VD6 base and W AS wheel', 'PD HM brake and throttle', 'Z8 mounting clamps'], platforms: pc,
  },
  {
    slug: 'vd4-bundle', name: 'PXN VD4 Bundle', subcategory: 'Racing Bundles',
    specifications: ['VD4 base and W AS wheel', 'PD HM brake and throttle', 'Z8 mounting clamps'], platforms: pc,
  },
  {
    slug: 'v10-ultra', name: 'PXN V10 Ultra Bundle', subcategory: 'Racing Bundles',
    source: 'https://shop.e-pxn.com/products/pxn-v10ultra-racing-steering-wheel',
    specifications: ['3.2 Nm peak direct-drive force feedback', 'Brake and throttle pedals', 'USB wired'], platforms: multi,
    compatibility: 'PXN lists the A7 shifter as compatible; PD HM clutch connection differs by platform.',
  },
  {
    slug: 'v10-pro', name: 'PXN V10 Pro', subcategory: 'Racing Bundles',
    specifications: ['3.2 Nm peak direct-drive force feedback', 'Three pedals including clutch'],
    platforms: multi,
    compatibility: 'Force feedback and pedal configuration verified on the official V10 Ultra page.',
  },
  ] : []),
  {
    slug: 'v900-gen2', name: 'PXN V900 Gen2 Racing Wheel Set', subcategory: 'Racing Wheels',
    source: 'https://shop.e-pxn.com/products/pxn-v900-gen2-steering-wheel',
    specifications: ['270° / 900° rotation', 'Dual vibration motors; no force feedback', 'Paddle shifting', 'Hall-effect pedal set', 'Wired connection'],
    platforms: `${multi}; PS3 and Nintendo Switch require confirmation`,
    includedComponents: [
      { name: 'V900 Gen2 steering wheel' }, { name: 'Hall pedal set' },
      { name: 'Steering wheel fixed clamps × 2' }, { name: 'USB-C to USB-A cables × 2' },
      { name: 'Micro-USB to USB-A cable' }, { name: 'User manual' },
    ],
    compatibility: 'Paddle and automatic transmission support depends on the game. PXN sources list different platforms; verify PS3, Nintendo Switch, game and connection support. A separate shifter, handbrake and power adapter are not verified in the listed package.',
  },
  {
    slug: 'v9-gen2', name: 'PXN V9 Gen2 Racing Wheel Set', subcategory: 'Racing Wheels',
    source: 'https://us.e-pxn.com/products/pxn-v9-gen2-steering-wheel',
    description: 'PXN lists these components in its standard bundle. Confirm the exact package and colour before ordering.',
    specifications: ['270° / 900° rotation', 'Vibration feedback; no force feedback', 'Three Hall-effect pedals', '6+R H-pattern shifter', 'Wired connection'],
    platforms: `${multi}; PS3 and Nintendo Switch require confirmation`,
    compatibility: 'PXN sources list different platforms; verify PS3 and Nintendo Switch. X-input mode has no feedback. A separate handbrake and power adapter are not verified in the listed package.',
    includedComponents: [
      { name: 'V9 Gen2 steering wheel' }, { name: 'Hall-effect accelerator, brake and clutch pedals' },
      { name: '6+R gear shifter' }, { name: 'Steering wheel fixed clamps' },
      { name: 'USB-C to USB-A cable' }, { name: 'Micro-USB to USB-A cable' }, { name: 'User manual' },
    ],
  },
  ...(includeDrafts ? [
  { slug: 'v12', name: 'PXN V12', subcategory: 'Racing Wheels', platforms: multi },
  { slug: 'v12-lite', name: 'PXN V12 Lite', subcategory: 'Racing Wheels', platforms: multi },
  ] : []),
  {
    slug: 'v99', name: 'PXN V99 Force Feedback Racing Wheel Set', subcategory: 'Racing Wheels',
    source: 'https://us.e-pxn.com/products/pxn-v99-steering-wheel',
    description: 'PXN describes a wheel, pedal set and shifter bundle. Confirm the exact package before ordering.',
    specifications: ['Dual-motor, gear-driven force feedback', '270° / 900° rotation', 'Hall-effect pedal set', '6+R H-pattern shifter', 'Wired connection'],
    platforms: multi,
    compatibility: 'PXN lists no PS5 support and says PC X-input mode has no feedback. PXN describes its 3.2 Nm torque as both peak and sustained in different sections; confirm the rating. Mounting hardware, cables, power supply and separate handbrake are not verified in the listed package.',
    includedComponents: [
      { name: 'V99 steering wheel' }, { name: 'Pedal set' }, { name: '6+R gear shifter' },
    ],
    optionalAccessories: [
      { name: 'PXN PD HM pedals', productId: 'pxn-pd-hm-pedals', note: 'Sold separately; PXN specifies an RJ45 connection to the wheel base for console use.', sourceUrl: 'https://us.e-pxn.com/products/pxn-v99-steering-wheel' },
    ],
  },
  ...(includeDrafts ? [
  { slug: 'v10', name: 'PXN V10', subcategory: 'Racing Wheels', platforms: multi },
  { slug: 'v9', name: 'PXN V9', subcategory: 'Racing Wheels', specifications: ['USB wired'], platforms: legacyMulti },
  {
    slug: 'v3-pro', name: 'PXN V3 Pro Racing Wheel Set', subcategory: 'Racing Wheels',
    source: 'https://shop.e-pxn.com/products/pxn-v3-pro-steering-wheel',
    description: 'PXN lists these components in its standard bundle. Confirm the exact package and colour before ordering.',
    specifications: ['180° rotation', 'Vibration feedback; no force feedback', 'Accelerator and brake pedals', 'Wired USB connection'],
    platforms: legacyMulti,
    compatibility: 'Xbox requires a compatible controller; no feedback in PC X-input mode. PXN lists sequential shifting, but a separate shifter, handbrake and power adapter are not verified in the standard box.',
    includedComponents: [
      { name: 'Steering wheel' }, { name: 'Foot pedal set' }, { name: 'C-type mounting bracket' },
      { name: 'Data cables × 2' }, { name: 'User manual' },
    ],
  },
  { slug: 'v3-pro-0', name: 'PXN V3 PRO (Orange / Black)', subcategory: 'Racing Wheels', specifications: ['Wired', 'Shock feature'], platforms: legacyMulti },
  { slug: 'v900', name: 'PXN V900', subcategory: 'Racing Wheels', platforms: legacyMulti },
  {
    slug: 'pd-hm-pedals', name: 'PXN PD HM Pedals', subcategory: 'Pedals',
    specifications: ['Brake and throttle', 'Hall-effect magnetic sensors'], platforms: pc,
    compatibility: 'Clutch is a separate add-on; compatible base connections vary by model.',
  },
  {
    slug: 'pd-hm-clutch', name: 'PXN PD HM Clutch Pedal', subcategory: 'Pedal Accessories',
    source: 'https://shop.e-pxn.com/products/pxn-pd-hm-clutch-pedal',
    specifications: ['Hall-effect magnetic sensor', 'USB-C and RJ connections'], platforms: pc,
    compatibility: 'For PD HM pedals; check base and platform connection requirements.',
  },
  {
    slug: 'vector-x', name: 'PXN Vector X Pedals', subcategory: 'Pedals',
    source: 'https://shop.e-pxn.com/products/pxn-vector-x-pedals',
    specifications: ['Brake and throttle; three-pedal option available', 'Load-cell brake', 'USB via control box'], platforms: pc,
    compatibility: 'Connects to PC via ZP control box, not directly to a wheel base.',
  },
  {
    slug: 'vector-x-clutch', name: 'PXN Vector X Clutch Pedal', subcategory: 'Pedal Accessories',
    source: 'https://shop.e-pxn.com/products/pxn-vector-x-clutch-pedal',
    specifications: ['30 kg load-cell sensor'], compatibility: 'Add-on for Vector X pedals.',
  },
  {
    slug: 'a7', name: 'PXN A7 Shifter', subcategory: 'Shifters',
    source: 'https://shop.e-pxn.com/products/pxn-a7-gaming-gear-shifter-6-1-shift-lever',
    specifications: ['6+1 H-pattern', 'USB and RJ11 cables'],
    compatibility: 'PC via USB; console connection requires a compatible PXN wheel. Check the manufacturer instructions.',
  },
  { slug: 'sf-sh', name: 'PXN SF SH Shifter', subcategory: 'Shifters', specifications: ['H-pattern and sequential modes'], platforms: pc },
  { slug: 'sf-u', name: 'PXN SF U Shifter', subcategory: 'Shifters', platforms: pc },
  {
    slug: 'sf-smg', name: 'PXN SF SMG Shifter', subcategory: 'Shifters',
    source: 'https://shop.e-pxn.com/products/pxn-sf-smg-shifter',
    specifications: ['Sequential shifting', 'Hall magnetic sensor', 'Adjustable resistance'], platforms: pc,
  },
  { slug: 'hb-s', name: 'PXN HB S Handbrake', subcategory: 'Handbrakes', platforms: pc },
  { slug: 'cb1', name: 'PXN CB1 Control Button Box', subcategory: 'Racing Controls and Accessories', platforms: pc },
  { slug: 'a10', name: 'PXN A10 Foldable Racing Wheel Stand', subcategory: 'Mounts and Clamps' },
  { slug: 'a11', name: 'PXN A11 Foldable Racing Wheel Stand', subcategory: 'Mounts and Clamps' },
  ] : []),
]

const pxn: WheelProduct[] = pxnEntries.map(({ slug, source, specifications, ...product }) => ({
  ...product,
  id: `pxn-${slug}`,
  brand: 'PXN',
  category: getWheelCategory(product.subcategory),
  model: product.name,
  productType: product.subcategory,
  publicationStatus: slug === 'v99' || slug === 'v9-gen2' || slug === 'v900-gen2' ? 'published' : 'draft',
  sourceUrl: source ?? `https://www.e-pxn.com/products/racing-wheel/${slug}`,
  specifications: specifications ?? [],
  ...ownerProductSettings[`pxn-${slug}`],
}))

export const wheelProducts: WheelProduct[] = [...moza, ...pxn]
