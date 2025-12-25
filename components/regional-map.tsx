"use client"

import { useState } from 'react'
import { STATE_TO_REGION, REGION_NAMES } from '@/lib/constants/regions'

interface RegionalMapProps {
  onRegionSelect?: (regionId: string) => void
  selectedRegion?: string
}

export function RegionalMap({ onRegionSelect, selectedRegion }: RegionalMapProps) {
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null)

  // Get all states for a region
  const getStatesForRegion = (regionId: string): string[] => {
    return Object.entries(STATE_TO_REGION)
      .filter(([_, region]) => region === regionId)
      .map(([state]) => state)
  }

  const getRegionColor = (regionId: string): string => {
    if (selectedRegion === regionId) return '#f97316'
    if (hoveredRegion === regionId) return '#fb923c'
    return 'rgba(55, 65, 81, 0.6)'
  }

  const regions = [
    { id: 'IN-NO', label: 'NORTH', states: getStatesForRegion('IN-NO') },
    { id: 'IN-EA', label: 'EAST', states: getStatesForRegion('IN-EA') },
    { id: 'IN-WE', label: 'WEST', states: getStatesForRegion('IN-WE') },
    { id: 'IN-SO', label: 'SOUTH', states: getStatesForRegion('IN-SO') },
  ]

  return (
    <div className="w-full h-full flex items-center justify-center bg-neutral-900 rounded border border-neutral-700/50 relative overflow-hidden">
      <svg viewBox="0 0 500 600" className="w-full h-full">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* North Region */}
        <path
          d="M 250 40 L 300 80 L 310 150 L 270 140 L 240 80 Z"
          fill={getRegionColor('IN-NO')}
          stroke="#00d9ff"
          strokeWidth="2"
          className="cursor-pointer transition-all"
          onClick={() => onRegionSelect?.('IN-NO')}
          onMouseEnter={() => setHoveredRegion('IN-NO')}
          onMouseLeave={() => setHoveredRegion(null)}
          filter="url(#glow)"
        >
          <title>{REGION_NAMES['IN-NO']} ({regions[0].states.length} states)</title>
        </path>

        {/* West Region */}
        <path
          d="M 140 140 L 250 130 L 260 300 L 160 280 Z"
          fill={getRegionColor('IN-WE')}
          stroke="#00d9ff"
          strokeWidth="2"
          className="cursor-pointer transition-all"
          onClick={() => onRegionSelect?.('IN-WE')}
          onMouseEnter={() => setHoveredRegion('IN-WE')}
          onMouseLeave={() => setHoveredRegion(null)}
          filter="url(#glow)"
        >
          <title>{REGION_NAMES['IN-WE']} ({regions[2].states.length} states)</title>
        </path>

        {/* East Region */}
        <path
          d="M 310 140 L 350 160 L 360 300 L 270 310 Z"
          fill={getRegionColor('IN-EA')}
          stroke="#00d9ff"
          strokeWidth="2"
          className="cursor-pointer transition-all"
          onClick={() => onRegionSelect?.('IN-EA')}
          onMouseEnter={() => setHoveredRegion('IN-EA')}
          onMouseLeave={() => setHoveredRegion(null)}
          filter="url(#glow)"
        >
          <title>{REGION_NAMES['IN-EA']} ({regions[1].states.length} states)</title>
        </path>

        {/* South Region */}
        <path
          d="M 180 310 L 320 310 L 300 480 L 200 460 Z"
          fill={getRegionColor('IN-SO')}
          stroke="#00d9ff"
          strokeWidth="2"
          className="cursor-pointer transition-all"
          onClick={() => onRegionSelect?.('IN-SO')}
          onMouseEnter={() => setHoveredRegion('IN-SO')}
          onMouseLeave={() => setHoveredRegion(null)}
          filter="url(#glow)"
        >
          <title>{REGION_NAMES['IN-SO']} ({regions[3].states.length} states)</title>
        </path>

        {/* Region labels */}
        <text
          x="265"
          y="110"
          fontSize="13"
          fill="#00d9ff"
          fontWeight="bold"
          textAnchor="middle"
          className="pointer-events-none"
        >
          NORTH
        </text>
        <text
          x="180"
          y="220"
          fontSize="13"
          fill="#00d9ff"
          fontWeight="bold"
          textAnchor="middle"
          className="pointer-events-none"
        >
          WEST
        </text>
        <text
          x="310"
          y="230"
          fontSize="13"
          fill="#00d9ff"
          fontWeight="bold"
          textAnchor="middle"
          className="pointer-events-none"
        >
          EAST
        </text>
        <text
          x="250"
          y="400"
          fontSize="13"
          fill="#00d9ff"
          fontWeight="bold"
          textAnchor="middle"
          className="pointer-events-none"
        >
          SOUTH
        </text>
      </svg>

      {/* Region Info Overlay */}
      {hoveredRegion && (
        <div className="absolute bottom-4 left-4 bg-neutral-800/95 border border-neutral-700 rounded-lg p-3 backdrop-blur-sm">
          <div className="text-sm font-semibold text-orange-400">
            {REGION_NAMES[hoveredRegion]}
          </div>
          <div className="text-xs text-neutral-400 mt-1">
            {getStatesForRegion(hoveredRegion).length} states/UTs
          </div>
        </div>
      )}
    </div>
  )
}
