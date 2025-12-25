"use client"

import { useState, useRef, useEffect } from "react"
import { Send, Plus, Globe, Cpu, Lightbulb, X } from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  plan?: string
  webSearch?: any[]
  apiCalls?: any[]
}

type Mode = "web" | "agent" | "think" | null

export function ModernIntelligenceChat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [mode, setMode] = useState<Mode>(null)
  const [showModeMenu, setShowModeMenu] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || loading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, userMessage])
    const query = input
    setInput("")
    setLoading(true)

    try {
      if (mode === "think") {
        await handleThinkMode(query)
      } else if (mode === "web") {
        await handleWebMode(query)
      } else if (mode === "agent") {
        await handleAgentMode(query)
      } else {
        await handleDefaultMode(query)
      }
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  const getContextMessages = () => {
    return messages.slice(-6).map(m => ({
      role: m.role,
      content: m.content
    }))
  }

  const handleDefaultMode = async (query: string) => {
    const contextMessages = getContextMessages()
    
    const llmRes = await fetch("/api/gargi", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{
          role: "system",
          content: "You are Gargi, an intelligent AI research analyst in energy markets built by Yogesh Kumar Jha. Provide clear, formatted responses without markdown symbols."
        }, ...contextMessages, {
          role: "user",
          content: query
        }],
        max_tokens: 500
      })
    })

    const llmData = await llmRes.json()
    
    setMessages(prev => [...prev, {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: cleanResponse(llmData.choices[0].message.content),
      timestamp: new Date()
    }])
  }

  const handleThinkMode = async (query: string) => {
    const contextMessages = getContextMessages()
    
    const planRes = await fetch("/api/gargi", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{
          role: "system",
          content: "You are Gargi, built by Yogesh Kumar Jha. Create a brief plan (2-3 steps) to answer the user query about energy markets."
        }, ...contextMessages, {
          role: "user",
          content: `Create a plan to answer: ${query}`
        }],
        max_tokens: 200
      })
    })
    
    const planData = await planRes.json()
    const plan = planData.choices[0].message.content

    // Step 2: Execute based on plan
    const execRes = await fetch("/api/gargi", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{
          role: "system",
          content: "You are Gargi, an intelligent AI research analyst in energy markets built by Yogesh Kumar Jha. Provide clear, formatted responses without markdown symbols."
        }, ...contextMessages, {
          role: "user",
          content: `Plan: ${plan}\n\nNow answer: ${query}`
        }],
        max_tokens: 500
      })
    })

    const execData = await execRes.json()
    const response = execData.choices[0].message.content

    setMessages(prev => [...prev, {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: cleanResponse(response),
      timestamp: new Date(),
      plan
    }])
  }

  const handleWebMode = async (query: string) => {
    const contextMessages = getContextMessages()
    
    const searchRes = await fetch("/api/tavily", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ query })
    })

    const searchData = await searchRes.json()

    // Generate response with search context
    const llmRes = await fetch("/api/gargi", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{
          role: "system",
          content: "You are Gargi, an intelligent AI research analyst in energy markets built by Yogesh Kumar Jha. Use web search results to provide accurate answers. Format responses clearly without markdown."
        }, ...contextMessages, {
          role: "user",
          content: `Web results: ${JSON.stringify(searchData.results?.slice(0, 3))}\n\nAnswer: ${query}`
        }],
        max_tokens: 500
      })
    })

    const llmData = await llmRes.json()
    
    setMessages(prev => [...prev, {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: cleanResponse(llmData.choices[0].message.content),
      timestamp: new Date(),
      webSearch: searchData.results?.slice(0, 3)
    }])
  }

  const handleAgentMode = async (query: string) => {
    const contextMessages = getContextMessages()
    
    const apiRes = await fetch("/api/stress")
    const apiData = await apiRes.json()

    // Generate response
    const llmRes = await fetch("/api/gargi", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{
          role: "system",
          content: "You are Gargi, an intelligent AI research analyst in energy markets built by Yogesh Kumar Jha. Use API data to provide insights. Format clearly without markdown."
        }, ...contextMessages, {
          role: "user",
          content: `API Data: ${JSON.stringify(apiData)}\n\nAnswer: ${query}`
        }],
        max_tokens: 500
      })
    })

    const llmData = await llmRes.json()

    setMessages(prev => [...prev, {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: cleanResponse(llmData.choices[0].message.content),
      timestamp: new Date(),
      apiCalls: [{ endpoint: "/api/stress", data: apiData }]
    }])
  }

  const cleanResponse = (text: string) => {
    return text
      .replace(/#{1,6}\s/g, "")
      .replace(/\*\*/g, "")
      .replace(/\*/g, "")
      .replace(/^-\s/gm, "")
      .trim()
  }

  const getModeIcon = (m: Mode) => {
    switch (m) {
      case "web": return <Globe className="w-4 h-4" />
      case "agent": return <Cpu className="w-4 h-4" />
      case "think": return <Lightbulb className="w-4 h-4" />
    }
  }

  return (
    <div className="h-full flex items-center justify-center p-4">
      <div className="w-full max-w-3xl h-full flex flex-col">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6 scrollbar-thin scrollbar-thumb-neutral-700 scrollbar-track-transparent">
          {messages.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center space-y-6 max-w-md">
                <div className="flex justify-center">
                  <img 
                    src="/gargi.gif" 
                    alt="Gargi" 
                    className="w-32 h-32 rounded-full"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-orange-500">Gargi Intelligence</h3>
                  <p className="text-sm text-neutral-400">Energy Market Research Assistant</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setInput("What is the current carbon intensity in India?")}
                    className="p-3 bg-neutral-800/50 hover:bg-neutral-800 border border-neutral-700/50 rounded-lg text-xs text-neutral-300 transition-all"
                  >
                    Carbon Intensity
                  </button>
                  <button
                    onClick={() => setInput("Show me renewable energy trends")}
                    className="p-3 bg-neutral-800/50 hover:bg-neutral-800 border border-neutral-700/50 rounded-lg text-xs text-neutral-300 transition-all"
                  >
                    Renewable Trends
                  </button>
                  <button
                    onClick={() => setInput("Analyze regional power stress")}
                    className="p-3 bg-neutral-800/50 hover:bg-neutral-800 border border-neutral-700/50 rounded-lg text-xs text-neutral-300 transition-all"
                  >
                    Power Stress
                  </button>
                  <button
                    onClick={() => setInput("Energy market forecast")}
                    className="p-3 bg-neutral-800/50 hover:bg-neutral-800 border border-neutral-700/50 rounded-lg text-xs text-neutral-300 transition-all"
                  >
                    Market Forecast
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] ${msg.role === "user" ? "bg-orange-500/20 border-orange-500/30" : "bg-neutral-800/50 border-neutral-700/50"} border rounded-lg p-3`}>
                    {msg.plan && (
                      <div className="mb-2 p-2 bg-cyan-500/10 border border-cyan-500/20 rounded text-xs">
                        <div className="font-semibold text-cyan-400 mb-1">Plan:</div>
                        <div className="text-neutral-300">{msg.plan}</div>
                      </div>
                    )}
                    {msg.webSearch && (
                      <div className="mb-2 p-2 bg-blue-500/10 border border-blue-500/20 rounded text-xs">
                        <div className="font-semibold text-blue-400 mb-1">Web Search:</div>
                        {msg.webSearch.map((r: any, i: number) => (
                          <div key={i} className="text-neutral-300 truncate">{r.title}</div>
                        ))}
                      </div>
                    )}
                    {msg.apiCalls && (
                      <div className="mb-2 p-2 bg-green-500/10 border border-green-500/20 rounded text-xs">
                        <div className="font-semibold text-green-400 mb-1">API Call:</div>
                        <div className="text-neutral-300">{msg.apiCalls[0].endpoint}</div>
                      </div>
                    )}
                    <div className="text-sm text-neutral-200 whitespace-pre-wrap">{msg.content}</div>
                    <div className="text-xs text-neutral-500 mt-1">{msg.timestamp.toLocaleTimeString()}</div>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-neutral-800/50 border border-neutral-700/50 rounded-lg p-3">
                    <div className="text-sm text-neutral-400">Thinking...</div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Floating Input */}
        <div className="p-4">
          <div className="bg-neutral-900/80 backdrop-blur-xl border border-neutral-700/50 rounded-2xl shadow-2xl">
            {/* Mode Selector */}
            <div className="px-4 pt-3 pb-2 relative">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowModeMenu(!showModeMenu)}
                  className="flex items-center gap-2 text-xs text-neutral-400 hover:text-orange-500 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>{mode ? "Change Mode" : "Add Mode"}</span>
                </button>

                {mode && (
                  <div className="flex items-center gap-2 px-2 py-1 bg-orange-500/20 border border-orange-500/30 rounded text-xs text-orange-400">
                    {getModeIcon(mode)}
                    <span className="capitalize">{mode}</span>
                    <button onClick={() => setMode(null)} className="hover:text-orange-300">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>

              {showModeMenu && (
                <div className="absolute bottom-full left-4 mb-2 bg-neutral-800/95 backdrop-blur-xl border border-neutral-700/50 rounded-lg p-2 shadow-xl z-10">
                  {(["web", "agent", "think"] as ("web" | "agent" | "think")[]).map((m) => (
                    <button
                      key={m}
                      onClick={() => {
                        setMode(m)
                        setShowModeMenu(false)
                      }}
                      className="flex items-center gap-2 w-full px-3 py-2 rounded text-sm transition-colors text-neutral-300 hover:bg-neutral-700/50"
                    >
                      {getModeIcon(m)}
                      <span className="capitalize">{m}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="px-4 pb-3 relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    handleSend()
                  }
                }}
                placeholder="Ask about energy markets..."
                className="w-full bg-transparent border-none text-sm text-white placeholder-neutral-500 resize-none focus:outline-none pr-12 scrollbar-thin scrollbar-thumb-neutral-700 scrollbar-track-transparent"
                rows={2}
              />
              <button
                onClick={handleSend}
                disabled={loading || !input.trim()}
                className="absolute right-6 bottom-5 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white p-2 rounded-lg transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
