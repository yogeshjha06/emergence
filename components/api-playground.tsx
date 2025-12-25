"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { EnergyService } from "@/lib/api/energy-service"
import { Copy, Download, Play } from "lucide-react"

interface ApiPlaygroundProps {
  apiId: string
}

export function ApiPlayground({ apiId }: ApiPlaygroundProps) {
  const [params, setParams] = useState<Record<string, string>>({})
  const [response, setResponse] = useState<unknown>(null)
  const [loading, setLoading] = useState(false)
  const [curl, setCurl] = useState("")

  const api = EnergyService.getApiConfig().find((a) => a.id === apiId)

  if (!api) return null

  const handleRunApi = async () => {
    setLoading(true)
    const result = await EnergyService.fetchFromApi(apiId, params)
    setResponse(result)
    const curlText = await EnergyService.generateCurl(apiId, params)
    setCurl(curlText)
    setLoading(false)
  }

  const handleDownload = () => {
    const dataStr = JSON.stringify(response, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${apiId}-response.json`
    link.click()
  }

  const handleCopyCurl = () => {
    navigator.clipboard.writeText(curl)
  }

  return (
    <Card className="bg-neutral-800 border-neutral-700">
      <CardHeader>
        <CardTitle className="text-cyan-400">{api.name}</CardTitle>
        <CardDescription>{api.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Tabs defaultValue="params" className="w-full">
          <TabsList className="bg-neutral-700">
            <TabsTrigger value="params">Parameters</TabsTrigger>
            <TabsTrigger value="curl">CURL</TabsTrigger>
            <TabsTrigger value="response">Response</TabsTrigger>
          </TabsList>

          <TabsContent value="params" className="space-y-3 mt-4">
            {api.params.map((param) => (
              <div key={param}>
                <label className="text-xs text-neutral-400">{param}</label>
                <Input
                  placeholder={`Enter ${param}`}
                  value={params[param] || ""}
                  onChange={(e) => setParams({ ...params, [param]: e.target.value })}
                  className="bg-neutral-700 border-neutral-600 text-white"
                />
              </div>
            ))}
            <Button
              onClick={handleRunApi}
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white"
            >
              <Play className="w-4 h-4 mr-2" />
              {loading ? "Running..." : "Run API"}
            </Button>
          </TabsContent>

          <TabsContent value="curl" className="space-y-3 mt-4">
            <div className="bg-neutral-900 p-3 rounded border border-neutral-700 text-xs font-mono text-cyan-400 overflow-auto max-h-48">
              <pre>{curl || "Run API to generate CURL command"}</pre>
            </div>
            <Button onClick={handleCopyCurl} disabled={!curl} variant="outline" className="w-full bg-transparent">
              <Copy className="w-4 h-4 mr-2" />
              Copy CURL
            </Button>
          </TabsContent>

          <TabsContent value="response" className="space-y-3 mt-4">
            <div className="bg-neutral-900 p-3 rounded border border-neutral-700 text-xs font-mono text-cyan-400 overflow-auto max-h-48">
              <pre>{response ? JSON.stringify(response, null, 2) : "No response yet"}</pre>
            </div>
            {response && (
              <Button onClick={handleDownload} className="w-full bg-green-600 hover:bg-green-700">
                <Download className="w-4 h-4 mr-2" />
                Download JSON
              </Button>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
