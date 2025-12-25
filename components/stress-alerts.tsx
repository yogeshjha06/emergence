"use client"

import { AlertTriangle, AlertCircle, Info } from 'lucide-react'
import type { Alert } from '@/lib/algorithms'

interface StressAlertsProps {
  alerts: Alert[]
}

export function StressAlerts({ alerts }: StressAlertsProps) {
  const critical = alerts.filter(a => a.level === 'CRITICAL')
  const warning = alerts.filter(a => a.level === 'WARNING')
  const watch = alerts.filter(a => a.level === 'WATCH')
  
  return (
    <div className="space-y-3">
      <div className="flex gap-4">
        <div className="flex-1 bg-red-950/30 border border-red-500/30 rounded-lg p-4">
          <div className="flex items-center gap-2 text-red-400 mb-1">
            <AlertTriangle className="w-4 h-4" />
            <span className="text-sm font-semibold">CRITICAL</span>
          </div>
          <div className="text-2xl font-bold text-red-500">{critical.length}</div>
        </div>
        
        <div className="flex-1 bg-orange-950/30 border border-orange-500/30 rounded-lg p-4">
          <div className="flex items-center gap-2 text-orange-400 mb-1">
            <AlertCircle className="w-4 h-4" />
            <span className="text-sm font-semibold">WARNING</span>
          </div>
          <div className="text-2xl font-bold text-orange-500">{warning.length}</div>
        </div>
        
        <div className="flex-1 bg-yellow-950/30 border border-yellow-500/30 rounded-lg p-4">
          <div className="flex items-center gap-2 text-yellow-400 mb-1">
            <Info className="w-4 h-4" />
            <span className="text-sm font-semibold">WATCH</span>
          </div>
          <div className="text-2xl font-bold text-yellow-500">{watch.length}</div>
        </div>
      </div>
      
      <div className="space-y-2">
        {alerts.slice(0, 5).map(alert => (
          <div
            key={alert.id}
            className={`p-3 rounded-lg border ${
              alert.level === 'CRITICAL' 
                ? 'bg-red-950/20 border-red-500/30 text-red-400'
                : alert.level === 'WARNING'
                ? 'bg-orange-950/20 border-orange-500/30 text-orange-400'
                : 'bg-yellow-950/20 border-yellow-500/30 text-yellow-400'
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="font-semibold text-sm">{alert.message}</div>
                <div className="text-xs opacity-70 mt-1">{alert.reason}</div>
              </div>
              <div className="text-xs opacity-50">
                {new Date(alert.timestamp).toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
