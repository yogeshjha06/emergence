import { NextResponse } from 'next/server'
import { weather } from '@/lib/integrations/weather-service'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const region = searchParams.get('region') as any
  
  try {
    if (region) {
      const data = await weather.getWeather(region)
      return NextResponse.json({ success: true, data })
    }
    
    const data = await weather.getAllRegionsWeather()
    return NextResponse.json({ success: true, data })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
