import { electricityMaps } from './electricity-maps'
import { govData } from './gov-data'
import { weather } from './weather-service'

export interface RegionalData {
  region: string
  carbonIntensity: number | null
  carbonTrend: number | null
  renewableCapacity: number | null
  weather: {
    temperature: number
    windSpeed: number
    cloudCover: number
    solarRadiation: number
  } | null
  timestamp: number
}

export interface UnifiedEnergyData {
  regions: RegionalData[]
  national: {
    totalRenewableCapacity: number | null
    totalRenewablePotential: number | null
  }
  timestamp: number
  errors: string[]
}

class DataAggregator {
  async fetchAll(): Promise<UnifiedEnergyData> {
    const errors: string[] = []
    const timestamp = Date.now()
    
    // Parallel fetch all data sources
    const [carbonData, weatherData, renewableCapacity, renewablePotential] = await Promise.allSettled([
      electricityMaps.getAllRegions(),
      weather.getAllRegionsWeather(),
      govData.getRenewableCapacity(),
      govData.getRenewablePotential()
    ])
    
    // Process carbon intensity
    const carbonMap = new Map<string, any>()
    if (carbonData.status === 'fulfilled') {
      carbonData.value.forEach(d => carbonMap.set(d.zone, d))
    } else {
      errors.push(`Carbon data: ${carbonData.reason}`)
    }
    
    // Process weather
    const weatherMap = weatherData.status === 'fulfilled' ? weatherData.value : {}
    if (weatherData.status === 'rejected') {
      errors.push(`Weather data: ${weatherData.reason}`)
    }
    
    // Build regional data
    const regions: RegionalData[] = ['IN-NO', 'IN-WE', 'IN-SO', 'IN-EA'].map(zone => {
      const carbon = carbonMap.get(zone)
      const w = weatherMap[zone]
      
      return {
        region: zone,
        carbonIntensity: carbon?.carbonIntensity ?? null,
        carbonTrend: this.calculateTrend(carbon),
        renewableCapacity: null, // Will be enriched from state mapping
        weather: w ? {
          temperature: w.current_weather.temperature,
          windSpeed: w.current_weather.windspeed,
          cloudCover: w.hourly?.cloudcover?.[0] ?? 0,
          solarRadiation: w.hourly?.direct_radiation?.[0] ?? 0
        } : null,
        timestamp
      }
    })
    
    // National aggregates
    const national = {
      totalRenewableCapacity: renewableCapacity.status === 'fulfilled' 
        ? this.sumRenewableCapacity(renewableCapacity.value.records)
        : null,
      totalRenewablePotential: renewablePotential.status === 'fulfilled'
        ? this.sumRenewablePotential(renewablePotential.value.records)
        : null
    }
    
    return { regions, national, timestamp, errors }
  }
  
  private calculateTrend(carbon: any): number | null {
    // Placeholder for trend calculation from history
    return null
  }
  
  private sumRenewableCapacity(records: any[]): number {
    return records.reduce((sum, r) => sum + (parseFloat(r.total_mw) || 0), 0)
  }
  
  private sumRenewablePotential(records: any[]): number {
    return records.reduce((sum, r) => sum + (parseFloat(r.total_potential_mw) || 0), 0)
  }
}

export const dataAggregator = new DataAggregator()
