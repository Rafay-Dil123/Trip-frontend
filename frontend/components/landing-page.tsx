'use client'
import { Button } from '@/components/ui/button'
import { MapPin, Navigation, FileText, Zap } from 'lucide-react'

interface LandingPageProps {
  onGetStarted: () => void
}

export default function LandingPage ({ onGetStarted }: LandingPageProps) {
  return (
    <main className='min-h-screen bg-gradient-to-br from-secondary via-background to-background overflow-hidden'>
      <div className='absolute inset-0 opacity-30'>
        <div className='absolute top-20 left-10 w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-3xl animate-pulse' />
        <div className='absolute bottom-20 right-10 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-700' />
      </div>

      <div className='relative z-10'>
        <header className='px-4 py-6 md:px-8 md:py-8 flex justify-between items-center'>
          <div className='flex items-center gap-3'>
            <div className='w-10 h-10 bg-primary rounded-lg flex items-center justify-center'>
              <Navigation className='w-6 h-6 text-white' />
            </div>
            <span className='font-bold text-xl text-foreground'>
              ELD Navigator
            </span>
          </div>
        </header>

        <section className='px-4 md:px-8 py-12 md:py-24 max-w-6xl mx-auto'>
          <div className='grid md:grid-cols-2 gap-12 items-center'>
            <div className='space-y-8'>
              <div className='space-y-4'>
                <h1 className='text-5xl md:text-6xl font-bold text-balance leading-tight'>
                  <span className='text-foreground'>Navigate Your</span>
                  <br />
                  <span className='bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'>
                    Journeys Smarter
                  </span>
                </h1>
                <p className='text-lg text-muted-foreground max-w-md leading-relaxed'>
                  Plan routes, track compliance, and generate ELD logs
                  automatically. Built for professional drivers who care about
                  safety and efficiency.
                </p>
              </div>

              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                <div className='flex gap-3'>
                  <div className='w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1'>
                    <div className='w-2 h-2 rounded-full bg-primary' />
                  </div>
                  <p className='text-sm text-foreground'>
                    Real-time route optimization
                  </p>
                </div>
                <div className='flex gap-3'>
                  <div className='w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1'>
                    <div className='w-2 h-2 rounded-full bg-accent' />
                  </div>
                  <p className='text-sm text-foreground'>
                    Automatic ELD generation
                  </p>
                </div>
                <div className='flex gap-3'>
                  <div className='w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1'>
                    <div className='w-2 h-2 rounded-full bg-primary' />
                  </div>
                  <p className='text-sm text-foreground'>
                    HOS compliance tracking
                  </p>
                </div>
                <div className='flex gap-3'>
                  <div className='w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1'>
                    <div className='w-2 h-2 rounded-full bg-accent' />
                  </div>
                  <p className='text-sm text-foreground'>
                    Multi-day trip planning
                  </p>
                </div>
              </div>

              <Button
                onClick={onGetStarted}
                size='lg'
                className='bg-primary hover:bg-primary/90 text-white rounded-full px-8 text-base font-semibold shadow-lg hover:shadow-xl transition-all'
              >
                Get Started Now
              </Button>
            </div>

            <div className='relative h-96 md:h-full flex items-center justify-center'>
              <div className='absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl' />
              <div className='relative z-10 grid grid-cols-2 gap-4 w-full max-w-sm'>
                <div className='bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 space-y-3 hover:bg-white/15 transition-all'>
                  <MapPin className='w-8 h-8 text-primary' />
                  <p className='font-semibold text-sm'>Smart Routing</p>
                  <p className='text-xs text-muted-foreground'>
                    Optimal routes with fuel stops
                  </p>
                </div>
                <div className='bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 space-y-3 hover:bg-white/15 transition-all pt-12'>
                  <FileText className='w-8 h-8 text-accent' />
                  <p className='font-semibold text-sm'>Auto Logs</p>
                  <p className='text-xs text-muted-foreground'>
                    ELD sheets generated instantly
                  </p>
                </div>
                <div className='bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 space-y-3 hover:bg-white/15 transition-all pt-12'>
                  <Zap className='w-8 h-8 text-primary' />
                  <p className='font-semibold text-sm'>Real-time Data</p>
                  <p className='text-xs text-muted-foreground'>
                    Live compliance tracking
                  </p>
                </div>
                <div className='bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 space-y-3 hover:bg-white/15 transition-all'>
                  <Navigation className='w-8 h-8 text-accent' />
                  <p className='font-semibold text-sm'>Multi-Day Plans</p>
                  <p className='text-xs text-muted-foreground'>
                    Automatic schedule breaks
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className='px-4 md:px-8 py-16 max-w-6xl mx-auto'>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-6'>
            {[
              { number: '296', label: 'Max Distance Supported' },
              { number: '100%', label: 'DOT Compliant' },
              { number: '1000', label: 'Miles per Fuel Stop' },
              { number: '70', label: 'Hour Cycle Management' }
            ].map((stat, i) => (
              <div key={i} className='text-center'>
                <p className='text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'>
                  {stat.number}
                </p>
                <p className='text-sm text-muted-foreground mt-2'>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
