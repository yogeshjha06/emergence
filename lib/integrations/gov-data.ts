import { BaseService } from './base-service'

interface GovApiResponse {
  records: any[]
  total: number
  count: number
}

export class GovDataService extends BaseService {
  private readonly apiKey = '579b464db66ec23bdd000001e08d3b3aa93942e16e314b7c897bd6ad'
  private readonly baseUrl = 'https://api.data.gov.in/resource'
  
  private buildUrl(resourceId: string, params: Record<string, any> = {}): string {
    const query = new URLSearchParams({
      'api-key': this.apiKey,
      format: 'json',
      ...params
    })
    return `${this.baseUrl}/${resourceId}?${query}`
  }
  
  async getRenewableCapacity(): Promise<GovApiResponse> {
    return this.fetch(this.buildUrl('7ae606e1-58b0-4b62-b268-03f4d8d3ce09', {
      limit: 500
    }), { cacheTTL: 3600000 }) // 1 hour
  }
  
  async getRenewablePotential(): Promise<GovApiResponse> {
    return this.fetch(this.buildUrl('807d4f88-cd3a-434c-a07e-566865b4aca6'), {
      cacheTTL: 86400000 // 24 hours
    })
  }
  
  async getPetroleumConsumption(year: number): Promise<GovApiResponse> {
    return this.fetch(this.buildUrl('7b624b4a-1456-4945-80d0-dfb5e40ddcff', {
      'filters[year]': year,
      limit: 20
    }), { cacheTTL: 3600000 })
  }
  
  async getLPGDistributors(): Promise<GovApiResponse> {
    return this.fetch(this.buildUrl('84f8814d-288b-4f25-a18e-86e5453ce510'), {
      cacheTTL: 86400000
    })
  }
}

export const govData = new GovDataService()
