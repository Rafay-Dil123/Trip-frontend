'use client'
import { useState } from 'react'
import DriverLogForm from '@/components/driver-log-form'
import LandingPage from '@/components/landing-page'

export default function Home () {
  const [showForm, setShowForm] = useState(false)

  if (!showForm) {
    return <LandingPage onGetStarted={() => setShowForm(true)} />
  }

  return <DriverLogForm />
}
