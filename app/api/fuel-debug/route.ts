import { NextResponse } from "next/server"

export async function GET() {
  try {
    const response = await fetch(
      "https://fuel.indianapi.in/live_fuel_price?fuel_type=diesel&location_type=state",
      {
        headers: {
          "X-Api-Key": "sk-live-uFEKthvuTZ7OLE4wbOjwI3DKxX8mUthcCbg5eTYF"
        }
      }
    )

    const data = await response.json()
    
    return NextResponse.json({
      success: true,
      sample: data.slice(0, 3),
      fields: data[0] ? Object.keys(data[0]) : []
    })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
