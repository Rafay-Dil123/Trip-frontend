'use client'

import { Card } from '@/components/ui/card'
import { MapPin, AlertCircle } from 'lucide-react'

interface Stop {
  name: string
  coordinates: [number, number]
  address: string
}

interface StopsPanelProps {
  stops: Stop[][]
  totalStops: number
}

export default function StopsPanel ({ stops, totalStops }: StopsPanelProps) {
  const flatStops = stops.flat()

  return (
    <Card className='bg-white shadow-lg rounded-lg overflow-hidden'>
      <div className='bg-gradient-to-r from-amber-600 to-amber-700 p-6 text-white'>
        <h2 className='text-2xl font-bold flex items-center gap-2'>
          <MapPin className='w-6 h-6' />
          Rest & Fuel Stops
        </h2>
        <p className='text-amber-100 mt-1'>
          Plan your journey with {totalStops} strategic stops
        </p>
      </div>

      <div className='p-6'>
        {flatStops.length > 0 ? (
          <div className='space-y-4 max-h-96 overflow-y-auto'>
            {flatStops.map((stop, index) => (
              <div
                key={index}
                className='bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-lg p-4 hover:shadow-lg transition-all'
              >
                <div className='flex items-start gap-3 mb-2'>
                  <div className='flex-shrink-0 w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-sm'>
                    {index + 1}
                  </div>
                  <div className='flex-1'>
                    <h3 className='font-bold text-slate-900 text-lg'>
                      {stop.name}
                    </h3>
                    <div className='flex items-center gap-2 mt-1'>
                      <MapPin className='w-3 h-3 text-amber-600' />
                      <p className='text-xs text-slate-600'>{stop.address}</p>
                    </div>
                  </div>
                </div>

                <div className='mt-2 ml-10 flex gap-2'>
                  {stop.name.toLowerCase().includes('restaurant') && (
                    <span className='inline-block bg-orange-200 text-orange-800 text-xs px-2 py-1 rounded-full font-semibold'>
                      🍽️ Rest & Dine
                    </span>
                  )}
                  {stop.name.toLowerCase().includes('fuel') ||
                  stop.name.toLowerCase().includes('gas') ? (
                    <span className='inline-block bg-blue-200 text-blue-800 text-xs px-2 py-1 rounded-full font-semibold'>
                      ⛽ Fuel
                    </span>
                  ) : (
                    <span className='inline-block bg-green-200 text-green-800 text-xs px-2 py-1 rounded-full font-semibold'>
                      ⏸️ Rest Stop
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className='text-center py-8'>
            <AlertCircle className='w-8 h-8 text-slate-400 mx-auto mb-2' />
            <p className='text-slate-600'>No stops planned for this trip</p>
          </div>
        )}

        <div className='mt-6 pt-6 border-t-2 border-slate-200 grid grid-cols-2 gap-4'>
          <div className='bg-amber-50 rounded-lg p-3'>
            <p className='text-xs font-semibold text-slate-600 uppercase'>
              Total Stops
            </p>
            <p className='text-2xl font-bold text-amber-600 mt-1'>
              {flatStops.length}
            </p>
          </div>
          <div className='bg-blue-50 rounded-lg p-3'>
            <p className='text-xs font-semibold text-slate-600 uppercase'>
              Est. Rest Time
            </p>
            <p className='text-2xl font-bold text-blue-600 mt-1'>
              {flatStops.length}h
            </p>
          </div>
        </div>
      </div>
    </Card>
  )
}
