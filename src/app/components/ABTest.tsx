'use client'

import { usePostHog } from 'posthog-js/react'
import { useEffect, useState } from 'react'

interface ABTestProps {
  experimentKey: string
  control: React.ReactNode
  variants: Record<string, React.ReactNode>
}

export function ABTest({ experimentKey, control, variants }: ABTestProps) {
  const posthog = usePostHog()
  const [variant, setVariant] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Wait for PostHog to load and get the feature flag
    const checkFlag = () => {
      if (posthog.__loaded) {
        const flagValue = posthog.getFeatureFlag(experimentKey)
        setVariant(flagValue as string | null)
        setIsLoading(false)

        // Track experiment exposure
        posthog.capture('$experiment_started', {
          experiment: experimentKey,
          variant: flagValue || 'control',
        })
      } else {
        // Retry until PostHog is loaded
        setTimeout(checkFlag, 100)
      }
    }

    checkFlag()
  }, [posthog, experimentKey])

  // Show nothing while loading to prevent flicker
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white"></div>
      </div>
    )
  }

  // Return the appropriate variant or control
  if (variant && variant !== 'control' && variants[variant]) {
    return <>{variants[variant]}</>
  }

  return <>{control}</>
}

