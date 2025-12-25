import { NextResponse } from "next/server"

let cachedData: any = null
let cacheTime: number = 0
const CACHE_DURATION = 24 * 60 * 60 * 1000

export async function GET() {
  try {
    const now = Date.now()
    
    if (cachedData && (now - cacheTime) < CACHE_DURATION) {
      return NextResponse.json({ success: true, data: cachedData, cached: true })
    }

    const query = '[out:json][timeout:20];node["power"="plant"](6,68,38,98);out body;'
    
    const response = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `data=${encodeURIComponent(query)}`
    })

    if (!response.ok) throw new Error("Overpass API failed")

    const data = await response.json()
    
    const plants = data.elements.map((el: any) => ({
      id: el.id,
      name: el.tags?.name || "Unnamed Plant",
      lat: el.lat,
      lon: el.lon,
      output: el.tags?.["plant:output:electricity"] || "N/A",
      source: el.tags?.["plant:source"] || el.tags?.["generator:source"] || "Unknown",
      operator: el.tags?.operator || "N/A"
    }))

    cachedData = plants
    cacheTime = now

    return NextResponse.json({ success: true, data: plants, cached: false })
  } catch (error: any) {
    if (cachedData) {
      return NextResponse.json({ success: true, data: cachedData, cached: true, stale: true })
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
