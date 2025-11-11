
"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Download, Loader, Clock, Navigation, Eye, FileText } from "lucide-react"
import Link from "next/link"
import InteractiveMap from "@/components/interactive-map"
import StopsPanel from "@/components/stops-panel"

interface TripSummary {
  pickup: string
  dropoff: string
  distance_km: number
  duration_hr: number
  actual_stops_count?: number
  total_days?: number
}

interface DutySchedule {
  [key: string]: any
}

interface BackendResponse {
  trip_summary: TripSummary
  duty_schedule: DutySchedule
  eld_files: string[]
  merged_pdf_base64?: string
  merged_pdf_url?: string
  geometry: number[][]
  stops?: any[]
  driverName?: string
  truckNumber?: string
}


export default function ResultsPage() {
  const [results, setResults] = useState<BackendResponse | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showPdfViewer, setShowPdfViewer] = useState(false)

  useEffect(() => {
    const stored = sessionStorage.getItem("logResults")
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        console.log("[v0] Results loaded:", parsed)
        setResults(parsed)
      } catch (e) {
        console.error("[v0] Error parsing results:", e)
      }
    }
    setIsLoading(false)
  }, [])

  const handleDownloadELD = (eldFile: string) => {
    const fileUrl = `http://127.0.0.1:8000${eldFile}`
    const link = document.createElement("a")
    link.href = fileUrl
    link.download = eldFile.split("/").pop() || "eld-sheet.png"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleDownloadMergedPDF = () => {
    if (results?.merged_pdf_base64) {
      const link = document.createElement("a")
      link.href = `data:application/pdf;base64,${results.merged_pdf_base64}`
      link.download = "all-eld-sheets.pdf"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } else if (results?.merged_pdf_url) {
      window.open(results.merged_pdf_url, "_blank")
    }
  }

  const handleDownloadRoute = () => {
    if (results?.geometry) {
      const geojson = {
        type: "Feature",
        properties: {
          pickup: results.trip_summary.pickup,
          dropoff: results.trip_summary.dropoff,
          distance_km: results.trip_summary.distance_km,
        },
        geometry: {
          type: "LineString",
          coordinates: results.geometry,
        },
      }
      const blob = new Blob([JSON.stringify(geojson, null, 2)], { type: "application/json" })
      const url = URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = "route.geojson"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    }
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 p-6 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-blue-600 animate-spin mx-auto" />
          <p className="mt-4 text-slate-600">Loading your logs...</p>
        </div>
      </main>
    )
  }

  if (!results) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-600">No results found</p>
          <Link href="/">
            <Button className="mt-4">Back to Form</Button>
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        <Link href="/">
          <Button variant="outline" className="mb-6 border-2 border-slate-300 bg-transparent hover:bg-slate-100">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Form
          </Button>
        </Link>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900">Trip Summary</h1>
          <p className="text-slate-600 mt-2">
            Generated on {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}
          </p>
        </div>

        {/* Trip Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-white shadow-lg p-6 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-semibold">Distance</p>
                <p className="text-3xl font-bold text-slate-900">
                  {results.trip_summary?.distance_km ? results.trip_summary.distance_km.toFixed(2) : "N/A"} km
                </p>
              </div>
              <Navigation className="w-10 h-10 text-blue-600 opacity-30" />
            </div>
          </Card>

          <Card className="bg-white shadow-lg p-6 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-semibold">Duration</p>
                <p className="text-3xl font-bold text-slate-900">
                  {results.trip_summary?.duration_hr ? results.trip_summary.duration_hr.toFixed(1) : "N/A"} hrs
                </p>
              </div>
              <Clock className="w-10 h-10 text-orange-600 opacity-30" />
            </div>
          </Card>

          <Card className="bg-white shadow-lg p-6 rounded-lg">
            <div>
              <p className="text-slate-600 text-sm font-semibold">From</p>
              <p className="text-slate-900 font-bold mt-2">{results.trip_summary?.pickup || "N/A"}</p>
            </div>
          </Card>

          <Card className="bg-white shadow-lg p-6 rounded-lg">
            <div>
              <p className="text-slate-600 text-sm font-semibold">To</p>
              <p className="text-slate-900 font-bold mt-2">{results.trip_summary?.dropoff || "N/A"}</p>
            </div>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* ELD Sheets */}
          <div className="lg:col-span-2">
            <Card className="bg-white shadow-lg rounded-lg overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
                <h2 className="text-2xl font-bold">ELD Sheets ({results.eld_files?.length || 0})</h2>
                <p className="text-blue-100 mt-1">Your daily electronic log records</p>
              </div>

              <div className="p-6">
                {results.eld_files && results.eld_files.length > 0 ? (
                  <>
                    {/* Sheet Preview */}
                    {/* <div className="bg-slate-100 rounded-lg p-4 mb-6 min-h-96 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-slate-600 font-semibold">
                          ELD Sheet {selectedSheet + 1} of {results.eld_files.length}
                        </p>
                        <p className="text-slate-500 text-sm mt-2">{results.eld_files[selectedSheet]}</p>
                        <Image
                          src={`http://127.0.0.1:8000${results.eld_files[selectedSheet]}`}
                          alt={`ELD Sheet ${selectedSheet + 1}`}
                          width={600}
                          height={400}
                          className="mt-4 rounded-lg shadow-md"
                          unoptimized
                        />
                      </div>
                    </div> */}

                    {/* Sheet Navigation */}
                    {/* {results.eld_files.length > 1 && (
                      <div className="flex gap-2 mb-6 flex-wrap">
                        {results.eld_files.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setSelectedSheet(index)}
                            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                              selectedSheet === index
                                ? "bg-blue-600 text-white shadow-lg"
                                : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                            }`}
                          >
                            Day {index + 1}
                          </button>
                        ))}
                      </div>
                    )} */}

                    {/* Download Buttons */}
                    <div className="space-y-3">

                      {results.merged_pdf_url && (
                        <>
                          <Button
                            onClick={() => setShowPdfViewer(!showPdfViewer)}
                            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-lg"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            {showPdfViewer ? "Hide" : "View"} All Sheets (PDF)
                          </Button>

                          <Button
                            onClick={handleDownloadMergedPDF}
                            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 rounded-lg"
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Download All Sheets (PDF)
                          </Button>
                        </>
                      )}
                    </div>

                    {/* PDF Viewer */}
                    {showPdfViewer && results.merged_pdf_url && (
                      <div className="mt-6 rounded-lg overflow-hidden border-2 border-slate-200">
                        <iframe src={results.merged_pdf_url} className="w-full h-96" title="Merged ELD Sheets PDF" />
                      </div>
                    )}
                  </>
                ) : (
                  <p className="text-slate-500 text-center py-8">No ELD sheets generated</p>
                )}
              </div>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Interactive Map Component */}
            {results.geometry && results.geometry.length > 0 && (
              <InteractiveMap
                geometry={results.geometry}
                pickup={results.trip_summary.pickup}
                dropoff={results.trip_summary.dropoff}
                distance_km={results.trip_summary.distance_km}
                duration_hr={results.trip_summary.duration_hr}
                stops={results.stops}
              />
            )}

            {results.stops && results.stops.length > 0 && (
              <StopsPanel stops={results.stops} totalStops={results.trip_summary.actual_stops_count || 0} />
            )}

            {/* Route Info */}
            <Card className="bg-white shadow-lg rounded-lg overflow-hidden">
              <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 text-white">
                <h2 className="text-xl font-bold">Trip Info</h2>
              </div>
              <div className="p-6 space-y-4">
                {results.trip_summary.total_days && (
                  <div>
                    <p className="text-xs font-semibold text-slate-600 uppercase">Total Days</p>
                    <p className="text-2xl font-bold text-green-600">{results.trip_summary.total_days}</p>
                  </div>
                )}
                {results.trip_summary.actual_stops_count && (
                  <div>
                    <p className="text-xs font-semibold text-slate-600 uppercase">Planned Stops</p>
                    <p className="text-2xl font-bold text-green-600">{results.trip_summary.actual_stops_count}</p>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
