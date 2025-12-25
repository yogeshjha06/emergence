import { NextResponse } from 'next/server'
import { electricityMaps } from '@/lib/integrations/electricity-maps'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const region = searchParams.get('region')
  
  try {
    if (region) {
      const data = await electricityMaps.getCarbonIntensity(region)
      return NextResponse.json({ success: true, data })
    }
    
    const data = await electricityMaps.getAllRegions()
    return NextResponse.json({ success: true, data })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
