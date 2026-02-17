'use client'

import posthog from 'posthog-js'
import { PostHogProvider } from 'posthog-js/react'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Flag key must match what you create in PostHog dashboard
const EXPERIMENT_FLAG_KEY = 'axon-landing-test'

const ROUTE_TO_VARIANT: Record<string, string> = {
  '/control': 'control',
  '/variant-1': 'v1',
  '/variant-2': 'v2',
}

export function PHProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  useEffect(() => {
    posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
      capture_pageview: false,
      capture_pageleave: true,
    })
  }, [])

  // Override the feature flag based on URL and track pageview
  useEffect(() => {
    const variant = ROUTE_TO_VARIANT[pathname]
    if (variant) {
      // Override the experiment flag so PostHog associates this user with the correct variant
      posthog.featureFlags.override({ [EXPERIMENT_FLAG_KEY]: variant })

      posthog.capture('$pageview', {
        variant,
        [`$feature/${EXPERIMENT_FLAG_KEY}`]: variant,
        $current_url: window.location.href,
      })

      posthog.register({ experiment_variant: variant })
    }
  }, [pathname])

  return <PostHogProvider client={posthog}>{children}</PostHogProvider>
}
