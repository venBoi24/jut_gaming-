// Dual-currency price presentation. A product carries at most one *verified* seller
// quote; the other currency is always a derived reference and must be labelled as such.

export type PriceCurrency = 'USD' | 'TZS'

export type PriceTier = 'tz-verified' | 'intl-verified'

export type PriceBearing = {
  sellingPriceTZS?: number
  priceUsd?: number
}

export type PriceDisplay = {
  usd: string
  tzs: string
  tier: PriceTier
  verifiedCurrency: PriceCurrency
  verifiedAmount: number
  primary: string
  secondary: string
  note: string
}

export const usdToTzsRate = 2798.3656
export const usdToTzsRateDate = '2026-12-23'
export const usdToTzsRateSource = 'Xe mid-market rate, 10:59 UTC 2026-12-23'
export const usdToTzsRateCrossCheck = 'ExchangeRate-API (open.er-api.com) 2026-12-23 00:02 UTC: 1 USD = 2,773.963819 TZS'

const usdFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const tzsFormatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })
const rateFormatter = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export function formatUsd(amount: number): string {
  return usdFormatter.format(amount)
}

export function formatTzs(amount: number): string {
  return `TSh ${tzsFormatter.format(amount)}`
}

// Converted shilling figures are rounded to the nearest 100 so they cannot be read
// as a quotable retail price.
function tzsFromUsd(amount: number): number {
  return Math.round((amount * usdToTzsRate) / 100) * 100
}

function usdFromTzs(amount: number): number {
  return Math.round((amount / usdToTzsRate) * 100) / 100
}

export function priceFor(product: PriceBearing): PriceDisplay | null {
  if (product.sellingPriceTZS !== undefined) {
    const verified = product.sellingPriceTZS
    const convertedUsd = usdFromTzs(verified)
    return {
      usd: formatUsd(convertedUsd),
      tzs: formatTzs(verified),
      tier: 'tz-verified',
      verifiedCurrency: 'TZS',
      verifiedAmount: verified,
      primary: formatTzs(verified),
      secondary: `${formatUsd(convertedUsd)} USD`,
      note: `Verified Tanzanian selling price. The USD figure is a converted reference at 1 USD = ${rateFormatter.format(usdToTzsRate)} TZS (${usdToTzsRateDate}), not a separately verified price.`,
    }
  }
  if (product.priceUsd !== undefined) {
    const verified = product.priceUsd
    const convertedTzs = tzsFromUsd(verified)
    return {
      usd: formatUsd(verified),
      tzs: formatTzs(convertedTzs),
      tier: 'intl-verified',
      verifiedCurrency: 'USD',
      verifiedAmount: verified,
      primary: `${formatUsd(verified)} USD`,
      secondary: formatTzs(convertedTzs),
      note: `Verified international selling price. The TSh figure is a converted reference at 1 USD = ${rateFormatter.format(usdToTzsRate)} TZS (${usdToTzsRateDate}) and is not a confirmed Tanzanian retail price.`,
    }
  }
  return null
}

export const contactForPriceLabel = 'Contact for Price'

export function priceLabelFor(product: PriceBearing): string {
  const price = priceFor(product)
  if (!price) return contactForPriceLabel
  return `${price.primary} / ${price.secondary}`
}
