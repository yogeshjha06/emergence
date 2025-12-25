"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Zap, Wind, Factory, ChevronLeft, ChevronRight } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { InteractiveMap } from "@/components/interactive-map"
import { Button } from "@/components/ui/button"

const STATE_MAP: Record<string, string> = {
  'andhra pradesh': 'IN-AP', 'arunachal pradesh': 'IN-AR', 'assam': 'IN-AS', 'bihar': 'IN-BR',
  'chhattisgarh': 'IN-CT', 'goa': 'IN-GA', 'gujarat': 'IN-GJ', 'haryana': 'IN-HR',
  'himachal pradesh': 'IN-HP', 'jharkhand': 'IN-JH', 'karnataka': 'IN-KA', 'kerala': 'IN-KL',
  'madhya pradesh': 'IN-MP', 'maharashtra': 'IN-MH', 'manipur': 'IN-MN', 'meghalaya': 'IN-ML',
  'mizoram': 'IN-MZ', 'nagaland': 'IN-NL', 'odisha': 'IN-OR', 'punjab': 'IN-PB',
  'rajasthan': 'IN-RJ', 'sikkim': 'IN-SK', 'tamil nadu': 'IN-TN', 'telangana': 'IN-TG',
  'tripura': 'IN-TR', 'uttar pradesh': 'IN-UP', 'uttarakhand': 'IN-UT', 'west bengal': 'IN-WB',
  'chandigarh': 'IN-CH', 'delhi': 'IN-DL'
}

export function RenewablePotentialView() {
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState<any[]>([])
  const [selectedState, setSelectedState] = useState<string | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    fetch("/api/cea-statewise")
      .then(res => res.json())
      .then(d => {
        if (d.success) {
          setData(d.data)
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div>
          <div className="h-8 w-64 bg-neutral-700 rounded animate-pulse mb-2" />
          <div className="h-4 w-96 bg-neutral-700 rounded animate-pulse" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-neutral-800 border-neutral-700 p-4 h-[500px]">
            <div className="w-full h-full bg-neutral-700 rounded animate-pulse" />
          </Card>
          <Card className="bg-neutral-800 border-neutral-700 p-6">
            <div className="h-6 w-32 bg-neutral-700 rounded animate-pulse mb-4" />
            <div className="space-y-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-16 bg-neutral-700 rounded animate-pulse" />
              ))}
            </div>
          </Card>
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

  const selectedData = selectedState ? data.find(s => STATE_MAP[s.state?.toLowerCase()] === selectedState) : null
  const stateScores = data.map(s => {
    const stateId = STATE_MAP[s.state?.toLowerCase()]
    const res = parseFloat(s.res || 0)
    return stateId ? { state: stateId, carbonIntensity: res > 1000 ? 300 : res > 500 ? 400 : 500 } : null
  }).filter(Boolean)

  const currentCard = data[currentIndex]

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-orange-500 mb-2">INDIA POWER CAPACITY</h2>
        <p className="text-neutral-400 text-sm">State-wise installed capacity - Renewable, Hydro & Thermal</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-neutral-800 border-neutral-700 p-4 h-[500px]">
          <InteractiveMap stateScores={stateScores} onStateClick={setSelectedState} mode="state" />
        </Card>

        {selectedData ? (
          <Card className="bg-neutral-800 border-neutral-700 p-6">
            <h3 className="text-xl font-bold text-orange-400 mb-4">{selectedData.state}</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-neutral-900 rounded">
                <Zap className="w-5 h-5 text-green-400" />
                <div className="flex-1">
                  <div className="text-xs text-neutral-500">Renewable Energy</div>
                  <div className="text-lg font-bold text-green-400">{parseFloat(selectedData.res || 0).toFixed(2)} MW</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-neutral-900 rounded">
                <Wind className="w-5 h-5 text-cyan-400" />
                <div className="flex-1">
                  <div className="text-xs text-neutral-500">Hydro Power</div>
                  <div className="text-lg font-bold text-cyan-400">{parseFloat(selectedData.hydro || 0).toFixed(2)} MW</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-neutral-900 rounded">
                <Factory className="w-5 h-5 text-orange-400" />
                <div className="flex-1">
                  <div className="text-xs text-neutral-500">Thermal Power</div>
                  <div className="text-lg font-bold text-orange-400">{parseFloat(selectedData.thermal_total || 0).toFixed(2)} MW</div>
                </div>
              </div>
              <div className="p-3 bg-neutral-900 rounded">
                <div className="text-xs text-neutral-500 mb-1">Total Capacity</div>
                <div className="text-2xl font-bold text-white">{parseFloat(selectedData.grand_total || 0).toFixed(2)} MW</div>
              </div>
            </div>
          </Card>
        ) : (
          <div className="relative h-[500px]">
            <div className="absolute inset-0 flex items-center justify-center px-4">
              <Card className="bg-neutral-800 border-neutral-700 p-6 w-full">
                <h3 className="text-xl font-bold text-orange-400 mb-4">{currentCard?.state || 'Loading...'}</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-neutral-900 rounded">
                    <Zap className="w-5 h-5 text-green-400" />
                    <div className="flex-1">
                      <div className="text-xs text-neutral-500">Renewable</div>
                      <div className="text-lg font-bold text-green-400">{parseFloat(currentCard?.res || 0).toFixed(2)} MW</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-neutral-900 rounded">
                    <Wind className="w-5 h-5 text-cyan-400" />
                    <div className="flex-1">
                      <div className="text-xs text-neutral-500">Hydro</div>
                      <div className="text-lg font-bold text-cyan-400">{parseFloat(currentCard?.hydro || 0).toFixed(2)} MW</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-neutral-900 rounded">
                    <Factory className="w-5 h-5 text-orange-400" />
                    <div className="flex-1">
                      <div className="text-xs text-neutral-500">Thermal</div>
                      <div className="text-lg font-bold text-orange-400">{parseFloat(currentCard?.thermal_total || 0).toFixed(2)} MW</div>
                    </div>
                  </div>
                  <div className="p-3 bg-neutral-900 rounded">
                    <div className="text-xs text-neutral-500 mb-1">Total</div>
                    <div className="text-2xl font-bold text-white">{parseFloat(currentCard?.grand_total || 0).toFixed(2)} MW</div>
                  </div>
                </div>
              </Card>
            </div>
            <Button variant="ghost" size="icon" className="absolute left-2 top-1/2 -translate-y-1/2 bg-neutral-900/80" onClick={() => setCurrentIndex((prev) => (prev - 1 + data.length) % data.length)}>
              <ChevronLeft className="w-6 h-6 text-orange-500" />
            </Button>
            <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 bg-neutral-900/80" onClick={() => setCurrentIndex((prev) => (prev + 1) % data.length)}>
              <ChevronRight className="w-6 h-6 text-orange-500" />
            </Button>
          </div>
        )}
      </div>

      <Card className="bg-neutral-800 border-neutral-700 p-4">
        <h3 className="text-lg font-bold text-orange-400 mb-4">State-wise Installed Capacity</h3>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-neutral-700">
                <TableHead className="text-neutral-400">State</TableHead>
                <TableHead className="text-neutral-400 text-right">Renewable (MW)</TableHead>
                <TableHead className="text-neutral-400 text-right">Hydro (MW)</TableHead>
                <TableHead className="text-neutral-400 text-right">Thermal (MW)</TableHead>
                <TableHead className="text-neutral-400 text-right">Total (MW)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.length > 0 ? data.map((state, idx) => (
                <TableRow key={idx} className="border-neutral-700 cursor-pointer hover:bg-neutral-700/50" onClick={() => { const id = STATE_MAP[state.state?.toLowerCase()]; if (id) setSelectedState(id) }}>
                  <TableCell className="text-white font-medium">{state.state}</TableCell>
                  <TableCell className="text-green-400 text-right">{parseFloat(state.res || 0).toFixed(2)}</TableCell>
                  <TableCell className="text-cyan-400 text-right">{parseFloat(state.hydro || 0).toFixed(2)}</TableCell>
                  <TableCell className="text-orange-400 text-right">{parseFloat(state.thermal_total || 0).toFixed(2)}</TableCell>
                  <TableCell className="text-white text-right font-bold">{parseFloat(state.grand_total || 0).toFixed(2)}</TableCell>
                </TableRow>
              )) : <TableRow><TableCell colSpan={5} className="text-center text-neutral-500">No data</TableCell></TableRow>}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  )
}
