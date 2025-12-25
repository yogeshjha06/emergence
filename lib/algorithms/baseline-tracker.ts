interface HistoricalPoint {
  value: number
  timestamp: number
}

export class BaselineTracker {
  private history = new Map<string, HistoricalPoint[]>()
  private readonly maxPoints = 288 // 24 hours at 5-min intervals
  
  add(key: string, value: number) {
    const points = this.history.get(key) || []
    points.push({ value, timestamp: Date.now() })
    
    if (points.length > this.maxPoints) {
      points.shift()
    }
    
    this.history.set(key, points)
  }
  
  getAverage(key: string, hours: number = 24): number | null {
    const points = this.history.get(key)
    if (!points || points.length === 0) return null
    
    const cutoff = Date.now() - hours * 3600000
    const recent = points.filter(p => p.timestamp > cutoff)
    
    if (recent.length === 0) return null
    
    return recent.reduce((sum, p) => sum + p.value, 0) / recent.length
  }
  
  getTrend(key: string, hours: number = 1): number | null {
    const points = this.history.get(key)
    if (!points || points.length < 2) return null
    
    const cutoff = Date.now() - hours * 3600000
    const recent = points.filter(p => p.timestamp > cutoff)
    
    if (recent.length < 2) return null
    
    const first = recent[0].value
    const last = recent[recent.length - 1].value
    
    return ((last - first) / first) * 100
  }
  
  getSpike(key: string, current: number): number | null {
    const avg = this.getAverage(key, 24)
    if (!avg) return null
    
    return ((current - avg) / avg) * 100
  }
}

export const baselineTracker = new BaselineTracker()
