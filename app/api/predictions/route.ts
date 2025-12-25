import { NextResponse } from 'next/server'
import { dataAggregator } from '@/lib/integrations/data-aggregator'
import { stressCalculator } from '@/lib/algorithms/stress-score'
import { predictionEngine } from '@/lib/ai/prediction-engine'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const energyData = await dataAggregator.fetchAll()
    const scores = stressCalculator.calculateAll(energyData.regions)
    const predictions = await predictionEngine.predict(scores, energyData.regions)
    
    return NextResponse.json({
      success: true,
      data: {
        predictions,
        scores,
        timestamp: Date.now()
      }
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
