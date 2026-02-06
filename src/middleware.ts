import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { PostHog } from 'posthog-node'

const experiments = {
  '/': {
    flagKey: 'landing-home-test',
    variants: {
      'test': '/variants/home-test',
    },
  },
  '/landing2': {
    flagKey: 'landing2-test',
    variants: {
      'test': '/variants/landing2-test',
    },
  },
}

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  const experiment = experiments[pathname as keyof typeof experiments]

  // Skip if not an experiment route
  if (!experiment) {
    return NextResponse.next()
  }

  // Get or create distinct ID
  let distinctId = request.cookies.get('ph_distinct_id')?.value
  const isNewUser = !distinctId
  if (!distinctId) {
    distinctId = crypto.randomUUID()
  }

  let variant: string | boolean | undefined = 'control'

  // Try to get variant from PostHog
  try {
    const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY
    const posthogHost = process.env.NEXT_PUBLIC_POSTHOG_HOST

    if (posthogKey && posthogHost) {
      const posthog = new PostHog(posthogKey, {
        host: posthogHost,
      })

      variant = await posthog.getFeatureFlag(experiment.flagKey, distinctId)
      await posthog.shutdown()
    }
  } catch (error) {
    // If PostHog fails, default to control
    console.error('PostHog error:', error)
    variant = 'control'
  }

  const url = request.nextUrl.clone()

  // Rewrite to variant if applicable
  if (variant && variant !== 'control' && experiment.variants[variant as keyof typeof experiment.variants]) {
    url.pathname = experiment.variants[variant as keyof typeof experiment.variants]
  }

  const response = NextResponse.rewrite(url)

  // Set the distinct ID cookie if new user
  if (isNewUser) {
    response.cookies.set('ph_distinct_id', distinctId, {
      maxAge: 60 * 60 * 24 * 365,
    })
  }

  // Set variant cookie so client can track it
  response.cookies.set('ph_variant', String(variant || 'control'), {
    maxAge: 60 * 60 * 24 * 365,
  })

  return response
}

export const config = {
  matcher: ['/', '/landing2'],
}
