"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { TrendingUp, Table as TableIcon, ChevronLeft, ChevronRight } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { InteractiveMap } from "@/components/interactive-map"

export function CapacityAnalyticsView({ refreshTrigger = 0 }: { refreshTrigger?: number }) {
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<"table" | "trends">("trends")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 15
  const [allIndiaData, setAllIndiaData] = useState<any[]>([])
  const [regionalData, setRegionalData] = useState<any[]>([])
  const [resData, setResData] = useState<any[]>([])
  const [progressiveData, setProgressiveData] = useState<any[]>([])
  const [stateData, setStateData] = useState<any[]>([])

  useEffect(() => {
    setLoading(true)
    Promise.all([
      fetch("/api/cea-allindia").then(r => r.json()),
      fetch("/api/cea-regional").then(r => r.json()),
      fetch("/api/cea-res").then(r => r.json()),
      fetch("/api/cea-progressive").then(r => r.json()),
      fetch("/api/cea-statewise").then(r => r.json())
    ]).then(([allIndia, regional, res, progressive, statewise]) => {
      if (allIndia.success) setAllIndiaData(allIndia.data)
      if (regional.success) setRegionalData(regional.data)
      if (res.success) {
        console.log('RES data:', res.data)
        setResData(res.data)
      }
      if (progressive.success) setProgressiveData(progressive.data)
      if (statewise.success) setStateData(statewise.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [refreshTrigger])

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div>
          <div className="h-8 w-64 bg-neutral-700 rounded animate-pulse mb-2" />
          <div className="h-4 w-96 bg-neutral-700 rounded animate-pulse" />
        </div>
        <div className="flex gap-2 bg-neutral-800 border border-neutral-700 rounded p-1 w-fit">
          <div className="h-10 w-24 bg-neutral-700 rounded animate-pulse" />
          <div className="h-10 w-24 bg-neutral-700 rounded animate-pulse" />
        </div>
        <Card className="bg-neutral-800 border-neutral-700 p-4">
          <div className="h-96 bg-neutral-700 rounded animate-pulse" />
        </Card>
      </div>
    )
  }

  const latestData = allIndiaData[allIndiaData.length - 1] || {}
  const paginatedData = allIndiaData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
  const totalPages = Math.ceil(allIndiaData.length / itemsPerPage)

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-orange-500 mb-2">CAPACITY ANALYTICS</h2>
        <p className="text-neutral-400 text-sm">Historical trends and comprehensive data visualization</p>
      </div>

      <div className="flex gap-2 bg-neutral-800 border border-neutral-700 rounded p-1">
        <button
          onClick={() => setViewMode("trends")}
          className={`flex items-center gap-2 px-4 py-2 rounded transition-colors ${
            viewMode === "trends" ? "bg-orange-500 text-white" : "text-neutral-400 hover:text-white"
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          Trends
        </button>
        <button
          onClick={() => setViewMode("table")}
          className={`flex items-center gap-2 px-4 py-2 rounded transition-colors ${
            viewMode === "table" ? "bg-orange-500 text-white" : "text-neutral-400 hover:text-white"
          }`}
        >
          <TableIcon className="w-4 h-4" />
          Table
        </button>
      </div>

      {viewMode === "table" && (
        <div className="space-y-6">
          <Card className="bg-neutral-800 border-neutral-700 p-4">
            <h3 className="text-lg font-bold text-orange-400 mb-4">All India Installed Capacity</h3>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-neutral-700">
                    <TableHead className="text-neutral-400">Month</TableHead>
                    <TableHead className="text-neutral-400 text-right">Coal (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">Gas (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">Diesel (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">Thermal Total (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">Hydro (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">Nuclear (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">RES (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">Grand Total (MW)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedData.map((row, idx) => (
                    <TableRow key={idx} className="border-neutral-700">
                      <TableCell className="text-white font-medium">{row.month}</TableCell>
                      <TableCell className="text-orange-400 text-right">{parseFloat(row.coal || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-cyan-400 text-right">{parseFloat(row.gas || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-red-400 text-right">{parseFloat(row.diesel || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-yellow-400 text-right">{parseFloat(row.thermal_total || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-blue-400 text-right">{parseFloat(row.hydro || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-purple-400 text-right">{parseFloat(row.nuclear || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-green-400 text-right">{parseFloat(row.res || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-white text-right font-bold">{parseFloat(row.grand_total || 0).toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            
            <div className="flex items-center justify-between mt-4">
              <div className="text-sm text-neutral-400">
                Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, allIndiaData.length)} of {allIndiaData.length} entries
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <div className="flex items-center gap-2">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let page
                    if (totalPages <= 5) {
                      page = i + 1
                    } else if (currentPage <= 3) {
                      page = i + 1
                    } else if (currentPage >= totalPages - 2) {
                      page = totalPages - 4 + i
                    } else {
                      page = currentPage - 2 + i
                    }
                    return (
                      <Button
                        key={page}
                        variant={page === currentPage ? "default" : "outline"}
                        size="sm"
                        onClick={() => setCurrentPage(page)}
                        className={page === currentPage ? "bg-orange-500" : ""}
                      >
                        {page}
                      </Button>
                    )
                  })}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>

          <Card className="bg-neutral-800 border-neutral-700 p-4">
            <h3 className="text-lg font-bold text-orange-400 mb-4">Renewable Energy Sources (RES) Breakdown</h3>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-neutral-700">
                    <TableHead className="text-neutral-400">Month</TableHead>
                    <TableHead className="text-neutral-400 text-right">Solar (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">Wind (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">Small Hydro (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">Biomass (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">Waste to Energy (MW)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {resData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage).map((row, idx) => (
                    <TableRow key={idx} className="border-neutral-700">
                      <TableCell className="text-white font-medium">{row.Month}</TableCell>
                      <TableCell className="text-yellow-400 text-right">{parseFloat(row.solar_power || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-cyan-400 text-right">{parseFloat(row.wind_power || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-blue-400 text-right">{parseFloat(row.small_hydro_power || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-green-400 text-right">{parseFloat(row.bmpower_congen || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-purple-400 text-right">{parseFloat(row.wastetoenergy || 0).toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>

          <Card className="bg-neutral-800 border-neutral-700 p-4">
            <h3 className="text-lg font-bold text-orange-400 mb-4">Regional Capacity Distribution</h3>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-neutral-700">
                    <TableHead className="text-neutral-400">Region</TableHead>
                    <TableHead className="text-neutral-400 text-right">Coal (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">Gas (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">Diesel (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">Thermal Total (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">Nuclear (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">Hydro (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">RES (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">Total (MW)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {regionalData.slice(-5).map((row, idx) => (
                    <TableRow key={idx} className="border-neutral-700">
                      <TableCell className="text-white font-medium">{row.Region}</TableCell>
                      <TableCell className="text-orange-400 text-right">{parseFloat(row.Coal || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-cyan-400 text-right">{parseFloat(row.Gas || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-red-400 text-right">{parseFloat(row.Diesel || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-yellow-400 text-right">{parseFloat(row.Thermal_total || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-purple-400 text-right">{parseFloat(row.Nuclear || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-blue-400 text-right">{parseFloat(row.Hydro || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-green-400 text-right">{parseFloat(row.RES || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-white text-right font-bold">{parseFloat(row.Total || 0).toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>

          <Card className="bg-neutral-800 border-neutral-700 p-4">
            <h3 className="text-lg font-bold text-orange-400 mb-4">State-wise Installed Capacity</h3>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-neutral-700">
                    <TableHead className="text-neutral-400">State</TableHead>
                    <TableHead className="text-neutral-400">Region</TableHead>
                    <TableHead className="text-neutral-400 text-right">Coal (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">Gas (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">Hydro (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">Nuclear (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">RES (MW)</TableHead>
                    <TableHead className="text-neutral-400 text-right">Total (MW)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {stateData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage).map((row, idx) => (
                    <TableRow key={idx} className="border-neutral-700">
                      <TableCell className="text-white font-medium">{row.state}</TableCell>
                      <TableCell className="text-neutral-400">{row.region}</TableCell>
                      <TableCell className="text-orange-400 text-right">{parseFloat(row.coal || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-cyan-400 text-right">{parseFloat(row.gas || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-blue-400 text-right">{parseFloat(row.hydro || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-purple-400 text-right">{parseFloat(row.nuclear || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-green-400 text-right">{parseFloat(row.res || 0).toFixed(2)}</TableCell>
                      <TableCell className="text-white text-right font-bold">{parseFloat(row.grand_total || 0).toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>
      )}

      {viewMode === "trends" && (
        <div className="space-y-6">
          <Card className="bg-neutral-800 border-neutral-700 p-6">
            <h3 className="text-lg font-bold text-orange-400 mb-6">State-wise Capacity Distribution</h3>
            <div className="h-[500px]">
              <InteractiveMap stateData={stateData.slice(-36)} showCapacityLegend={true} />
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-neutral-800 border-neutral-700 p-6">
              <h3 className="text-lg font-bold text-orange-400 mb-6">All India Capacity Trends</h3>
              <div className="h-80">
                {allIndiaData.length > 0 && (
                  <div className="relative h-full">
                    <svg viewBox="0 0 800 300" className="w-full h-full">
                      {/* Grid lines and Y-axis labels */}
                      {[0, 1, 2, 3, 4].map((i) => {
                        const maxValue = Math.max(...allIndiaData.map(x => parseFloat(x.grand_total || 0)))
                        const value = maxValue - (i * maxValue / 4)
                        return (
                          <g key={i}>
                            <line x1="50" y1={50 + i * 50} x2="750" y2={50 + i * 50} stroke="#374151" strokeWidth="1" />
                            <text x="35" y={55 + i * 50} fill="#9ca3af" fontSize="10" textAnchor="end">
                              {(value / 1000).toFixed(0)}k
                            </text>
                          </g>
                        )
                      })}
                      {/* Thermal line */}
                      <polyline
                        points={allIndiaData.slice(-20).map((d, i) => `${50 + (i * 700 / 19)},${250 - (parseFloat(d.thermal_total || 0) / Math.max(...allIndiaData.map(x => parseFloat(x.grand_total || 0))) * 200)}`).join(' ')}
                        fill="none" stroke="#f97316" strokeWidth="2"
                      />
                      {/* Hydro line */}
                      <polyline
                        points={allIndiaData.slice(-20).map((d, i) => `${50 + (i * 700 / 19)},${250 - (parseFloat(d.hydro || 0) / Math.max(...allIndiaData.map(x => parseFloat(x.grand_total || 0))) * 200)}`).join(' ')}
                        fill="none" stroke="#3b82f6" strokeWidth="2"
                      />
                      {/* RES line */}
                      <polyline
                        points={allIndiaData.slice(-20).map((d, i) => `${50 + (i * 700 / 19)},${250 - (parseFloat(d.res || 0) / Math.max(...allIndiaData.map(x => parseFloat(x.grand_total || 0))) * 200)}`).join(' ')}
                        fill="none" stroke="#22c55e" strokeWidth="2"
                      />
                      {/* Nuclear line */}
                      <polyline
                        points={allIndiaData.slice(-20).map((d, i) => `${50 + (i * 700 / 19)},${250 - (parseFloat(d.nuclear || 0) / Math.max(...allIndiaData.map(x => parseFloat(x.grand_total || 0))) * 200)}`).join(' ')}
                        fill="none" stroke="#a855f7" strokeWidth="2"
                      />
                      {/* Y-axis label */}
                      <text x="10" y="150" fill="#9ca3af" fontSize="11" textAnchor="middle" transform="rotate(-90 10 150)">
                        Capacity (MW)
                      </text>
                    </svg>
                    <div className="flex gap-4 justify-center mt-4">
                      <div className="flex items-center gap-2"><div className="w-4 h-1 bg-orange-500"></div><span className="text-xs text-neutral-400">Thermal</span></div>
                      <div className="flex items-center gap-2"><div className="w-4 h-1 bg-blue-500"></div><span className="text-xs text-neutral-400">Hydro</span></div>
                      <div className="flex items-center gap-2"><div className="w-4 h-1 bg-green-500"></div><span className="text-xs text-neutral-400">RES</span></div>
                      <div className="flex items-center gap-2"><div className="w-4 h-1 bg-purple-500"></div><span className="text-xs text-neutral-400">Nuclear</span></div>
                    </div>
                  </div>
                )}
              </div>
            </Card>

            <Card className="bg-neutral-800 border-neutral-700 p-6">
              <h3 className="text-lg font-bold text-orange-400 mb-6">Regional Capacity Distribution</h3>
              <div className="space-y-4">
                {regionalData.length > 0 && regionalData.slice(-5).map((region, idx) => {
                  const total = parseFloat(region.Total || 0)
                  const thermal = (parseFloat(region.Thermal_total || 0) / total) * 100
                  const hydro = (parseFloat(region.Hydro || 0) / total) * 100
                  const res = (parseFloat(region.RES || 0) / total) * 100
                  const nuclear = (parseFloat(region.Nuclear || 0) / total) * 100
                  return (
                    <div key={idx}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-white font-medium">{region.Region}</span>
                        <span className="text-neutral-400">{total.toFixed(0)} MW</span>
                      </div>
                      <div className="h-6 bg-neutral-700 rounded-full overflow-hidden flex">
                        <div className="bg-orange-500" style={{ width: `${thermal}%` }} title={`Thermal: ${thermal.toFixed(1)}%`}></div>
                        <div className="bg-blue-500" style={{ width: `${hydro}%` }} title={`Hydro: ${hydro.toFixed(1)}%`}></div>
                        <div className="bg-green-500" style={{ width: `${res}%` }} title={`RES: ${res.toFixed(1)}%`}></div>
                        <div className="bg-purple-500" style={{ width: `${nuclear}%` }} title={`Nuclear: ${nuclear.toFixed(1)}%`}></div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-neutral-800 border-neutral-700 p-6">
            <h3 className="text-lg font-bold text-orange-400 mb-6">Renewable Energy Mix</h3>
            {resData.length > 0 ? (
              <div className="space-y-4">
                {(() => {
                  const row = resData[resData.length - 1]
                  const total = parseFloat(row.solar_power || 0) + parseFloat(row.wind_power || 0) + 
                    parseFloat(row.small_hydro_power || 0) + parseFloat(row.bmpower_congen || 0) + 
                    parseFloat(row.wastetoenergy || 0)
                  
                  return [
                    { label: "Solar", value: parseFloat(row.solar_power || 0), color: "bg-yellow-500" },
                    { label: "Wind", value: parseFloat(row.wind_power || 0), color: "bg-cyan-500" },
                    { label: "Small Hydro", value: parseFloat(row.small_hydro_power || 0), color: "bg-blue-500" },
                    { label: "Biomass", value: parseFloat(row.bmpower_congen || 0), color: "bg-green-500" },
                    { label: "Waste to Energy", value: parseFloat(row.wastetoenergy || 0), color: "bg-purple-500" }
                  ].map((item) => {
                    const percentage = total > 0 ? (item.value / total) * 100 : 0
                    return (
                      <div key={item.label}>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-neutral-400">{item.label}</span>
                          <span className="text-white font-semibold">{item.value.toFixed(0)} MW ({percentage.toFixed(1)}%)</span>
                        </div>
                        <div className="h-6 bg-neutral-700 rounded-full overflow-hidden">
                          <div className={`h-full ${item.color}`} style={{ width: `${percentage}%` }} />
                        </div>
                      </div>
                    )
                  })
                })()}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 bg-neutral-900 rounded">
                  <div className="text-xs text-neutral-500 mb-1">Total Renewable Capacity</div>
                  <div className="text-2xl font-bold text-green-400">
                    {parseFloat(latestData.res || 0).toFixed(0)} MW
                  </div>
                  <div className="text-xs text-neutral-500 mt-1">Latest Month</div>
                </div>
                <div className="text-neutral-500 text-sm">Detailed breakdown unavailable</div>
              </div>
            )}
          </Card>

          <Card className="bg-neutral-800 border-neutral-700 p-6">
            <h3 className="text-lg font-bold text-orange-400 mb-6">Growth Statistics</h3>
            <div className="space-y-4">
              {progressiveData.length > 1 && (
                <>
                  <div className="p-4 bg-neutral-900 rounded">
                    <div className="text-xs text-neutral-500 mb-1">Total Capacity Growth</div>
                    <div className="text-2xl font-bold text-green-400">
                      {((parseFloat(progressiveData[progressiveData.length - 1]?.grand_total || 0) / 
                         parseFloat(progressiveData[0]?.grand_total || 1) - 1) * 100).toFixed(1)}%
                    </div>
                    <div className="text-xs text-neutral-500 mt-1">Since 1947</div>
                  </div>
                  <div className="p-4 bg-neutral-900 rounded">
                    <div className="text-xs text-neutral-500 mb-1">Current Total Capacity</div>
                    <div className="text-2xl font-bold text-orange-400">
                      {parseFloat(latestData.grand_total || 0).toFixed(0)} MW
                    </div>
                    <div className="text-xs text-neutral-500 mt-1">Latest Month</div>
                  </div>
                  <div className="p-4 bg-neutral-900 rounded">
                    <div className="text-xs text-neutral-500 mb-1">Renewable Share</div>
                    <div className="text-2xl font-bold text-cyan-400">
                      {((parseFloat(latestData.res || 0) / parseFloat(latestData.grand_total || 1)) * 100).toFixed(1)}%
                    </div>
                    <div className="text-xs text-neutral-500 mt-1">Of Total Capacity</div>
                  </div>
                </>
              )}
            </div>
          </Card>
        </div>
        </div>
      )}
    </div>
  )
}
