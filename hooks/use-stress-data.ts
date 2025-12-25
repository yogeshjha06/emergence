import { useState, useEffect } from 'react'
import type { StressScore, Alert } from '@/lib/algorithms'

interface StressData {
  scores: StressScore[]
  alerts: Alert[]
  summary: {
    critical: number
    warning: number
    watch: number
    normal: number
  }
  timestamp: number
}

export function useStressData(refreshInterval = 300000) {
  const [data, setData] = useState<StressData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  
  const fetchData = async () => {
    try {
      const res = await fetch('/api/stress')
      const json = await res.json()
      
      if (json.success) {
        setData(json.data)
        setError(null)
      } else {
        setError(json.error)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }
  
  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, refreshInterval)
    return () => clearInterval(interval)
  }, [refreshInterval])
  
  return { data, loading, error, refresh: fetchData }
}
