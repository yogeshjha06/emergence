"use client"

import { Brain, TrendingUp, AlertTriangle } from 'lucide-react'
import type { Prediction } from '@/lib/ai/prediction-engine'
import { REGION_NAMES } from '@/lib/constants/regions'

interface AiInsightsProps {
  predictions: Prediction[]
}

export function AiInsights({ predictions }: AiInsightsProps) {
  return (
    <div className="bg-neutral-900 rounded-lg border border-neutral-800 p-6">
      <div className="flex items-center gap-3 mb-6">
        <Brain className="w-6 h-6 text-purple-500" />
        <h3 className="text-lg font-semibold text-white">AI Predictions</h3>
        <span className="text-xs text-neutral-500 ml-auto">Next 6-8 hours</span>
      </div>
      
      <div className="space-y-4">
        {predictions.map(pred => (
          <div
            key={pred.region}
            className="bg-neutral-800/50 rounded-lg p-4 border border-neutral-700"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="text-sm font-semibold text-white mb-1">
                  {REGION_NAMES[pred.region]}
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-3 h-3 text-purple-400" />
                  <span className="text-xs text-purple-400">
                    {Math.round(pred.confidence * 100)}% confidence
                  </span>
                </div>
              </div>
              <div className="text-xs text-neutral-500">{pred.timeframe}</div>
            </div>
            
            <p className="text-sm text-neutral-300 mb-3">{pred.forecast}</p>
            
            {pred.recommendations.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-neutral-400">
                  <AlertTriangle className="w-3 h-3" />
                  <span>Recommendations:</span>
                </div>
                <ul className="space-y-1">
                  {pred.recommendations.map((rec, i) => (
                    <li key={i} className="text-xs text-neutral-400 pl-5">
                      • {rec}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
