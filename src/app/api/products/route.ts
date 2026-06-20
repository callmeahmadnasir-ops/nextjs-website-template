import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const [freebies, digital, physical] = await Promise.all([
      db.product.findMany({
        where: { category: 'freebie' },
        orderBy: { sortOrder: 'asc' },
      }),
      db.product.findMany({
        where: { category: 'digital' },
        orderBy: { sortOrder: 'asc' },
      }),
      db.product.findMany({
        where: { category: 'physical' },
        orderBy: { sortOrder: 'asc' },
      }),
    ])

    return NextResponse.json({
      freebies,
      digital,
      physical,
    })
  } catch (error) {
    console.error('Failed to fetch products:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}
