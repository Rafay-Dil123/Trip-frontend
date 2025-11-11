'use client'

import type React from 'react'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { MapPin, Truck, Clock } from 'lucide-react'

interface DriverData {
  currentLocation: string
  pickupLocation: string
  dropoffLocation: string
  currentCycleHours: string
  driverName?: string
  truckNumber?: string
}

export default function DriverLogForm () {
  const [formData, setFormData] = useState<DriverData>({
    currentLocation: '',
    pickupLocation: '',
    dropoffLocation: '',
    currentCycleHours: '',
    driverName: '',
    truckNumber: ''
  })

  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      sessionStorage.setItem('pickupLocation', formData.pickupLocation)
      sessionStorage.setItem('dropoffLocation', formData.dropoffLocation)
      sessionStorage.setItem('driverName', formData.driverName || '')

      const response = await fetch('/api/generate-logs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        const data = await response.json()
        sessionStorage.setItem('logResults', JSON.stringify(data))
        window.location.href = '/results'
      } else {
        alert('Failed to generate logs. Please try again.')
      }
    } catch (error) {
      console.error('Error generating logs:', error)
      alert('Failed to generate logs. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className='min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 p-6'>
      <div className='max-w-4xl mx-auto'>
        <div className='mb-8 text-center'>
          <div className='flex items-center justify-center gap-3 mb-4'>
            <Truck className='w-10 h-10 text-blue-600' />
            <h1 className='text-4xl font-bold text-slate-900'>
              Driver Log Generator
            </h1>
          </div>
          <p className='text-slate-600 text-lg'>
            Generate your daily logs and route maps in seconds
          </p>
        </div>

        <Card className='bg-white shadow-lg rounded-xl overflow-hidden mb-8'>
          <div className='bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white'>
            <h2 className='text-2xl font-bold'>Trip Information</h2>
            <p className='text-blue-100 mt-1'>
              Enter your current trip details below
            </p>
          </div>

          <form onSubmit={handleSubmit} className='p-8'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-6'>
              <div className='space-y-2'>
                <Label
                  htmlFor='currentLocation'
                  className='flex items-center gap-2 font-semibold text-slate-700'
                >
                  <MapPin className='w-4 h-4 text-blue-600' />
                  Current Location
                </Label>
                <Input
                  id='currentLocation'
                  name='currentLocation'
                  placeholder='e.g., New York, NY'
                  value={formData.currentLocation}
                  onChange={handleInputChange}
                  required
                  className='border-2 border-slate-200 focus:border-blue-500 rounded-lg'
                />
              </div>

              <div className='space-y-2'>
                <Label
                  htmlFor='pickupLocation'
                  className='flex items-center gap-2 font-semibold text-slate-700'
                >
                  <MapPin className='w-4 h-4 text-green-600' />
                  Pickup Location
                </Label>
                <Input
                  id='pickupLocation'
                  name='pickupLocation'
                  placeholder='e.g., Chicago, IL'
                  value={formData.pickupLocation}
                  onChange={handleInputChange}
                  required
                  className='border-2 border-slate-200 focus:border-blue-500 rounded-lg'
                />
              </div>

              <div className='space-y-2'>
                <Label
                  htmlFor='dropoffLocation'
                  className='flex items-center gap-2 font-semibold text-slate-700'
                >
                  <MapPin className='w-4 h-4 text-red-600' />
                  Dropoff Location
                </Label>
                <Input
                  id='dropoffLocation'
                  name='dropoffLocation'
                  placeholder='e.g., Los Angeles, CA'
                  value={formData.dropoffLocation}
                  onChange={handleInputChange}
                  required
                  className='border-2 border-slate-200 focus:border-blue-500 rounded-lg'
                />
              </div>

              <div className='space-y-2'>
                <Label
                  htmlFor='currentCycleHours'
                  className='flex items-center gap-2 font-semibold text-slate-700'
                >
                  <Clock className='w-4 h-4 text-orange-600' />
                  Current Cycle Used (Hours)
                </Label>
                <Input
                  id='currentCycleHours'
                  name='currentCycleHours'
                  type='number'
                  placeholder='e.g., 6'
                  min='0'
                  max='70'
                  step='0.5'
                  value={formData.currentCycleHours}
                  onChange={handleInputChange}
                  required
                  className='border-2 border-slate-200 focus:border-blue-500 rounded-lg'
                />
              </div>
            </div>

            <div className='border-t-2 border-slate-200 pt-6'>
              <h3 className='text-lg font-semibold text-slate-800 mb-4'>
                Optional Information
              </h3>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div className='space-y-2'>
                  <Label
                    htmlFor='driverName'
                    className='font-semibold text-slate-700'
                  >
                    Driver Name
                  </Label>
                  <Input
                    id='driverName'
                    name='driverName'
                    placeholder='e.g., John Doe'
                    value={formData.driverName}
                    onChange={handleInputChange}
                    className='border-2 border-slate-200 focus:border-blue-500 rounded-lg'
                  />
                </div>

                <div className='space-y-2'>
                  <Label
                    htmlFor='truckNumber'
                    className='font-semibold text-slate-700'
                  >
                    Truck/Trailer Number
                  </Label>
                  <Input
                    id='truckNumber'
                    name='truckNumber'
                    placeholder='e.g., TR-12345'
                    value={formData.truckNumber}
                    onChange={handleInputChange}
                    className='border-2 border-slate-200 focus:border-blue-500 rounded-lg'
                  />
                </div>
              </div>
            </div>

            <div className='mt-8 flex gap-4'>
              <Button
                type='submit'
                disabled={isLoading}
                className='flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl'
              >
                {isLoading ? 'Generating...' : 'Generate Logs & Map'}
              </Button>
              <Button
                type='reset'
                variant='outline'
                className='px-6 border-2 border-slate-300 hover:bg-slate-50 bg-transparent'
                onClick={() =>
                  setFormData({
                    currentLocation: '',
                    pickupLocation: '',
                    dropoffLocation: '',
                    currentCycleHours: '',
                    driverName: '',
                    truckNumber: ''
                  })
                }
              >
                Clear
              </Button>
            </div>
          </form>
        </Card>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          <Card className='bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow'>
            <div className='flex items-start gap-4'>
              <div className='w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center'>
                <MapPin className='w-6 h-6 text-blue-600' />
              </div>
              <div>
                <h3 className='font-bold text-slate-900'>Smart Routing</h3>
                <p className='text-slate-600 text-sm mt-1'>
                  Get optimized route maps showing your journey
                </p>
              </div>
            </div>
          </Card>

          <Card className='bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow'>
            <div className='flex items-start gap-4'>
              <div className='w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center'>
                <Truck className='w-6 h-6 text-green-600' />
              </div>
              <div>
                <h3 className='font-bold text-slate-900'>Compliance Ready</h3>
                <p className='text-slate-600 text-sm mt-1'>
                  Auto-filled logs that meet DOT regulations
                </p>
              </div>
            </div>
          </Card>

          <Card className='bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow'>
            <div className='flex items-start gap-4'>
              <div className='w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center'>
                <Clock className='w-6 h-6 text-orange-600' />
              </div>
              <div>
                <h3 className='font-bold text-slate-900'>Hours Tracked</h3>
                <p className='text-slate-600 text-sm mt-1'>
                  Real-time HOS calculations and alerts
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </main>
  )
}
