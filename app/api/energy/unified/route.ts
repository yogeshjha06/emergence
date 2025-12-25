import { NextResponse } from 'next/server'
import { dataAggregator } from '@/lib/integrations/data-aggregator'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function GET() {
  try {
    const data = await dataAggregator.fetchAll()
    
    return NextResponse.json({
      success: true,
      data,
      meta: {
        timestamp: Date.now(),
        version: '1.0',
        sources: ['ElectricityMaps', 'OpenMeteo', 'GovDataIndia']
      }
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: Date.now()
    }, { status: 500 })
  }
}
