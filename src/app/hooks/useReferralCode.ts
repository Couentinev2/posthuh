'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { usePostHog } from 'posthog-js/react'

export function useReferralCode() {
  const [code, setCode] = useState<string>('')
  const searchParams = useSearchParams()
  const posthog = usePostHog()

  useEffect(() => {
    // 1. Check URL for ?ref=CODE
    const urlCode = searchParams.get('ref')

    if (urlCode) {
      // Save to localStorage
      localStorage.setItem('referral_code', urlCode)
      setCode(urlCode)

      // Track in PostHog
      posthog.capture('referral_code_captured', {
        code: urlCode,
        landing_page: window.location.pathname,
      })
    } else {
      // 2. Check localStorage for saved code
      const savedCode = localStorage.getItem('referral_code')
      if (savedCode) {
        setCode(savedCode)
      }
    }
  }, [searchParams, posthog])

  return code
}