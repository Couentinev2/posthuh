import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const VARIANT_ROUTES: Record<string, string> = {
  '/control': 'control',
  '/variant-1': 'v1',
  '/variant-2': 'v2',
}

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  const variant = VARIANT_ROUTES[pathname]

  if (!variant) {
    return NextResponse.next()
  }

  // Ensure distinct ID cookie exists for PostHog consistency
  let distinctId = request.cookies.get('ph_distinct_id')?.value
  const response = NextResponse.next()

  if (!distinctId) {
    distinctId = crypto.randomUUID()
    response.cookies.set('ph_distinct_id', distinctId, {
      maxAge: 60 * 60 * 24 * 365,
    })
  }

  // Set variant cookie for PostHog experiment tracking
  response.cookies.set('ph_variant', variant, {
    maxAge: 60 * 60 * 24 * 365,
  })

  return response
}

export const config = {
  matcher: ['/control', '/variant-1', '/variant-2'],
}
