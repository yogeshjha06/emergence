"use client"

interface IndiaMapProps {
  onStateSelect: (region: string) => void
  selectedRegion?: string
}

export function IndiaMap({ onStateSelect, selectedRegion }: IndiaMapProps) {
  return (
    <div className="w-full h-full flex items-center justify-center bg-neutral-900 rounded border border-neutral-700/50 relative overflow-hidden">
      <svg viewBox="0 0 500 600" className="w-full h-full absolute opacity-20">
        {/* Detailed India Map SVG - Simplified geographical outline */}
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* India mainland outline - rhombus-like shape */}
        <path
          d="M 250 20 L 320 80 L 340 180 L 350 280 L 330 380 L 280 480 L 250 520 L 220 480 L 150 380 L 130 280 L 140 180 L 160 80 Z"
          fill="none"
          stroke="#00d9ff"
          strokeWidth="1"
          opacity="0.3"
        />
      </svg>

      {/* Interactive regions overlay */}
      <svg viewBox="0 0 500 600" className="w-full h-full relative z-10">
        {/* North Region - Updated shape */}
        <path
          d="M 250 40 L 300 80 L 310 150 L 270 140 L 240 80 Z"
          fill={selectedRegion === "IN-NO" ? "#ff6b6b" : "rgba(26, 31, 58, 0.4)"}
          stroke="#00d9ff"
          strokeWidth="2"
          className="cursor-pointer hover:fill-orange-500 transition-all hover:opacity-80"
          onClick={() => onStateSelect("IN-NO")}
          filter="url(#glow)"
        >
          <title>North</title>
        </path>

        {/* West Region */}
        <path
          d="M 140 140 L 250 130 L 260 300 L 160 280 Z"
          fill={selectedRegion === "IN-WE" ? "#ff6b6b" : "rgba(26, 31, 58, 0.4)"}
          stroke="#00d9ff"
          strokeWidth="2"
          className="cursor-pointer hover:fill-orange-500 transition-all hover:opacity-80"
          onClick={() => onStateSelect("IN-WE")}
          filter="url(#glow)"
        >
          <title>West</title>
        </path>

        {/* East Region */}
        <path
          d="M 310 140 L 350 160 L 360 300 L 270 310 Z"
          fill={selectedRegion === "IN-EA" ? "#ff6b6b" : "rgba(26, 31, 58, 0.4)"}
          stroke="#00d9ff"
          strokeWidth="2"
          className="cursor-pointer hover:fill-orange-500 transition-all hover:opacity-80"
          onClick={() => onStateSelect("IN-EA")}
          filter="url(#glow)"
        >
          <title>East</title>
        </path>

        {/* South Region */}
        <path
          d="M 180 310 L 320 310 L 300 480 L 200 460 Z"
          fill={selectedRegion === "IN-SO" ? "#ff6b6b" : "rgba(26, 31, 58, 0.4)"}
          stroke="#00d9ff"
          strokeWidth="2"
          className="cursor-pointer hover:fill-orange-500 transition-all hover:opacity-80"
          onClick={() => onStateSelect("IN-SO")}
          filter="url(#glow)"
        >
          <title>South</title>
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
    </div>
  )
}
