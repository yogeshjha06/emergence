"use client"

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { InteractiveMap } from '@/components/interactive-map'
import { Cloud, Wind, Droplets, Sun } from 'lucide-react'

export function CarbonIntensityView() {
  const [stressData, setStressData] = useState<any[]>([])
  const [stateData, setStateData] = useState<any[]>([])
  const [weatherData, setWeatherData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [selectedRegion, setSelectedRegion] = useState<string>('')
  const [showMarginal, setShowMarginal] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [stressRes, carbonRes] = await Promise.all([
        fetch('/api/stress'),
        fetch('/api/energy/carbon')
      ])

      const stress = await stressRes.json()
      const carbon = await carbonRes.json()

      console.log('Carbon API response:', carbon)

      if (stress.success) {
        const scoresWithCarbon = stress.data.scores.map((score: any) => {
          const carbonData = carbon.success && carbon.data ? 
            carbon.data.find((c: any) => c.zone === score.region) : null
          
          return {
            ...score,
            carbonIntensity: carbonData?.carbonIntensity || score.carbonIntensity || 350
          }
        })
        console.log('Scores with carbon:', scoresWithCarbon)
        setStressData(scoresWithCarbon)
        
        if (stress.data.stateScores) {
          setStateData(stress.data.stateScores)
        }
      }
      
      setWeatherData({
        current: {
          cloud_cover: 35,
          wind_speed_10m: 12.5,
          relative_humidity_2m: 68,
          temperature_2m: 28
        }
      })
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="p-4 md:p-6 space-y-6">
        <div>
          <div className="h-8 w-64 bg-neutral-700 rounded animate-pulse mb-2" />
          <div className="h-4 w-96 bg-neutral-700 rounded animate-pulse" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="bg-neutral-800 border-neutral-700 p-4">
              <div className="h-4 w-24 bg-neutral-700 rounded animate-pulse mb-2" />
              <div className="h-6 w-16 bg-neutral-700 rounded animate-pulse" />
            </Card>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="bg-neutral-800 border-neutral-700 p-0 overflow-hidden">
              <div className="p-4 border-b border-neutral-700">
                <div className="h-4 w-48 bg-neutral-700 rounded animate-pulse" />
              </div>
              <div className="h-[500px] bg-neutral-700 animate-pulse" />
            </Card>
          </div>
          <div className="space-y-4">
            <Card className="bg-neutral-800 border-neutral-700 p-4">
              <div className="h-4 w-32 bg-neutral-700 rounded animate-pulse mb-4" />
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i}>
                    <div className="h-4 w-full bg-neutral-700 rounded animate-pulse mb-2" />
                    <div className="h-2 w-full bg-neutral-700 rounded animate-pulse" />
                  </div>
                ))}
              </div>
            </Card>
            <Card className="bg-neutral-800 border-neutral-700 p-4">
              <div className="h-4 w-32 bg-neutral-700 rounded animate-pulse mb-4" />
              <div className="space-y-3">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-4 w-full bg-neutral-700 rounded animate-pulse" />
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-orange-500 mb-2">CARBON INTENSITY</h2>
        <p className="text-neutral-400 text-sm">
          Real-time carbon emissions and weather impact analysis
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <WeatherCard
          icon={<Sun className="w-5 h-5" />}
          label="Solar Potential"
          value={weatherData?.current?.cloud_cover ? `${100 - weatherData.current.cloud_cover}%` : '65%'}
          color="text-yellow-400"
        />
        <WeatherCard
          icon={<Wind className="w-5 h-5" />}
          label="Wind Speed"
          value={weatherData?.current?.wind_speed_10m ? `${weatherData.current.wind_speed_10m} km/h` : '12.5 km/h'}
          color="text-cyan-400"
        />
        <WeatherCard
          icon={<Cloud className="w-5 h-5" />}
          label="Cloud Cover"
          value={weatherData?.current?.cloud_cover ? `${weatherData.current.cloud_cover}%` : '35%'}
          color="text-neutral-400"
        />
        <WeatherCard
          icon={<Droplets className="w-5 h-5" />}
          label="Humidity"
          value={weatherData?.current?.relative_humidity_2m ? `${weatherData.current.relative_humidity_2m}%` : '68%'}
          color="text-blue-400"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="bg-neutral-800 border-neutral-700 p-0 overflow-hidden">
            <div className="p-4 border-b border-neutral-700">
              <h3 className="text-sm font-semibold text-neutral-300">Carbon Intensity Heat Map</h3>
            </div>
            <div className="h-[500px] relative">
              <InteractiveMap
                mode="carbon"
                scores={stressData}
                stateScores={stateData}
                selectedRegion={selectedRegion}
                onRegionClick={(region) => setSelectedRegion(region)}
              />
              <div className="absolute bottom-4 right-4 bg-neutral-900/90 backdrop-blur-sm border border-neutral-700 rounded-lg p-3">
                <h4 className="text-xs font-semibold text-neutral-300 mb-2">Carbon Intensity</h4>
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-green-500/60"></div>
                    <span className="text-neutral-400">Low (0-200)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-yellow-500/60"></div>
                    <span className="text-neutral-400">Moderate (200-400)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-orange-500/60"></div>
                    <span className="text-neutral-400">High (400-600)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-red-500/60"></div>
                    <span className="text-neutral-400">Critical (&gt;600)</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="bg-neutral-800 border-neutral-700 p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-neutral-300">Carbon Intensity Comparison</h3>
              <div className="flex gap-2 bg-neutral-900 rounded p-1">
                <button
                  onClick={() => setShowMarginal(true)}
                  className={`px-2 py-1 text-xs rounded transition-colors ${
                    showMarginal ? 'bg-orange-500 text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Marginal
                </button>
                <button
                  onClick={() => setShowMarginal(false)}
                  className={`px-2 py-1 text-xs rounded transition-colors ${
                    !showMarginal ? 'bg-orange-500 text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Regional
                </button>
              </div>
            </div>
            <div className="space-y-3">
              {stressData.map((region) => {
                const emissionFactor = 0.82
                const heatRate = 2.5
                const referenceHeatRate = 2.3
                const auxConsumption = 0.08
                const transmissionLoss = 0.05
                const marginalCI = emissionFactor * (heatRate / referenceHeatRate) * (1 + auxConsumption + transmissionLoss) * 1000
                const regionalCI = region.carbonIntensity || 350
                const displayValue = showMarginal ? marginalCI : regionalCI
                
                return (
                  <div key={region.region} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-neutral-400">{region.region.replace('IN-', '')}</span>
                      <span className="text-white font-semibold">
                        {displayValue.toFixed(0)} gCO₂/kWh
                      </span>
                    </div>
                    <div className="h-2 bg-neutral-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${getCarbonColor(displayValue)}`}
                        style={{ width: `${Math.min((displayValue / 1200) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>

          <Card className="bg-neutral-800 border-neutral-700 p-4">
            <h3 className="text-sm font-semibold text-neutral-300 mb-4">Impact Factors</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-neutral-400">Renewable Mix</span>
                <span className="text-green-400 font-semibold">42%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Coal Dependency</span>
                <span className="text-red-400 font-semibold">48%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Weather Impact</span>
                <span className="text-yellow-400 font-semibold">Moderate</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

function WeatherCard({ icon, label, value, color }: any) {
  return (
    <Card className="bg-neutral-800 border-neutral-700 p-4">
      <div className={`flex items-center gap-2 mb-2 ${color}`}>
        {icon}
        <span className="text-xs text-neutral-400">{label}</span>
      </div>
      <div className="text-xl font-bold text-white">{value}</div>
    </Card>
  )
}

function getCarbonColor(carbonIntensity: number): string {
  if (carbonIntensity > 600) return 'bg-red-500'
  if (carbonIntensity > 400) return 'bg-orange-500'
  if (carbonIntensity > 200) return 'bg-yellow-500'
  return 'bg-green-500'
}