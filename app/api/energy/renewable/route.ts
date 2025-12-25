import { NextResponse } from 'next/server'
import { govData } from '@/lib/integrations/gov-data'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const type = searchParams.get('type') || 'capacity'
  
  try {
    let data
    
    switch (type) {
      case 'capacity':
        data = await govData.getRenewableCapacity()
        break
      case 'potential':
        data = await govData.getRenewablePotential()
        break
      default:
        return NextResponse.json({
          success: false,
          error: 'Invalid type. Use: capacity, potential'
        }, { status: 400 })
    }
    
    return NextResponse.json({ success: true, data })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
