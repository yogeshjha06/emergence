"use client"

import { useState, useEffect } from 'react'
import { X, Zap, TrendingUp, TrendingDown, Activity, AlertTriangle } from 'lucide-react'
import { Card } from './ui/card'

interface EnergyData {
  region: string
  regionName: string
  capacity: number
  demand: number
  renewable: number
  carbon: number
  stress: number
  trend: 'up' | 'down' | 'stable'
}

interface DataPanelProps {
  regionId: string | null
  onClose: () => void
}

export function CyberpunkDataPanel({ regionId, onClose }: DataPanelProps) {
  const [data, setData] = useState<EnergyData | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!regionId) return

    setLoading(true)
    // Simulate API call - replace with actual API
    setTimeout(() => {
      setData({
        region: regionId,
        regionName: getRegionName(regionId),
        capacity: Math.random() * 50000 + 10000,
        demand: Math.random() * 40000 + 8000,
        renewable: Math.random() * 100,
        carbon: Math.random() * 500 + 200,
        stress: Math.random() * 100,
        trend: ['up', 'down', 'stable'][Math.floor(Math.random() * 3)] as any
      })
      setLoading(false)
    }, 500)
  }, [regionId])

  if (!regionId) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <Card className="relative w-full max-w-4xl max-h-[90vh] overflow-auto bg-neutral-900 border-2 border-cyan-500/30 shadow-2xl shadow-cyan-500/20">
        {/* Cyberpunk Header */}
        <div className="relative bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 p-6 border-b border-cyan-500/30">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg bg-neutral-800/80 hover:bg-red-500/20 border border-neutral-700 hover:border-red-500 transition-all"
          >
            <X className="w-5 h-5 text-neutral-400 hover:text-red-400" />
          </button>
          
          <div className="relative">
            <div className="text-xs font-mono text-cyan-400 mb-1">REGION_ID: {regionId}</div>
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
              {loading ? 'LOADING...' : data?.regionName}
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
              <span className="text-xs font-mono text-neutral-400">LIVE DATA STREAM</span>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="p-12 flex items-center justify-center">
            <div className="w-16 h-16 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin"></div>
          </div>
        ) : data ? (
          <div className="p-6 space-y-6">
            {/* Key Metrics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <MetricCard
                icon={<Zap className="w-5 h-5" />}
                label="CAPACITY"
                value={`${(data.capacity / 1000).toFixed(1)}K`}
                unit="MW"
                color="cyan"
              />
              <MetricCard
                icon={<Activity className="w-5 h-5" />}
                label="DEMAND"
                value={`${(data.demand / 1000).toFixed(1)}K`}
                unit="MW"
                color="purple"
              />
              <MetricCard
                icon={<TrendingUp className="w-5 h-5" />}
                label="RENEWABLE"
                value={data.renewable.toFixed(1)}
                unit="%"
                color="green"
              />
              <MetricCard
                icon={<AlertTriangle className="w-5 h-5" />}
                label="STRESS"
                value={data.stress.toFixed(1)}
                unit="%"
                color={data.stress > 75 ? 'red' : data.stress > 60 ? 'orange' : 'green'}
              />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ChartCard title="POWER GENERATION" data={data} />
              <ChartCard title="CARBON INTENSITY" data={data} />
            </div>

            {/* Trend Indicator */}
            <div className="flex items-center justify-between p-4 bg-neutral-800/50 border border-neutral-700 rounded-lg">
              <div className="flex items-center gap-3">
                {data.trend === 'up' ? (
                  <TrendingUp className="w-6 h-6 text-green-400" />
                ) : data.trend === 'down' ? (
                  <TrendingDown className="w-6 h-6 text-red-400" />
                ) : (
                  <Activity className="w-6 h-6 text-yellow-400" />
                )}
                <div>
                  <div className="text-sm font-mono text-neutral-400">24H TREND</div>
                  <div className="text-lg font-bold text-white">{data.trend.toUpperCase()}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-mono text-neutral-400">CARBON</div>
                <div className="text-lg font-bold text-orange-400">{data.carbon.toFixed(0)} gCO₂/kWh</div>
              </div>
            </div>
          </div>
        ) : null}
      </Card>
    </div>
  )
}

function MetricCard({ icon, label, value, unit, color }: any) {
  const colors = {
    cyan: 'from-cyan-500/20 to-cyan-500/5 border-cyan-500/30 text-cyan-400',
    purple: 'from-purple-500/20 to-purple-500/5 border-purple-500/30 text-purple-400',
    green: 'from-green-500/20 to-green-500/5 border-green-500/30 text-green-400',
    red: 'from-red-500/20 to-red-500/5 border-red-500/30 text-red-400',
    orange: 'from-orange-500/20 to-orange-500/5 border-orange-500/30 text-orange-400',
  }

  return (
    <div className={`p-4 bg-gradient-to-br ${colors[color]} border rounded-lg`}>
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <span className="text-xs font-mono text-neutral-400">{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold">{value}</span>
        <span className="text-sm font-mono opacity-60">{unit}</span>
      </div>
    </div>
  )
}

function ChartCard({ title, data }: any) {
  return (
    <div className="p-4 bg-neutral-800/50 border border-neutral-700 rounded-lg">
      <div className="text-xs font-mono text-cyan-400 mb-4">{title}</div>
      <div className="h-32 flex items-end gap-2">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="flex-1 bg-gradient-to-t from-cyan-500 to-purple-500 rounded-t opacity-70 hover:opacity-100 transition-opacity"
            style={{ height: `${Math.random() * 100}%` }}
          ></div>
        ))}
      </div>
    </div>
  )
}

function getRegionName(regionId: string): string {
  const names: Record<string, string> = {
    'IN-NO': 'NORTH INDIA',
    'IN-EA': 'EAST INDIA',
    'IN-WE': 'WEST INDIA',
    'IN-SO': 'SOUTH INDIA',
  }
  return names[regionId] || regionId
}
