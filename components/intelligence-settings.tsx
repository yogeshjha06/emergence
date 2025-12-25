"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Copy } from "lucide-react"

export function IntelligenceSettings() {
  const [apiKeys, setApiKeys] = useState<Record<string, string>>({
    electricityMap: "",
    groq: "",
  })

  const [copied, setCopied] = useState(false)

  const groqCurlExample = `curl -X POST https://api.groq.com/openai/v1/chat/completions \\
  -H "Authorization: Bearer <your-groq-api-token>" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "mixtral-8x7b-32768",
    "messages": [
      {
        "role": "user",
        "content": "Analyze the India energy data and provide insights"
      }
    ]
  }'`

  const handleCopyCurl = () => {
    navigator.clipboard.writeText(groqCurlExample)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-4">
      <Card className="bg-neutral-800 border-neutral-700">
        <CardHeader>
          <CardTitle className="text-cyan-400">API Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(apiKeys).map(([key, value]) => (
            <div key={key}>
              <label className="text-sm text-neutral-400 capitalize">
                {key.replace(/([A-Z])/g, " $1").trim()} API Key
              </label>
              <Input
                type="password"
                placeholder={`Enter ${key} API key`}
                value={value}
                onChange={(e) => setApiKeys({ ...apiKeys, [key]: e.target.value })}
                className="bg-neutral-700 border-neutral-600 text-white mt-2"
              />
              <p className="text-xs text-neutral-500 mt-1">
                Keys are stored locally in your browser and never sent to our servers.
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="bg-neutral-800 border-neutral-700">
        <CardHeader>
          <CardTitle className="text-cyan-400">Agent Integration</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="groq" className="w-full">
            <TabsList className="bg-neutral-700">
              <TabsTrigger value="groq">Groq Agent</TabsTrigger>
              <TabsTrigger value="context">Context</TabsTrigger>
            </TabsList>

            <TabsContent value="groq" className="space-y-3 mt-4">
              <div className="space-y-2">
                <label className="text-sm text-neutral-400">Groq API Endpoint</label>
                <div className="bg-neutral-900 p-3 rounded border border-neutral-700 text-xs font-mono text-cyan-400 overflow-auto max-h-64">
                  <pre>{groqCurlExample}</pre>
                </div>
                <Button onClick={handleCopyCurl} variant="outline" className="w-full mt-2 bg-transparent">
                  <Copy className="w-4 h-4 mr-2" />
                  {copied ? "Copied!" : "Copy CURL Command"}
                </Button>
              </div>

              <div className="p-3 bg-neutral-700 rounded border border-neutral-600 text-xs text-neutral-300">
                <p className="font-bold text-orange-400 mb-2">Agent Context</p>
                <p>
                  The agent can access all APIs configured in the Energy Service. It will aggregate data from multiple
                  sources to provide comprehensive energy analysis and forecasting.
                </p>
              </div>
            </TabsContent>

            <TabsContent value="context" className="space-y-3 mt-4">
              <div className="bg-neutral-900 p-3 rounded border border-neutral-700 text-xs text-neutral-300">
                <p className="text-orange-400 font-bold mb-2">Available Data Sources</p>
                <ul className="space-y-1 ml-4">
                  <li>• Carbon Intensity API (Real-time gCO2/kWh by region)</li>
                  <li>• Energy Consumption Data (State-wise historical data)</li>
                  <li>• Weather Impact Data (Wind, Solar, Temperature)</li>
                  <li>• Renewable Capacity Data (Solar, Wind, Hydro)</li>
                </ul>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
