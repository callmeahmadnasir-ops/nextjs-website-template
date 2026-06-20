// Currency conversion helper
export type Currency = 'PKR' | 'USD'

// Approximate conversion rate (PKR per 1 USD)
const RATE = 280

export function convertPrice(pricePKR: number, currency: Currency): string {
  if (currency === 'USD') {
    const usd = pricePKR / RATE
    if (usd === 0) return 'Free'
    return `$${usd.toFixed(2)}`
  }
  // PKR
  if (pricePKR === 0) return 'Free'
  return `Rs ${Math.round(pricePKR).toLocaleString('en-PK')}`
}

export function convertPriceRaw(pricePKR: number, currency: Currency): number {
  if (currency === 'USD') return pricePKR / RATE
  return pricePKR
}
