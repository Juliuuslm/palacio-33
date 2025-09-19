'use client'

import { useEffect } from 'react'
import { initializeAdvancedTracking } from '@/lib/analytics'

export default function AdvancedTrackingInit() {
  useEffect(() => {
    // Initialize advanced tracking after component mounts
    const tracker = initializeAdvancedTracking()

    // Track page view
    if (tracker) {
      tracker.incrementBehavior('pageViews')
    }
  }, [])

  return null // This component doesn't render anything
}