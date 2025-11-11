'use client'

import { useEffect, useRef } from 'react'
import { Card } from '@/components/ui/card'
import { MapPin } from 'lucide-react'
import type L from 'leaflet'

interface Stop {
  name: string
  coordinates: [number, number]
  address: string
}

interface InteractiveMapProps {
  geometry: number[][]
  pickup: string
  dropoff: string
  distance_km: number
  duration_hr: number
  stops?: Stop[][] // Added stops array to props
}

declare global {
  interface Window {
    L: typeof L
  }
}

export default function InteractiveMap ({
  geometry,
  pickup,
  dropoff,
  distance_km,
  duration_hr,
  stops
}: InteractiveMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<any>(null)

  useEffect(() => {
    if (!geometry || geometry.length === 0) {
      console.error('[v0] No geometry data provided')
      return
    }

    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href =
      'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'
    document.head.appendChild(link)
    const script = document.createElement('script')
    script.src =
      'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'
    script.async = true
    script.onload = () => {
      const leafletLib = (window as any).L
      if (
        mapContainer.current &&
        leafletLib &&
        geometry &&
        geometry.length > 0
      ) {
        try {
          const L = leafletLib
          const routeCoords = geometry.map((coord: number[]) => [
            coord[1],
            coord[0]
          ])
          console.log(
            '[v0] Route coordinates converted:',
            routeCoords.slice(0, 3)
          )

          const startCoord = routeCoords[0]
          const endCoord = routeCoords[routeCoords.length - 1]
          console.log('[v0] Start coord:', startCoord, 'End coord:', endCoord)

          map.current = L.map(mapContainer.current).setView(startCoord, 8)
          console.log('[v0] Map initialized')

          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution:
              '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19
          }).addTo(map.current)

          const route = L.polyline(routeCoords, {
            color: '#ff6b35',
            weight: 4,
            opacity: 0.8,
            dashArray: '5, 5'
          }).addTo(map.current)
          console.log('[v0] Route polyline added')

          L.circleMarker(startCoord, {
            radius: 8,
            fillColor: '#22c55e',
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
          })
            .bindPopup(`<strong>Pickup</strong><br/>${pickup}`)
            .addTo(map.current)
            .openPopup()
          console.log('[v0] Pickup marker added')

          L.circleMarker(endCoord, {
            radius: 8,
            fillColor: '#ef4444',
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
          })
            .bindPopup(`<strong>Dropoff</strong><br/>${dropoff}`)
            .addTo(map.current)

          const bounds = L.latLngBounds(routeCoords)
          map.current.fitBounds(bounds, { padding: [50, 50] })
        } catch (error) {
          console.error('[v0] Error initializing map:', error)
        }
      }
    }
    script.onerror = () => {
      console.error('[v0] Failed to load Leaflet library')
    }
    document.head.appendChild(script)

    return () => {
      if (map.current) {
        map.current.remove()
      }
    }
  }, [geometry, pickup, dropoff, stops])

  return (
    <Card className='bg-white shadow-lg rounded-lg overflow-hidden'>
      <div className='bg-gradient-to-r from-orange-600 to-orange-700 p-6 text-white'>
        <h2 className='text-2xl font-bold flex items-center gap-2'>
          <MapPin className='w-6 h-6' />
          Route Map
        </h2>
        <p className='text-orange-100 mt-1'>Interactive route visualization</p>
      </div>

      <div className='p-6 space-y-4'>
        <div
          ref={mapContainer}
          className='w-full h-96 rounded-lg border-2 border-slate-200 shadow-md'
          style={{ background: '#f0f0f0' }}
        />

        <div className='grid grid-cols-2 gap-4 pt-4 border-t-2 border-slate-200'>
          <div className='space-y-1'>
            <p className='text-sm font-semibold text-slate-600'>
              Total Distance
            </p>
            <p className='text-3xl font-bold text-orange-600'>
              {distance_km.toFixed(2)} km
            </p>
          </div>
          <div className='space-y-1'>
            <p className='text-sm font-semibold text-slate-600'>
              Estimated Duration
            </p>
            <p className='text-3xl font-bold text-blue-600'>
              {duration_hr.toFixed(1)} hrs
            </p>
          </div>
        </div>

        <div className='space-y-3 pt-4 border-t-2 border-slate-200'>
          <div className='flex items-start gap-3'>
            <div className='w-3 h-3 rounded-full bg-green-500 mt-1.5 flex-shrink-0' />
            <div className='flex-1'>
              <p className='text-xs font-semibold text-slate-600 uppercase'>
                Pickup Location
              </p>
              <p className='text-sm font-semibold text-slate-900'>{pickup}</p>
            </div>
          </div>
          <div className='flex items-start gap-3'>
            <div className='w-3 h-3 rounded-full bg-red-500 mt-1.5 flex-shrink-0' />
            <div className='flex-1'>
              <p className='text-xs font-semibold text-slate-600 uppercase'>
                Dropoff Location
              </p>
              <p className='text-sm font-semibold text-slate-900'>{dropoff}</p>
            </div>
          </div>

          {stops && stops.length > 0 && (
            <div className='flex items-start gap-3'>
              <div className='w-3 h-3 rounded-full bg-orange-500 mt-1.5 flex-shrink-0' />
              <div className='flex-1'>
                <p className='text-xs font-semibold text-slate-600 uppercase'>
                  Stops
                </p>
                <ul className='text-sm font-semibold text-slate-900 list-disc list-inside'>
                  {stops.flat().map((stop, index) => (
                    <li key={index}>
                      {stop.name} - {stop.address}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}
