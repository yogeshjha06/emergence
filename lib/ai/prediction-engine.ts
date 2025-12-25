import type { StressScore } from '../algorithms/stress-score'
import type { RegionalData } from '../integrations/data-aggregator'

export interface Prediction {
  region: string
  forecast: string
  confidence: number
  timeframe: string
  recommendations: string[]
  timestamp: number
}

export class PredictionEngine {
  async predict(
    scores: StressScore[],
    historicalData: RegionalData[]
  ): Promise<Prediction[]> {
    return scores.map(score => {
      const predictions: Prediction = {
        region: score.region,
        forecast: this.generateForecast(score),
        confidence: this.calculateConfidence(score),
        timeframe: '6-8 hours',
        recommendations: this.generateRecommendations(score),
        timestamp: Date.now()
      }
      
      return predictions
    })
  }
  
  private generateForecast(score: StressScore): string {
    if (score.level === 'CRITICAL') {
      return `High probability of load shedding. Grid stress at ${score.score}% with carbon intensity spike and weather impact.`
    }
    
    if (score.level === 'WARNING') {
      return `Elevated stress levels detected. Demand approaching capacity limits. Monitor for potential supply issues.`
    }
    
    if (score.level === 'WATCH') {
      return `Moderate stress observed. Current conditions stable but weather affecting renewable generation.`
    }
    
    return `Normal grid operations. No immediate concerns detected.`
  }
  
  private calculateConfidence(score: StressScore): number {
    const factorCount = Object.values(score.factors).filter(f => f > 0.3).length
    return Math.min(0.95, 0.6 + (factorCount * 0.15))
  }
  
  private generateRecommendations(score: StressScore): string[] {
    const recs: string[] = []
    
    if (score.factors.carbonSpike > 0.4) {
      recs.push('Increase renewable energy dispatch')
      recs.push('Reduce coal plant dependency')
    }
    
    if (score.factors.weatherImpact > 0.5) {
      recs.push('Activate backup thermal capacity')
      recs.push('Prepare for solar/wind generation drop')
    }
    
    if (score.factors.renewableGap > 0.4) {
      recs.push('Import power from neighboring regions')
      recs.push('Implement demand response programs')
    }
    
    if (score.level === 'CRITICAL') {
      recs.push('Alert grid operators immediately')
      recs.push('Prepare load shedding schedules')
    }
    
    return recs.length > 0 ? recs : ['Continue monitoring grid conditions']
  }
}

export const predictionEngine = new PredictionEngine()
