"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EnergyService } from "@/lib/api/energy-service"
import { TrendingUp, TrendingDown } from "lucide-react"

interface StateDetailPanelProps {
  region: string
}

export function StateDetailPanel({ region }: StateDetailPanelProps) {
  const [data, setData] = useState<unknown>(null)
  const [loading, setLoading] = useState(false)

  const stateMapping = EnergyService.getStateMapping()
  const regionData = stateMapping[region as keyof typeof stateMapping]

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      // Simulate fetching data for the region
      const result = await EnergyService.fetchFromApi("carbon-intensity", {
        zone: region,
      })
      setData(result)
      setLoading(false)
    }

    if (region) {
      fetchData()
    }
  }, [region])

  if (!regionData) return null

  return (
    <div className="space-y-4">
      <Card className="bg-neutral-800 border-neutral-700">
        <CardHeader>
          <CardTitle className="text-cyan-400">{regionData.name} Region</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { label: "Carbon Intensity", value: "320", unit: "gCO2/kWh", trend: "up" },
              { label: "Renewable %", value: "45", unit: "%", trend: "up" },
              { label: "Demand", value: "8.5", unit: "GW", trend: "down" },
              { label: "Solar Capacity", value: "12.3", unit: "GW", trend: "up" },
              { label: "Wind Capacity", value: "8.7", unit: "GW", trend: "stable" },
              { label: "Hydro Reserve", value: "62", unit: "%", trend: "up" },
            ].map((metric, idx) => (
              <div key={idx} className="p-3 bg-neutral-700 rounded border border-neutral-600">
                <div className="text-xs text-neutral-400 mb-1">{metric.label}</div>
                <div className="flex items-end gap-2">
                  <span className="text-xl font-bold text-orange-400">{metric.value}</span>
                  <span className="text-xs text-neutral-500">{metric.unit}</span>
                  {metric.trend === "up" && <TrendingUp className="w-4 h-4 text-green-500" />}
                  {metric.trend === "down" && <TrendingDown className="w-4 h-4 text-red-500" />}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-neutral-800 border-neutral-700">
        <CardHeader>
          <CardTitle className="text-sm text-cyan-400">API Data Response</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-neutral-900 p-3 rounded border border-neutral-700 text-xs font-mono text-cyan-400 overflow-auto max-h-48">
            <pre>{loading ? "Loading..." : data ? JSON.stringify(data, null, 2) : "No data"}</pre>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
