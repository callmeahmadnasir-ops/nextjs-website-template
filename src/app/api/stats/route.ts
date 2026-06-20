import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const stats = await db.stat.findMany({
      orderBy: { label: 'asc' },
    })
    // Return in a stable display order
    const order = ['Followers', 'Happy Clients', 'Digital Products', 'Resources Shared']
    const sorted = [...stats].sort(
      (a, b) => order.indexOf(a.label) - order.indexOf(b.label)
    )
    return NextResponse.json(sorted)
  } catch (error) {
    console.error('Failed to fetch stats:', error)
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    )
  }
}
