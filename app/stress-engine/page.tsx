"use client"

import { useStressData } from '@/hooks/use-stress-data'
import { StressAlerts } from '@/components/stress-alerts'
import { InteractiveMap } from '@/components/interactive-map'
import { SignalCards } from '@/components/signal-cards'
import { AiInsights } from '@/components/ai-insights'
import { RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState, useEffect } from 'react'
import type { Prediction } from '@/lib/ai/prediction-engine'

export default function StressEnginePage() {
  const { data, loading, error, refresh } = useStressData(300000)
  const [predictions, setPredictions] = useState<Prediction[]>([])
  
  useEffect(() => {
    const fetchPredictions = async () => {
      try {
        const res = await fetch('/api/predictions')
        const json = await res.json()
        if (json.success) {
          setPredictions(json.data.predictions)
        }
      } catch (err) {
        console.error('Failed to fetch predictions:', err)
      }
    }
    
    fetchPredictions()
    const interval = setInterval(fetchPredictions, 300000)
    return () => clearInterval(interval)
  }, [])
  
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-neutral-950">
        <div className="text-neutral-400">Loading stress data...</div>
      </div>
    )
  }
  
  if (error) {
    return (
      <div className="flex items-center justify-center h-screen bg-neutral-950">
        <div className="text-red-400">Error: {error}</div>
      </div>
    )
  }
  
  if (!data) return null
  
  return (
    <div className="min-h-screen bg-neutral-950 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              India Power Stress Engine
            </h1>
            <p className="text-neutral-400 text-sm">
              Real-time grid stress detection • Last update: {new Date(data.timestamp).toLocaleString()}
            </p>
          </div>
          <Button
            onClick={refresh}
            variant="outline"
            size="sm"
            className="gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </Button>
        </div>
        
        <StressAlerts alerts={data.alerts} />
        
        <SignalCards scores={data.scores} />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-neutral-900 rounded-lg border border-neutral-800 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">India Power Grid Map</h3>
            <InteractiveMap scores={data.scores} />
          </div>
          
          {predictions.length > 0 && (
            <AiInsights predictions={predictions} />
          )}
        </div>
      </div>
    </div>
  )
}
