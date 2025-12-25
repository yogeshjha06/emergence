"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Play, Download, ChevronDown, ChevronUp, Copy } from "lucide-react"

const APIS = [
  {
    id: "stress",
    name: "Stress Score API",
    description: "Get regional power stress scores and alerts",
    endpoint: "/api/stress",
    method: "GET",
    params: []
  },
  {
    id: "unified",
    name: "Unified Energy Data",
    description: "Get aggregated energy data from multiple sources",
    endpoint: "/api/energy/unified",
    method: "GET",
    params: []
  },
  {
    id: "carbon",
    name: "Carbon Intensity",
    description: "Get carbon intensity by region",
    endpoint: "/api/energy/carbon",
    method: "GET",
    params: []
  },
  {
    id: "tavily",
    name: "Web Search API",
    description: "Web search for real-time information",
    endpoint: "https://api.tavily.com/search",
    method: "POST",
    params: ["query"],
    requiresAuth: true
  }
]

export function ApiPlaygroundList() {
  const [expandedApi, setExpandedApi] = useState<string | null>(null)
  const [params, setParams] = useState<Record<string, Record<string, string>>>({})
  const [responses, setResponses] = useState<Record<string, any>>({})
  const [loading, setLoading] = useState<Record<string, boolean>>({})

  const handleRunApi = async (api: typeof APIS[0]) => {
    setLoading({ ...loading, [api.id]: true })
    
    try {
      let result
      
      if (api.id === "tavily") {
        const res = await fetch(api.endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.NEXT_PUBLIC_TAVILY_API_KEY}`
          },
          body: JSON.stringify({ query: params[api.id]?.query || "energy news" })
        })
        result = await res.json()
      } else {
        const res = await fetch(api.endpoint)
        result = await res.json()
      }
      
      setResponses({ ...responses, [api.id]: result })
    } catch (error) {
      setResponses({ ...responses, [api.id]: { error: error instanceof Error ? error.message : "Failed" } })
    }
    
    setLoading({ ...loading, [api.id]: false })
  }

  const handleDownload = (apiId: string) => {
    const dataStr = JSON.stringify(responses[apiId], null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${apiId}-response.json`
    link.click()
  }

  const copyCurl = (api: typeof APIS[0]) => {
    let curl = `curl -X ${api.method} "${api.endpoint}"`
    
    if (api.requiresAuth) {
      if (api.id === "tavily") {
        curl += ` \\
  -H "Authorization: Bearer YOUR_TAVILY_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"query":"energy news"}'`
      }
    }
    
    navigator.clipboard.writeText(curl)
  }

  return (
    <div className="space-y-3">
      {APIS.map((api) => (
        <Card key={api.id} className="bg-neutral-800 border-neutral-700 overflow-hidden">
          {/* API Header - Clickable */}
          <div
            className="p-4 cursor-pointer hover:bg-neutral-700/50 transition-colors flex items-center justify-between"
            onClick={() => setExpandedApi(expandedApi === api.id ? null : api.id)}
          >
            <div className="flex-1">
              <h3 className="text-cyan-400 font-semibold text-sm">{api.name}</h3>
              <p className="text-neutral-400 text-xs mt-1">{api.description}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation()
                  handleRunApi(api)
                }}
                disabled={loading[api.id]}
                className="hover:bg-orange-500/20 p-2 h-auto"
              >
                <Play className="w-4 h-4 text-orange-400" />
              </Button>
              {expandedApi === api.id ? (
                <ChevronUp className="w-4 h-4 text-neutral-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-neutral-400" />
              )}
            </div>
          </div>

          {/* Expanded Content */}
          {expandedApi === api.id && (
            <div className="border-t border-neutral-700 p-4 space-y-4 bg-neutral-900/50">
              {/* Parameters Input */}
              {api.params.length > 0 && (
                <div className="space-y-3">
                  <label className="text-xs text-neutral-400 font-semibold">PARAMETERS</label>
                  {api.params.map((param) => (
                    <div key={param}>
                      <Input
                        placeholder={`Enter ${param}`}
                        value={params[api.id]?.[param] || ""}
                        onChange={(e) =>
                          setParams({
                            ...params,
                            [api.id]: { ...params[api.id], [param]: e.target.value },
                          })
                        }
                        className="bg-neutral-700 border-neutral-600 text-white text-xs h-8"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* cURL Command */}
              <div className="space-y-2">
                <label className="text-xs text-neutral-400 font-semibold">ENDPOINT</label>
                <div className="flex items-center gap-2">
                  <code className="flex-1 bg-neutral-950 p-2 rounded border border-neutral-700 text-xs text-cyan-400">
                    {api.method} {api.endpoint}
                  </code>
                  <Button
                    onClick={() => copyCurl(api)}
                    size="sm"
                    variant="ghost"
                    className="hover:bg-neutral-700 p-2 h-auto"
                  >
                    <Copy className="w-3 h-3 text-neutral-400" />
                  </Button>
                </div>
              </div>

              {/* Response Display */}
              {responses[api.id] && (
                <div className="space-y-2">
                  <label className="text-xs text-neutral-400 font-semibold">RESPONSE</label>
                  <div className="bg-neutral-950 p-3 rounded border border-neutral-700 text-xs font-mono text-cyan-400 overflow-auto max-h-48">
                    <pre>{JSON.stringify(responses[api.id], null, 2)}</pre>
                  </div>
                  <Button
                    onClick={() => handleDownload(api.id)}
                    size="sm"
                    className="w-full bg-green-600 hover:bg-green-700 text-white text-xs h-8"
                  >
                    <Download className="w-3 h-3 mr-1" />
                    Download JSON
                  </Button>
                </div>
              )}
            </div>
          )}
        </Card>
      ))}
    </div>
  )
}
