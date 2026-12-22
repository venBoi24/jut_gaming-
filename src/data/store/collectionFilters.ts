import { wheelCategories, type StoreProduct } from './catalogue'
import { getPlatformInfo, getPxnModel, getWheelbaseSeries, platforms, type Platform } from './collectionData'

export type FilterKey = 'category' | 'series' | 'model' | 'platform'
export type FilterState = Record<FilterKey, string[]>
export const filterKeys: FilterKey[] = ['category', 'series', 'model', 'platform']

export function filterOptions(products: StoreProduct[]): Record<FilterKey, string[]> {
  return {
    category: wheelCategories.filter((category) => products.some((product) => product.category === category)),
    series: ['R3', 'R5', 'R9', 'R12', 'R16', 'R21', 'R25'].filter((series) => products.some((product) => getWheelbaseSeries(product).includes(series))),
    model: ['V9 Gen2', 'V900 Gen2', 'V99'].filter((model) => products.some((product) => getPxnModel(product) === model)),
    platform: platforms.filter((platform) => products.some((product) => getPlatformInfo(product)?.supported.includes(platform))),
  }
}

export function readFilters(params: URLSearchParams, options: Record<FilterKey, string[]>): FilterState {
  const values = (key: FilterKey) => [...new Set(params.getAll(key).filter((value) => options[key].includes(value)))]
  return { category: values('category'), series: values('series'), model: values('model'), platform: values('platform') }
}

export function matchesFilters(product: StoreProduct, filters: FilterState): boolean {
  const matches = (key: FilterKey, values: readonly string[]) =>
    filters[key].length === 0 || filters[key].some((value) => values.includes(value))
  const model = getPxnModel(product)
  return matches('category', [product.category])
    && matches('series', getWheelbaseSeries(product))
    && matches('model', model ? [model] : [])
    && matches('platform', getPlatformInfo(product)?.supported ?? [])
}

export function optionCount(products: StoreProduct[], filters: FilterState, key: FilterKey, value: string): number {
  const selected: FilterState = { ...filters, [key]: [value] }
  return products.filter((product) => matchesFilters(product, selected)).length
}

export function platformLabel(platform: Platform, product: StoreProduct): string {
  return platform === 'PlayStation' && product.brand === 'PXN' ? 'PlayStation (PS4)' : platform
}
