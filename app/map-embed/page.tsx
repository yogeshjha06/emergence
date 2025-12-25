"use client"

import { Suspense } from 'react'
import { InteractiveMap } from '@/components/interactive-map'
import { useSearchParams } from 'next/navigation'

function MapContent() {
  const searchParams = useSearchParams()
  const mode = (searchParams.get('mode') || 'regional') as 'regional' | 'state'
  const state = searchParams.get('state') || ''

  return (
    <InteractiveMap
      mode={mode}
      selectedRegion={state}
      onRegionClick={(id) => console.log('Region:', id)}
      onStateClick={(id) => console.log('State:', id)}
    />
  )
}

export default function MapEmbedPage() {
  return (
    <div className="w-full h-screen bg-neutral-900">
      <Suspense fallback={<div className="flex items-center justify-center h-full text-white">Loading...</div>}>
        <MapContent />
      </Suspense>
    </div>
  )
}
