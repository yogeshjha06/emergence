// Energy data types
export interface EnergyMetric {
  id: string
  name: string
  value: number
  unit: string
  trend: "up" | "down" | "stable"
  change: number
  timestamp: number
}

export interface StateEnergyData {
  region: string
  regionName: string
  carbonIntensity?: number
  renewablePercentage?: number
  consumption?: number
  weather?: WeatherData
  metrics: EnergyMetric[]
}

export interface WeatherData {
  temperature: number
  windSpeed: number
  cloudCover: number
  solarRadiation: number
}

export interface ApiPlaygroundRequest {
  apiId: string
  params: Record<string, string>
  response?: unknown
  loading?: boolean
  error?: string
}
