import { NextResponse } from 'next/server'
import { aiAgent } from '@/lib/integrations/ai-agent-helper'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const format = searchParams.get('format') || 'json'
  
  try {
    if (format === 'text') {
      const data = await aiAgent.getStructuredData()
      return new Response(data, {
        headers: { 'Content-Type': 'text/plain' }
      })
    }
    
    if (format === 'prompt') {
      return NextResponse.json({
        success: true,
        systemPrompt: aiAgent.getSystemPrompt(),
        data: await aiAgent.getJSONForAgent()
      })
    }
    
    const data = await aiAgent.getJSONForAgent()
    return NextResponse.json({ success: true, data })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
