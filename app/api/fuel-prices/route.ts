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

    const [dieselRes, petrolRes] = await Promise.all([
      fetch("https://fuel.indianapi.in/live_fuel_price?fuel_type=diesel&location_type=state", {
        headers: { "X-Api-Key": "sk-live-uFEKthvuTZ7OLE4wbOjwI3DKxX8mUthcCbg5eTYF" }
      }),
      fetch("https://fuel.indianapi.in/live_fuel_price?fuel_type=petrol&location_type=state", {
        headers: { "X-Api-Key": "sk-live-uFEKthvuTZ7OLE4wbOjwI3DKxX8mUthcCbg5eTYF" }
      })
    ])

    if (!dieselRes.ok || !petrolRes.ok) throw new Error("API failed")

    const dieselData = await dieselRes.json()
    const petrolData = await petrolRes.json()

    const merged = dieselData.map((d: any) => {
      const p = petrolData.find((x: any) => x.city === d.city)
      return {
        state: d.city,
        diesel: d.price,
        petrol: p?.price || "N/A"
      }
    })

    cachedData = merged
    cacheTime = now

    return NextResponse.json({ success: true, data: merged, cached: false })
  } catch (error) {
    if (cachedData) {
      return NextResponse.json({ success: true, data: cachedData, cached: true, stale: true })
    }
    return NextResponse.json({ success: false, error: "Failed to fetch fuel prices" }, { status: 500 })
  }
}
