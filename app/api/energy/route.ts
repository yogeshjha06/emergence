import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { apiId, params } = await request.json()

    const API_CONFIG = {
      "carbon-intensity": {
        endpoint: "https://api.electricitymap.com/v3/carbon-intensity/latest",
        headers: {
          "auth-token": process.env.ELECTRICITY_MAP_API_KEY || "",
        },
      },
      "energy-consumption": {
        endpoint: "https://data.gov.in/api/datastore/sql",
        headers: {},
      },
      "weather-impact": {
        endpoint: "https://api.open-meteo.com/v1/forecast",
        headers: {},
      },
    } as const

    const apiConfig = API_CONFIG[apiId as keyof typeof API_CONFIG]
    if (!apiConfig) {
      return NextResponse.json({ status: "error", error: "API not found", timestamp: Date.now(), source: apiId })
    }

    const url = new URL(apiConfig.endpoint)
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, value as string)
    })

    const response = await fetch(url.toString(), {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...apiConfig.headers,
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const data = await response.json()
    return NextResponse.json({
      status: "success",
      data,
      timestamp: Date.now(),
      source: apiId,
    })
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        error: error instanceof Error ? error.message : "Unknown error",
        timestamp: Date.now(),
        source: "api",
      },
      { status: 500 },
    )
  }
}
