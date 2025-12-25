import { API_CONFIG } from "./config"

interface ApiResponse {
  status: "success" | "error"
  data?: unknown
  error?: string
  timestamp: number
  source: string
}

export class EnergyService {
  static async fetchFromApi(apiId: string, params: Record<string, string>): Promise<ApiResponse> {
    try {
      const response = await fetch("/api/energy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ apiId, params }),
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const result = await response.json()
      return result
    } catch (error) {
      return {
        status: "error",
        error: error instanceof Error ? error.message : "Unknown error",
        timestamp: Date.now(),
        source: apiId,
      }
    }
  }

  static async generateCurl(apiId: string, params: Record<string, string>): Promise<string> {
    try {
      const response = await fetch("/api/energy/curl", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ apiId, params }),
      })

      if (!response.ok) throw new Error("Failed to generate CURL")
      const data = await response.json()
      return data.curl || ""
    } catch {
      return ""
    }
  }

  static getApiConfig() {
    return API_CONFIG.energyApis
  }

  static getStateMapping() {
    return API_CONFIG.stateMapping
  }
}
