"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send } from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export function IntelligenceChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hello! I'm your Energy Intelligence Assistant. I can help you analyze India's energy data, carbon intensity trends, and renewable energy insights. Ask me anything about your region's power metrics.",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }
    setMessages([...messages, userMessage])
    setInput("")
    setLoading(true)

    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `I'm analyzing your query: "${input}". Based on the available energy data, I can provide insights on carbon intensity, renewable capacity, and consumption trends across different regions of India.`,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="bg-neutral-900/50 rounded-lg h-full flex flex-col backdrop-blur-sm">
      <div className="border-b border-neutral-800/50 p-4">
        <h3 className="text-cyan-400 text-sm font-mono tracking-wider">ENERGY INTELLIGENCE CHAT</h3>
      </div>

      {/* Messages - flex-1 for scrollable area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-track-neutral-900 scrollbar-thumb-neutral-700">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-xs px-4 py-2 rounded-lg backdrop-blur-sm ${
                message.role === "user"
                  ? "bg-orange-500/15 border border-orange-500/20 text-orange-100"
                  : "bg-cyan-500/10 border border-cyan-500/20 text-cyan-100"
              }`}
            >
              <p className="text-sm font-mono">{message.content}</p>
              <p className="text-xs mt-1 opacity-40">
                {message.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-cyan-500/10 border border-cyan-500/20 px-4 py-2 rounded-lg">
              <p className="text-sm text-cyan-100 font-mono">⟳ Analyzing data...</p>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="border-t border-neutral-800/50 p-4">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about energy insights..."
            className="bg-neutral-800/50 border-neutral-700/50 text-white text-sm font-mono placeholder-neutral-500 focus:border-cyan-500/50 focus:bg-neutral-800/80"
          />
          <Button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-orange-500/80 hover:bg-orange-500 text-white p-2 h-auto rounded-lg transition-all"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </form>
    </div>
  )
}
