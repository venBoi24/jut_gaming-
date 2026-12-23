// Single place to configure the JUT GAMING WhatsApp enquiry number.
// Until the owner supplies the real business number, enquiries fall back to the Contact page.
export const whatsappNumberE164: string | null = null

export function buildProductEnquiryUrl(): string | null {
  if (!whatsappNumberE164) return null
  const digits = whatsappNumberE164.replace(/\D/g, '')
  return `https://wa.me/${digits}`
}

export function productEnquiryText(product: { name: string; brand: string; model: string }, variantName?: string, priceLabel?: string): string {
  const title = product.name.toLowerCase().startsWith(product.brand.toLowerCase()) ? product.name : `${product.brand} ${product.name}`
  const showModel = !product.name.toLowerCase().includes(product.model.toLowerCase())
  const parts = [`Hello JUT GAMING, I am enquiring about the ${title}${showModel ? ` (${product.model})` : ''}.`]
  if (variantName) parts.push(`Colour: ${variantName}.`)
  if (priceLabel) parts.push(`Listed price: ${priceLabel}.`)
  parts.push('Please confirm availability and the final selling price.')
  return parts.join(' ')
}
