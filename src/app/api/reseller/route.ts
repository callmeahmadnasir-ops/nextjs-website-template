import { NextResponse } from 'next/server'

// Valid reseller access keys (in production, store in DB)
const VALID_KEYS = [
  'MRSHAM-RESELLER-2024',
  'MRSHAM-RESELLER-VIP',
  'MRSHAM-RESELLER-PRO',
]

export async function POST(req: Request) {
  try {
    const { key } = await req.json()

    if (!key || typeof key !== 'string') {
      return NextResponse.json(
        { valid: false, message: 'Access key is required.' },
        { status: 400 }
      )
    }

    const normalized = key.trim().toUpperCase()

    if (VALID_KEYS.includes(normalized)) {
      return NextResponse.json({
        valid: true,
        message: 'Access granted. Welcome to the wholesale catalog.',
        catalog: [
          { name: 'Canva Pro Lifetime', wholesalePKR: 290, moq: 5 },
          { name: 'CapCut Pro (1 Year)', wholesalePKR: 450, moq: 5 },
          { name: 'Nord VPN (1 Year)', wholesalePKR: 299, moq: 5 },
          { name: 'Nexora Air Buds', wholesalePKR: 1599, moq: 4 },
          { name: '20000mAh Power Bank', wholesalePKR: 2299, moq: 3 },
          { name: 'Onyx Smartwatch', wholesalePKR: 1399, moq: 4 },
        ],
      })
    }

    return NextResponse.json(
      { valid: false, message: 'Invalid access key. Please contact support on WhatsApp.' },
      { status: 403 }
    )
  } catch (error) {
    console.error('Reseller verification failed:', error)
    return NextResponse.json(
      { valid: false, message: 'Server error. Please try again.' },
      { status: 500 }
    )
  }
}
