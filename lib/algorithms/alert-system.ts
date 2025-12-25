import type { StressScore } from './stress-score'

export interface Alert {
  id: string
  region: string
  level: 'CRITICAL' | 'WARNING' | 'WATCH'
  message: string
  reason: string
  score: number
  timestamp: number
}

export class AlertSystem {
  private alerts: Alert[] = []
  private readonly maxAlerts = 100
  
  process(scores: StressScore[]): Alert[] {
    const newAlerts: Alert[] = []
    
    scores.forEach(score => {
      if (score.level === 'NORMAL') return
      
      const alert: Alert = {
        id: `${score.region}-${Date.now()}`,
        region: score.region,
        level: score.level,
        message: this.generateMessage(score),
        reason: this.generateReason(score),
        score: score.score,
        timestamp: score.timestamp
      }
      
      newAlerts.push(alert)
    })
    
    this.alerts = [...newAlerts, ...this.alerts].slice(0, this.maxAlerts)
    
    return newAlerts
  }
  
  private generateMessage(score: StressScore): string {
    const region = score.region.replace('IN-', '')
    
    if (score.level === 'CRITICAL') {
      return `${region}: Critical power stress detected (${score.score}%)`
    }
    if (score.level === 'WARNING') {
      return `${region}: High stress warning (${score.score}%)`
    }
    return `${region}: Moderate stress watch (${score.score}%)`
  }
  
  private generateReason(score: StressScore): string {
    const reasons: string[] = []
    
    if (score.factors.carbonSpike > 0.3) {
      reasons.push('Carbon intensity spike')
    }
    if (score.factors.weatherImpact > 0.5) {
      reasons.push('Weather affecting RE generation')
    }
    if (score.factors.renewableGap > 0.4) {
      reasons.push('Renewable capacity gap')
    }
    
    return reasons.join(', ') || 'Multiple factors'
  }
  
  getActive(): Alert[] {
    const cutoff = Date.now() - 3600000 // 1 hour
    return this.alerts.filter(a => a.timestamp > cutoff)
  }
  
  getByLevel(level: Alert['level']): Alert[] {
    return this.getActive().filter(a => a.level === level)
  }
  
  clear() {
    this.alerts = []
  }
}

export const alertSystem = new AlertSystem()
