import { NextResponse } from "next/server"

let cachedData: any = null
let cacheTime: number = 0
const CACHE_DURATION = 1 * 60 * 60 * 1000 // 1 hour

export async function GET() {
  try {
    const now = Date.now()
    
    if (cachedData && (now - cacheTime) < CACHE_DURATION) {
      return NextResponse.json({ success: true, data: cachedData, cached: true })
    }

    const today = new Date().toISOString().split('T')[0]
    const apiKey = process.env.NASA_FIRMS_API_KEY || "e809d1fbd5fbba632240ca5e9d6a834e"
    
    const url = `https://firms.modaps.eosdis.nasa.gov/api/area/json/${apiKey}/VIIRS_SNPP_NRT/6,68,38,98/1/${today}`
    
    const response = await fetch(url)

    if (!response.ok) throw new Error("NASA FIRMS API failed")

    const data = await response.json()
    
    cachedData = Array.isArray(data) ? data : []
    cacheTime = now

    return NextResponse.json({ success: true, data: cachedData, cached: false })
  } catch (error: any) {
    if (cachedData) {
      return NextResponse.json({ success: true, data: cachedData, cached: true, stale: true })
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
