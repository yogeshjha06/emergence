"use client"

import { TrendingUp, TrendingDown, Minus, Cloud, Zap, Wind } from 'lucide-react'
import type { StressScore } from '@/lib/algorithms'

interface SignalCardsProps {
  scores: StressScore[]
}

export function SignalCards({ scores }: SignalCardsProps) {
  const avgScore = scores.reduce((sum, s) => sum + s.score, 0) / scores.length
  const avgCarbon = scores.reduce((sum, s) => sum + s.factors.carbonSpike, 0) / scores.length
  const avgWeather = scores.reduce((sum, s) => sum + s.factors.weatherImpact, 0) / scores.length
  
  const signals = [
    {
      label: 'Avg Stress Score',
      value: Math.round(avgScore),
      unit: '%',
      icon: Zap,
      trend: avgScore > 50 ? 'up' : avgScore > 30 ? 'stable' : 'down',
      color: avgScore > 60 ? 'red' : avgScore > 40 ? 'orange' : 'green'
    },
    {
      label: 'Carbon Intensity',
      value: Math.round(avgCarbon * 100),
      unit: '%',
      icon: TrendingUp,
      trend: avgCarbon > 0.3 ? 'up' : 'stable',
      color: avgCarbon > 0.3 ? 'red' : 'orange'
    },
    {
      label: 'Weather Impact',
      value: Math.round(avgWeather * 100),
      unit: '%',
      icon: Cloud,
      trend: avgWeather > 0.5 ? 'up' : 'stable',
      color: avgWeather > 0.5 ? 'orange' : 'green'
    },
    {
      label: 'RE Generation',
      value: Math.round((1 - avgWeather) * 100),
      unit: '%',
      icon: Wind,
      trend: avgWeather < 0.3 ? 'up' : 'down',
      color: avgWeather < 0.3 ? 'green' : 'orange'
    }
  ]
  
  const getColorClass = (color: string) => {
    switch (color) {
      case 'red': return 'text-red-500 bg-red-950/30 border-red-500/30'
      case 'orange': return 'text-orange-500 bg-orange-950/30 border-orange-500/30'
      case 'green': return 'text-green-500 bg-green-950/30 border-green-500/30'
      default: return 'text-blue-500 bg-blue-950/30 border-blue-500/30'
    }
  }
  
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {signals.map((signal, i) => (
        <div
          key={i}
          className={`p-4 rounded-lg border ${getColorClass(signal.color)}`}
        >
          <div className="flex items-start justify-between mb-2">
            <signal.icon className="w-5 h-5" />
            {signal.trend === 'up' && <TrendingUp className="w-4 h-4" />}
            {signal.trend === 'down' && <TrendingDown className="w-4 h-4" />}
            {signal.trend === 'stable' && <Minus className="w-4 h-4" />}
          </div>
          <div className="text-2xl font-bold mb-1">
            {signal.value}{signal.unit}
          </div>
          <div className="text-xs opacity-70">{signal.label}</div>
        </div>
      ))}
    </div>
  )
}
