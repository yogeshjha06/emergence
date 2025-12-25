"use client"

import { useState } from 'react'
import { InteractiveMap } from './interactive-map'
import { CyberpunkDataPanel } from './cyberpunk-data-panel'

export function MapViewer({ onRegionSelect }: { onRegionSelect?: (region: string) => void }) {
  const [viewMode, setViewMode] = useState<'regional' | 'state'>('regional')
  const [selectedRegion, setSelectedRegion] = useState<string>('')

  const handleRegionClick = (regionId: string) => {
    console.log('Region clicked:', regionId)
    setSelectedRegion(regionId)
    onRegionSelect?.(regionId)
  }

  return (
    <div className="w-full h-full flex flex-col bg-neutral-900 rounded-lg border border-neutral-700 overflow-hidden">
      {/* Toggle Header */}
      <div className="flex items-center justify-between p-3 border-b border-neutral-700/50 bg-neutral-800/50">
        <h3 className="text-sm font-semibold text-neutral-300">India Energy Map</h3>
        
        <div className="flex gap-1 bg-neutral-800 rounded-lg p-1">
          <button
            onClick={() => setViewMode('regional')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              viewMode === 'regional'
                ? 'bg-orange-500 text-white shadow-lg'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Regional
          </button>
          <button
            onClick={() => setViewMode('state')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              viewMode === 'state'
                ? 'bg-orange-500 text-white shadow-lg'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            State Level
          </button>
        </div>
      </div>

      {/* Map Container */}
      <div className="flex-1 overflow-hidden p-4">
        <InteractiveMap
          mode={viewMode}
          selectedRegion={selectedRegion}
          onRegionClick={handleRegionClick}
          onStateClick={(stateId) => console.log('State clicked:', stateId)}
        />
      </div>
    </div>
  )
}
