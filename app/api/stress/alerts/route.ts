import { NextResponse } from 'next/server'
import { alertSystem } from '@/lib/algorithms'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const level = searchParams.get('level') as any
  
  try {
    const alerts = level 
      ? alertSystem.getByLevel(level)
      : alertSystem.getActive()
    
    return NextResponse.json({
      success: true,
      data: alerts,
      count: alerts.length
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
