import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { apiId, params } = await request.json()

    const API_CONFIG = {
      "carbon-intensity": {
        endpoint: "https://api.electricitymap.com/v3/carbon-intensity/latest",
        method: "GET",
        authHeader: "auth-token",
      },
      "energy-consumption": {
        endpoint: "https://data.gov.in/api/datastore/sql",
        method: "GET",
      },
      "weather-impact": {
        endpoint: "https://api.open-meteo.com/v1/forecast",
        method: "GET",
      },
    } as const

    const apiConfig = API_CONFIG[apiId as keyof typeof API_CONFIG]
    if (!apiConfig) {
      return NextResponse.json({ curl: "" })
    }

    const url = new URL(apiConfig.endpoint)
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, value as string)
    })

    let curl = `curl -X ${apiConfig.method} "${url.toString()}"`
    if (apiConfig.authHeader) {
      curl += ` \\\n  -H "${apiConfig.authHeader}: <api-token>"`
    }
    curl += ` \\\n  -H "Content-Type: application/json"`

    return NextResponse.json({ curl })
  } catch {
    return NextResponse.json({ curl: "" })
  }
}
