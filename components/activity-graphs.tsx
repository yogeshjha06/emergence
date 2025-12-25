"use client"

import { CardContent } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

// Mock data for mission activity overview
const missionActivityData = [
  { phase: "Data\nCollection", completed: 85, pending: 15 },
  { phase: "Analysis", completed: 70, pending: 30 },
  { phase: "Processing", completed: 60, pending: 40 },
  { phase: "Report\nGeneration", completed: 45, pending: 55 },
  { phase: "Distribution", completed: 30, pending: 70 },
]

export function ActivityGraphs() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg bg-neutral-900/50 border border-neutral-800/50 backdrop-blur-sm overflow-hidden">
        <div className="p-4 border-b border-neutral-800/50">
          <h3 className="text-cyan-400 text-sm font-mono tracking-wider">ENCRYPTED CHAT ACTIVITY</h3>
        </div>
        <div className="p-6 pt-0 flex flex-col items-center">
          <div className="relative w-32 h-32 mb-4">
            <div className="absolute inset-0 border-2 border-cyan-500/60 rounded-full opacity-60 animate-pulse"></div>
            <div className="absolute inset-2 border border-cyan-500/40 rounded-full opacity-40"></div>
            <div className="absolute inset-4 border border-cyan-500/20 rounded-full opacity-20"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-px bg-cyan-500/30"></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-px h-full bg-cyan-500/30"></div>
            </div>
          </div>
          <div className="text-xs text-neutral-500 space-y-1 w-full font-mono">
            <div className="flex justify-between">
              <span># 2025-06-17 14:23 UTC</span>
            </div>
            <div className="text-cyan-400">&gt; [AGT:gh0stfire] ::: INIT &gt;&gt; ^^^ loading secure channel</div>
            <div className="text-orange-500">&gt; CH#2 | 1231.9082464.500...xR3</div>
            <div className="text-cyan-400">&gt; KEY LOCKED</div>
            <div className="text-neutral-400">
              &gt; MSG &gt;&gt; "...mission override initiated... awaiting delta node clearance"
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-neutral-900/50 border border-neutral-800/50 backdrop-blur-sm overflow-hidden">
        <div className="p-4 border-b border-neutral-800/50">
          <h3 className="text-cyan-400 text-sm font-mono tracking-wider">MISSION ACTIVITY OVERVIEW</h3>
        </div>
        <CardContent className="p-6 pt-4">
          <div className="h-48 relative">
            <div className="absolute inset-0 grid grid-cols-8 grid-rows-6 opacity-20">
              {Array.from({ length: 48 }).map((_, i) => (
                <div key={i} className="border border-neutral-700/50"></div>
              ))}
            </div>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={missionActivityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" opacity={0.3} />
                <XAxis dataKey="phase" stroke="#666" fontSize={12} />
                <YAxis stroke="#666" />
                <Tooltip
                  contentStyle={{ backgroundColor: "#1a1f3a", border: "1px solid #ff6b6b" }}
                  labelStyle={{ color: "#ff6b6b" }}
                />
                <Bar dataKey="completed" stackId="a" fill="#00ff88" />
                <Bar dataKey="pending" stackId="a" fill="#ff3333" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </div>
    </div>
  )
}
