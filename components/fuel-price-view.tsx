"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Fuel } from "lucide-react"

export function FuelPriceView() {
  const [loading, setLoading] = useState(true)
  const [prices, setPrices] = useState<any[]>([])

  useEffect(() => {
    fetch("/api/fuel-prices")
      .then(res => res.json())
      .then(d => {
        if (d.success && Array.isArray(d.data)) {
          setPrices(d.data)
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(12)].map((_, i) => (
            <Card key={i} className="bg-neutral-800 border-neutral-700 p-4">
              <div className="h-4 w-32 bg-neutral-700 rounded animate-pulse mb-3" />
              <div className="space-y-2">
                <div className="h-4 w-full bg-neutral-700 rounded animate-pulse" />
                <div className="h-4 w-full bg-neutral-700 rounded animate-pulse" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-orange-500 mb-2">FUEL PRICE INTELLIGENCE</h2>
        <p className="text-neutral-400 text-sm">Real-time energy economics - Live diesel & petrol prices across India</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {prices.length > 0 ? prices.map((state: any, idx: number) => (
          <Card key={idx} className="bg-neutral-800 border-neutral-700 p-4">
            <div className="flex items-center gap-2 mb-3">
              <Fuel className="w-4 h-4 text-orange-500" />
              <div className="text-sm font-bold text-white">{state.state || "N/A"}</div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-500">Diesel:</span>
                <span className="text-green-400 font-mono">₹{state.diesel || "N/A"}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-neutral-500">Petrol:</span>
                <span className="text-cyan-400 font-mono">₹{state.petrol || "N/A"}</span>
              </div>
            </div>
          </Card>
        )) : (
          <div className="col-span-full text-center text-neutral-500 py-8">No fuel price data available</div>
        )}
      </div>
    </div>
  )
}
