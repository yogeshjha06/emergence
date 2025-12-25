import { NextResponse } from "next/server"

let cachedData: any = null
let cacheTime: number = 0
const CACHE_DURATION = 24 * 60 * 60 * 1000

const PROXIES = [
  (url: string) => `https://corsproxy.io/?${encodeURIComponent(url)}`,
  (url: string) => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(url)}`
]

export async function GET() {
  try {
    const now = Date.now()
    
    if (cachedData && (now - cacheTime) < CACHE_DURATION) {
      return NextResponse.json({ success: true, data: cachedData, cached: true })
    }

    const ceaUrl = "https://cea.nic.in/api/installed_capacity_progressive.php"
    let data = null

    for (const proxy of PROXIES) {
      try {
        const response = await fetch(proxy(ceaUrl), {
          headers: { 'Accept': 'application/json' },
          cache: 'no-store'
        })
        if (response.ok) {
          data = await response.json()
          if (Array.isArray(data) && data.length > 0) break
        }
      } catch (err) {
        continue
      }
    }

    if (!data) {
      if (cachedData) return NextResponse.json({ success: true, data: cachedData, cached: true, stale: true })
      throw new Error("All proxies failed")
    }

    cachedData = data
    cacheTime = now
    return NextResponse.json({ success: true, data, cached: false })
  } catch (error: any) {
    if (cachedData) return NextResponse.json({ success: true, data: cachedData, cached: true, stale: true })
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
