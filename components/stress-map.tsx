"use client"

import type { StressScore } from '@/lib/algorithms'

interface StressMapProps {
  scores: StressScore[]
  onRegionClick?: (region: string) => void
}

export function StressMap({ scores, onRegionClick }: StressMapProps) {
  const getColor = (level: StressScore['level']) => {
    switch (level) {
      case 'CRITICAL': return '#ef4444'
      case 'WARNING': return '#f97316'
      case 'WATCH': return '#eab308'
      default: return '#22c55e'
    }
  }
  
  const regionMap = new Map(scores.map(s => [s.region, s]))
  
  return (
    <div className="bg-neutral-900 rounded-lg border border-neutral-800 p-6">
      <h3 className="text-lg font-semibold text-white mb-4">India Power Stress Map</h3>
      
      <div className="grid grid-cols-2 gap-4">
        {scores.map(score => (
          <button
            key={score.region}
            onClick={() => onRegionClick?.(score.region)}
            className="p-4 rounded-lg border transition-all hover:scale-105"
            style={{
              backgroundColor: `${getColor(score.level)}20`,
              borderColor: `${getColor(score.level)}40`
            }}
          >
            <div className="text-left">
              <div className="text-sm font-semibold text-white mb-1">
                {score.region.replace('IN-', '')}
              </div>
              <div className="text-2xl font-bold mb-2" style={{ color: getColor(score.level) }}>
                {score.score}%
              </div>
              <div className="text-xs opacity-70" style={{ color: getColor(score.level) }}>
                {score.level}
              </div>
            </div>
          </button>
        ))}
      </div>
      
      <div className="mt-6 flex gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span className="text-neutral-400">Critical (&gt;75%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-orange-500" />
          <span className="text-neutral-400">Warning (60-75%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="text-neutral-400">Watch (40-60%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-neutral-400">Normal (&lt;40%)</span>
        </div>
      </div>
    </div>
  )
}
