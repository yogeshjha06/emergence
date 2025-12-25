import type { RegionalData } from '../integrations/data-aggregator'

export interface StressScore {
  region: string
  score: number
  level: 'CRITICAL' | 'WARNING' | 'WATCH' | 'NORMAL'
  factors: {
    carbonSpike: number
    weatherImpact: number
    renewableGap: number
  }
  timestamp: number
}

export class StressCalculator {
  private readonly weights = {
    carbonSpike: 0.40,
    weatherImpact: 0.35,
    renewableGap: 0.25
  }
  
  private readonly baselines = {
    'IN-NO': { carbon: 650, temp: 25 },
    'IN-WE': { carbon: 700, temp: 28 },
    'IN-SO': { carbon: 600, temp: 30 },
    'IN-EA': { carbon: 750, temp: 27 }
  }
  
  calculate(data: RegionalData): StressScore {
    const baseline = this.baselines[data.region as keyof typeof this.baselines]
    
    const carbonSpike = this.calculateCarbonSpike(data.carbonIntensity, baseline.carbon)
    const weatherImpact = this.calculateWeatherImpact(data.weather)
    const renewableGap = this.calculateRenewableGap(data)
    
    const score = (
      carbonSpike * this.weights.carbonSpike +
      weatherImpact * this.weights.weatherImpact +
      renewableGap * this.weights.renewableGap
    ) * 100
    
    return {
      region: data.region,
      score: Math.round(score),
      level: this.getLevel(score),
      factors: { carbonSpike, weatherImpact, renewableGap },
      timestamp: data.timestamp
    }
  }
  
  private calculateCarbonSpike(current: number | null, baseline: number): number {
    if (!current) return 0
    const spike = (current - baseline) / baseline
    return Math.max(0, Math.min(1, spike * 2))
  }
  
  private calculateWeatherImpact(weather: RegionalData['weather']): number {
    if (!weather) return 0.5
    
    const cloudPenalty = weather.cloudCover / 100
    const solarPenalty = weather.solarRadiation < 500 ? 0.5 : 0
    const windBonus = weather.windSpeed > 15 ? -0.2 : 0
    
    return Math.max(0, Math.min(1, cloudPenalty + solarPenalty + windBonus))
  }
  
  private calculateRenewableGap(data: RegionalData): number {
    return 0.3 // Placeholder - will use actual capacity vs demand
  }
  
  private getLevel(score: number): StressScore['level'] {
    if (score >= 75) return 'CRITICAL'
    if (score >= 60) return 'WARNING'
    if (score >= 40) return 'WATCH'
    return 'NORMAL'
  }
  
  calculateAll(regions: RegionalData[]): StressScore[] {
    return regions.map(r => this.calculate(r))
  }
}

export const stressCalculator = new StressCalculator()
