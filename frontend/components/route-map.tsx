import { Card } from '@/components/ui/card'
import { MapPin } from 'lucide-react'

interface RouteMapProps {
  mapUrl?: string
  distance?: number
  duration?: string
  pickupLocation?: string
  dropoffLocation?: string
}

export default function RouteMap ({
  mapUrl,
  distance,
  duration,
  pickupLocation,
  dropoffLocation
}: RouteMapProps) {
  return (
    <Card className='bg-white shadow-lg rounded-lg overflow-hidden'>
      <div className='bg-gradient-to-r from-orange-600 to-orange-700 p-4 text-white'>
        <h2 className='text-lg font-bold flex items-center gap-2'>
          <MapPin className='w-5 h-5' />
          Route Map
        </h2>
      </div>
      <div className='p-6 space-y-4'>
        {mapUrl ? (
          <div className='space-y-3'>
            <img
              src={mapUrl || '/placeholder.svg'}
              alt='Route Map'
              className='w-full rounded-lg border-2 border-slate-200'
            />

            <div className='grid grid-cols-2 gap-4 pt-4'>
              <div className='space-y-1'>
                <p className='text-sm font-semibold text-slate-600'>
                  Total Distance
                </p>
                <p className='text-2xl font-bold text-slate-900'>
                  {distance} mi
                </p>
              </div>
              <div className='space-y-1'>
                <p className='text-sm font-semibold text-slate-600'>
                  Est. Duration
                </p>
                <p className='text-2xl font-bold text-slate-900'>{duration}</p>
              </div>
            </div>

            {(pickupLocation || dropoffLocation) && (
              <div className='pt-4 border-t-2 border-slate-200 space-y-3'>
                {pickupLocation && (
                  <div className='flex items-start gap-2'>
                    <div className='w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0' />
                    <div>
                      <p className='text-xs font-semibold text-slate-600'>
                        Pickup
                      </p>
                      <p className='text-sm font-semibold text-slate-900'>
                        {pickupLocation}
                      </p>
                    </div>
                  </div>
                )}
                {dropoffLocation && (
                  <div className='flex items-start gap-2'>
                    <div className='w-2 h-2 rounded-full bg-red-500 mt-2 flex-shrink-0' />
                    <div>
                      <p className='text-xs font-semibold text-slate-600'>
                        Dropoff
                      </p>
                      <p className='text-sm font-semibold text-slate-900'>
                        {dropoffLocation}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className='h-64 bg-slate-100 rounded-lg flex items-center justify-center'>
            <p className='text-slate-500'>Map loading...</p>
          </div>
        )}
      </div>
    </Card>
  )
}
