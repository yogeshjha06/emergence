import { BaseService } from './base-service'

interface CarbonIntensity {
  zone: string
  carbonIntensity: number
  datetime: string
  fossilFreePercentage?: number
}

interface CarbonHistory {
  zone: string
  history: Array<{
    carbonIntensity: number
    datetime: string
  }>
}

export class ElectricityMapsService extends BaseService {
  private readonly apiKey = 'MYYFSC6MKCQRIRW0TCh5'
  private readonly baseUrl = 'https://api.electricitymaps.com/v3'
  private readonly zones = ['IN-EA', 'IN-NO', 'IN-SO', 'IN-WE']
  
  async getCarbonIntensity(zone: string): Promise<CarbonIntensity> {
    return this.fetch(`${this.baseUrl}/carbon-intensity/latest?zone=${zone}`, {
      headers: { 'auth-token': this.apiKey },
      cacheTTL: 300000 // 5 min
    })
  }
  
  async getCarbonHistory(zone: string): Promise<CarbonHistory> {
    return this.fetch(`${this.baseUrl}/carbon-intensity/history?zone=${zone}`, {
      headers: { 'auth-token': this.apiKey },
      cacheTTL: 600000 // 10 min
    })
  }
  
  async getAllRegions(): Promise<CarbonIntensity[]> {
    return Promise.all(this.zones.map(z => this.getCarbonIntensity(z)))
  }
  
  async getCarbonFreePercentage(zone: string): Promise<any> {
    return this.fetch(`${this.baseUrl}/carbon-free-energy/history?zone=${zone}`, {
      headers: { 'auth-token': this.apiKey },
      cacheTTL: 600000
    })
  }
}

export const electricityMaps = new ElectricityMapsService()
