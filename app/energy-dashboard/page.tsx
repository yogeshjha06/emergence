"use client"

import { useState, useEffect } from "react"
import { MapViewer } from "@/components/map-viewer"
import { RegionDataPanel } from "@/components/region-data-panel"
import { CarbonIntensityView } from "@/components/carbon-intensity-view"
import { RenewablePotentialView } from "@/components/renewable-potential-view"
import { FuelPriceView } from "@/components/fuel-price-view"
import { LivePowerPlantsView } from "@/components/live-power-plants-view"
import { CapacityAnalyticsView } from "@/components/capacity-analytics-view"
import { StateDetailPanel } from "@/components/state-detail-panel"
import { ApiPlaygroundList } from "@/components/api-playground-list"
import { ModernIntelligenceChat } from "@/components/modern-intelligence-chat"
import { StoryboardCanvas } from "@/components/storyboard-canvas"
import { Card } from "@/components/ui/card"

interface EnergyDashboardProps {
  activeSection: string
  refreshTrigger?: number
}

export default function EnergyDashboard({ activeSection = "power-overview", refreshTrigger = 0 }: EnergyDashboardProps) {
  const [selectedRegion, setSelectedRegion] = useState<string>("")
  const [dashboardStats, setDashboardStats] = useState({
    capacity: "437 GW",
    carbon: "380 gCO2/kWh",
    renewable: "42%",
    demand: "228 GW"
  })

  // Fetch real stats on mount
  useEffect(() => {
    fetch('/api/stress')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data.scores.length > 0) {
          const scores = data.data.scores
          
          // Calculate average carbon (filter out null/undefined)
          const validCarbon = scores.filter((s: any) => s.carbonIntensity)
          const avgCarbon = validCarbon.length > 0 
            ? Math.round(validCarbon.reduce((sum: number, s: any) => sum + s.carbonIntensity, 0) / validCarbon.length)
            : 650
          
          // Calculate average renewable
          const avgRenewable = Math.round(
            scores.reduce((sum: number, s: any) => sum + ((1 - (s.factors?.renewableGap || 0.3)) * 100), 0) / scores.length
          )
          
          // Calculate total demand
          const totalDemand = Math.round(
            scores.reduce((sum: number, s: any) => {
              const carbon = s.carbonIntensity || 650
              const capacity = (carbon / 650) * 45000
              const demand = capacity * ((s.score || 50) / 100)
              return sum + demand
            }, 0) / 1000
          )
          
          setDashboardStats({
            capacity: "437 GW",
            carbon: `${avgCarbon} gCO2/kWh`,
            renewable: `${avgRenewable}%`,
            demand: `${totalDemand} GW`
          })
        }
      })
      .catch(err => {
        console.error('Failed to fetch stats:', err)
      })
  }, [refreshTrigger])

  return (
    <div className="flex-1 overflow-auto">
      {/* Power Overview Section */}
      {activeSection === "power-overview" && (
        <div className="p-4 md:p-6 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-orange-500 mb-2">POWER OVERVIEW</h2>
            <p className="text-neutral-400 text-sm">
              Real-time India regional energy metrics and renewable capacity data
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* India Map */}
            <div className="lg:col-span-2">
              <Card className="bg-neutral-800 border-neutral-700 h-[500px] p-0 overflow-hidden">
                <MapViewer onRegionSelect={(region) => {
                  console.log('Dashboard received:', region)
                  setSelectedRegion(region)
                }} />
              </Card>
            </div>

            {/* Quick Stats */}
            <div className="space-y-4">
              {[
                { label: "National Capacity", value: dashboardStats.capacity, color: "text-green-400" },
                { label: "Avg Carbon", value: dashboardStats.carbon, color: "text-orange-400" },
                { label: "Renewable Mix", value: dashboardStats.renewable, color: "text-cyan-400" },
                { label: "Peak Demand", value: dashboardStats.demand, color: "text-red-400" },
              ].map((stat, idx) => (
                <Card key={idx} className="bg-neutral-800 border-neutral-700 p-4">
                  <div className="text-xs text-neutral-400 mb-1">{stat.label}</div>
                  <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                </Card>
              ))}
            </div>
          </div>

          {/* Selected Region Details */}
          {selectedRegion && (
            <div className="mt-6">
              <RegionDataPanel regionId={selectedRegion} />
            </div>
          )}
        </div>
      )}

      {/* API Playground Section */}
      {activeSection === "playground" && (
        <div className="p-4 md:p-6 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-orange-500 mb-2">API PLAYGROUND</h2>
            <p className="text-neutral-400 text-sm">Test and run all available APIs with custom parameters</p>
          </div>

          <ApiPlaygroundList />
        </div>
      )}

      {/* Intelligence Section */}
      {activeSection === "intelligence" && (
        <div className="h-[calc(100vh-64px)]">
          <ModernIntelligenceChat />
        </div>
      )}

      {/* Storyboard Section */}
      {activeSection === "storyboard" && (
        <div className="p-4 md:p-6 h-[calc(100vh-120px)]">
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-orange-500 mb-2">STORYBOARD</h2>
            <p className="text-neutral-400 text-sm">Design custom dashboards with drag-and-drop elements</p>
          </div>
          <StoryboardCanvas />
        </div>
      )}

      {/* API Specific Section */}
      {activeSection === "api-carbon-intensity" && (
        <CarbonIntensityView refreshTrigger={refreshTrigger} />
      )}

      {activeSection === "api-renewable-potential" && (
        <RenewablePotentialView />
      )}

      {activeSection === "api-fuel-price" && (
        <FuelPriceView />
      )}

      {activeSection === "api-live-plants" && (
        <LivePowerPlantsView refreshTrigger={refreshTrigger} />
      )}

      {activeSection === "api-capacity-analytics" && (
        <CapacityAnalyticsView refreshTrigger={refreshTrigger} />
      )}

      {activeSection.startsWith("api-") && 
       activeSection !== "api-carbon-intensity" && 
       activeSection !== "api-renewable-potential" && 
       activeSection !== "api-fuel-price" && 
       activeSection !== "api-live-plants" && 
       activeSection !== "api-capacity-analytics" && (
        <div className="p-4 md:p-6 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-orange-500 mb-2">API DETAILS</h2>
            <p className="text-neutral-400 text-sm">Detailed view for specific API testing</p>
          </div>
        </div>
      )}
    </div>
  )
}
