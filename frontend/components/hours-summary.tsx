import { Card } from '@/components/ui/card'
import { Clock, AlertCircle } from 'lucide-react'

interface HoursSummaryProps {
  used?: number
  remaining?: number
  total?: number
}

export default function HoursSummary ({
  used = 0,
  remaining = 70,
  total = 70
}: HoursSummaryProps) {
  const percentage = (used / total) * 100
  const isWarning = remaining < 11

  return (
    <Card className='bg-white shadow-lg rounded-lg overflow-hidden'>
      <div className='bg-gradient-to-r from-purple-600 to-purple-700 p-4 text-white'>
        <h2 className='text-lg font-bold flex items-center gap-2'>
          <Clock className='w-5 h-5' />
          Hours of Service Status
        </h2>
      </div>
      <div className='p-6 space-y-4'>
        <div className='space-y-2'>
          <div className='flex justify-between items-center'>
            <p className='text-sm font-semibold text-slate-600'>
              70-Hour Cycle
            </p>
            <p className='text-sm font-bold text-slate-900'>
              {Math.round(percentage)}%
            </p>
          </div>
          <div className='w-full bg-slate-200 rounded-full h-3 overflow-hidden'>
            <div
              className={`h-full transition-all duration-300 ${
                isWarning ? 'bg-red-500' : 'bg-green-500'
              }`}
              style={{ width: `${Math.min(percentage, 100)}%` }}
            />
          </div>
        </div>

        <div className='grid grid-cols-3 gap-3 pt-4'>
          <div className='bg-slate-50 rounded-lg p-3 text-center'>
            <p className='text-xs font-semibold text-slate-600 mb-1'>Used</p>
            <p className='text-xl font-bold text-slate-900'>{used}h</p>
          </div>
          <div
            className={`rounded-lg p-3 text-center ${
              isWarning ? 'bg-red-50' : 'bg-green-50'
            }`}
          >
            <p className='text-xs font-semibold text-slate-600 mb-1'>
              Remaining
            </p>
            <p
              className={`text-xl font-bold ${
                isWarning ? 'text-red-600' : 'text-green-600'
              }`}
            >
              {remaining}h
            </p>
          </div>
          <div className='bg-blue-50 rounded-lg p-3 text-center'>
            <p className='text-xs font-semibold text-slate-600 mb-1'>Total</p>
            <p className='text-xl font-bold text-blue-600'>{total}h</p>
          </div>
        </div>

        {isWarning && (
          <div className='mt-4 p-3 bg-red-50 border-2 border-red-200 rounded-lg flex gap-2'>
            <AlertCircle className='w-5 h-5 text-red-600 flex-shrink-0 mt-0.5' />
            <div>
              <p className='text-sm font-semibold text-red-900'>
                Limited Hours Remaining
              </p>
              <p className='text-xs text-red-700 mt-1'>
                You have less than 11 hours remaining in your 70-hour cycle
              </p>
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
