import { BaseService } from './base-service'

interface WeatherData {
  latitude: number
  longitude: number
  current_weather: {
    temperature: number
    windspeed: number
    winddirection: number
    weathercode: number
    time: string
  }
  hourly?: {
    temperature_2m: number[]
    windspeed_10m: number[]
    cloudcover: number[]
    direct_radiation: number[]
  }
}

export class WeatherService extends BaseService {
  private readonly baseUrl = 'https://api.open-meteo.com/v1/forecast'
  
  // Major Indian cities coordinates
  private readonly locations = {
    'IN-NO': { lat: 28.6139, lon: 77.2090, name: 'Delhi' },
    'IN-WE': { lat: 19.0760, lon: 72.8777, name: 'Mumbai' },
    'IN-SO': { lat: 13.0827, lon: 80.2707, name: 'Chennai' },
    'IN-EA': { lat: 22.5726, lon: 88.3639, name: 'Kolkata' },
    'IN-CENTRAL': { lat: 20.5937, lon: 78.9629, name: 'India' }
  }
  
  async getWeather(region: keyof typeof this.locations): Promise<WeatherData> {
    const loc = this.locations[region]
    return this.fetch(
      `${this.baseUrl}?latitude=${loc.lat}&longitude=${loc.lon}&current_weather=true&hourly=temperature_2m,windspeed_10m,cloudcover,direct_radiation`,
      { cacheTTL: 600000 } // 10 min
    )
  }
  
  async getAllRegionsWeather(): Promise<Record<string, WeatherData>> {
    const results = await Promise.all(
      Object.keys(this.locations).map(async (region) => ({
        region,
        data: await this.getWeather(region as keyof typeof this.locations)
      }))
    )
    return Object.fromEntries(results.map(r => [r.region, r.data]))
  }
}

export const weather = new WeatherService()
