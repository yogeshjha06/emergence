"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Factory, Zap, MapPin, Activity } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function LivePowerPlantsView({ refreshTrigger = 0 }: { refreshTrigger?: number }) {
  const [loading, setLoading] = useState(true)
  const [plants, setPlants] = useState<any[]>([])
  const [fires, setFires] = useState<any[]>([])

  useEffect(() => {
    setLoading(true)
    Promise.all([
      fetch("/api/power-plants").then(r => r.json()),
      fetch("/api/nasa-fires").then(r => r.json())
    ]).then(([plantsData, firesData]) => {
      if (plantsData.success) setPlants(plantsData.data)
      if (firesData.success) setFires(firesData.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [refreshTrigger])

  const getPlantStatus = (plant: any) => {
    // Thermal and nuclear plants are typically always active
    if (plant.source === 'coal' || plant.source === 'gas' || plant.source === 'nuclear' || plant.source === 'thermal') {
      return "active"
    }
    // Hydro plants are usually active if they have output
    if (plant.source === 'hydro' && plant.output !== 'N/A') {
      return "active"
    }
    // Check NASA fire data for other plants
    const nearby = fires.find((f: any) => {
      const dist = Math.sqrt(
        Math.pow(f.latitude - plant.lat, 2) + Math.pow(f.longitude - plant.lon, 2)
      )
      return dist < 0.5 // Increased radius
    })
    return nearby ? "active" : "inactive"
  }

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div>
          <div className="h-8 w-64 bg-neutral-700 rounded animate-pulse mb-2" />
          <div className="h-4 w-96 bg-neutral-700 rounded animate-pulse" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="bg-neutral-800 border-neutral-700 p-4">
              <div className="h-4 w-24 bg-neutral-700 rounded animate-pulse mb-2" />
              <div className="h-8 w-16 bg-neutral-700 rounded animate-pulse" />
            </Card>
          ))}
        </div>
        <Card className="bg-neutral-800 border-neutral-700 p-4">
          <div className="h-6 w-48 bg-neutral-700 rounded animate-pulse mb-4" />
          <div className="space-y-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-neutral-700 rounded animate-pulse" />
            ))}
          </div>
        </Card>
      </div>
    )
  }

  const activePlants = plants.filter(p => getPlantStatus(p) === "active").length
  const totalOutput = plants.reduce((sum, p) => {
    const output = parseFloat(p.output?.replace(/[^\d.]/g, '') || '0')
    return sum + output
  }, 0)

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-orange-500 mb-2">LIVE POWER PLANTS</h2>
        <p className="text-neutral-400 text-sm">Real-time power plant monitoring across India</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-neutral-800 border-neutral-700 p-4">
          <div className="flex items-center gap-2 mb-2 text-cyan-400">
            <Factory className="w-5 h-5" />
            <span className="text-xs text-neutral-400">Total Plants</span>
          </div>
          <div className="text-2xl font-bold text-white">{plants.length}</div>
        </Card>
        <Card className="bg-neutral-800 border-neutral-700 p-4">
          <div className="flex items-center gap-2 mb-2 text-green-400">
            <Activity className="w-5 h-5" />
            <span className="text-xs text-neutral-400">Active Now</span>
          </div>
          <div className="text-2xl font-bold text-white">{activePlants}</div>
        </Card>
        <Card className="bg-neutral-800 border-neutral-700 p-4">
          <div className="flex items-center gap-2 mb-2 text-yellow-400">
            <Zap className="w-5 h-5" />
            <span className="text-xs text-neutral-400">Total Output</span>
          </div>
          <div className="text-2xl font-bold text-white">{totalOutput.toFixed(0)} MW</div>
        </Card>
      </div>

      <Card className="bg-neutral-800 border-neutral-700 p-4">
        <h3 className="text-lg font-bold text-orange-400 mb-4">Power Plant Status</h3>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-neutral-700">
                <TableHead className="text-neutral-400">Status</TableHead>
                <TableHead className="text-neutral-400">Name</TableHead>
                <TableHead className="text-neutral-400">Source</TableHead>
                <TableHead className="text-neutral-400">Output</TableHead>
                <TableHead className="text-neutral-400">Operator</TableHead>
                <TableHead className="text-neutral-400">Location</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {plants.length > 0 ? plants.map((plant) => {
                const status = getPlantStatus(plant)
                return (
                  <TableRow key={plant.id} className="border-neutral-700">
                    <TableCell>
                      <div className={`w-3 h-3 rounded-full ${status === 'active' ? 'bg-green-500 animate-pulse' : 'bg-neutral-600'}`} />
                    </TableCell>
                    <TableCell className="text-white font-medium">{plant.name}</TableCell>
                    <TableCell className="text-cyan-400 capitalize">{plant.source}</TableCell>
                    <TableCell className="text-yellow-400">{plant.output}</TableCell>
                    <TableCell className="text-neutral-400 text-sm">{plant.operator}</TableCell>
                    <TableCell className="text-neutral-500 text-xs">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {plant.lat.toFixed(2)}, {plant.lon.toFixed(2)}
                      </div>
                    </TableCell>
                  </TableRow>
                )
              }) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-neutral-500">No data</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  )
}
