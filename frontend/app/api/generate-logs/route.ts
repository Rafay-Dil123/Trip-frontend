import { type NextRequest, NextResponse } from 'next/server'

export async function POST (request: NextRequest) {
  try {
    const body = await request.json()
    const {
      currentLocation = '',
      pickupLocation = '',
      dropoffLocation = '',
      currentCycleHours = 0,
      driverName = 'Driver',
      truckNumber = 'TRK-001'
    } = body

    const djangoResponse = await fetch(
      'http://127.0.0.1:8000/api/trip/calculate/',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          current_location: currentLocation,
          pickup_location: pickupLocation,
          dropoff_location: dropoffLocation,
          current_cycle_hours:
            Number.parseFloat(currentCycleHours as string) || 0,
          driver_name: driverName,
          truck_number: truckNumber
        })
      }
    )

    if (!djangoResponse.ok) {
      console.error('[v0] Django API error:', djangoResponse.statusText)
      return NextResponse.json(
        { error: 'Failed to generate logs from backend' },
        { status: 500 }
      )
    }

    const backendData = await djangoResponse.json()
    console.log('[v0] Backend response received successfully')

    console.log('[v0] Trip Summary:', backendData.eld_files)

    const mergedPdfBase64 = backendData?.eld_files?.merged_pdf_base64 || null

    console.log('[v0] Merged PDF Base64 length:', mergedPdfBase64 ? mergedPdfBase64.length : 0)

    let mergedPdfUrl = null
    if (mergedPdfBase64) {
      mergedPdfUrl = `data:application/pdf;base64,${mergedPdfBase64}`
    }

    const mappedTripSummary = {
      pickup: backendData.trip_summary?.pickup,
      dropoff: backendData.trip_summary?.dropoff,
      distance_km: backendData.trip_summary?.total_distance_km,
      duration_hr: backendData.trip_summary?.estimated_duration_hr,
      actual_stops_count: backendData.trip_summary?.actual_stops_count,
      total_days: backendData.trip_summary?.total_days
    }

    const stopsData = backendData.stops || []
    const actualStops = stopsData[0] || []
    const dutyBlocks = stopsData[1] || []

    return NextResponse.json({
      trip_summary: mappedTripSummary,
      duty_schedule: backendData.duty_schedule || {},
      eld_files: backendData.eld_files?.individual_sheets || [],
      merged_pdf_base64: mergedPdfBase64,
      merged_pdf_url: mergedPdfUrl,
      geometry: backendData.trip_summary?.geometry || [],
      stops: actualStops,
      duty_blocks: dutyBlocks,
      driverName,
      truckNumber
    })
  } catch (error) {
    console.error('[v0] Error calling backend:', error)
    return NextResponse.json(
      { error: 'Failed to connect to backend service' },
      { status: 500 }
    )
  }
}

