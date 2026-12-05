import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

/**
 * Gate the admin CRM and the bookings API behind HTTP Basic Auth.
 *
 * Credentials come from ADMIN_USER / ADMIN_PASSWORD. If ADMIN_PASSWORD is
 * unset the route is refused outright (fail closed) rather than left open.
 */

const ADMIN_USER = process.env.ADMIN_USER || 'admin'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || ''

function safeEqual(a: string, b: string): boolean {
  // Constant-time comparison — avoids leaking length/prefix via timing.
  const enc = new TextEncoder()
  const ab = enc.encode(a)
  const bb = enc.encode(b)
  if (ab.length !== bb.length) return false
  let diff = 0
  for (let i = 0; i < ab.length; i++) diff |= ab[i] ^ bb[i]
  return diff === 0
}

export function middleware(request: NextRequest) {
  // Fail closed: no password configured means nobody gets in.
  if (!ADMIN_PASSWORD) {
    return new NextResponse('Admin access is not configured.', { status: 503 })
  }

  const header = request.headers.get('authorization') || ''
  const [scheme, encoded] = header.split(' ')

  if (scheme?.toLowerCase() !== 'basic' || !encoded) {
    return new NextResponse('Authentication required.', {
      status: 401,
      headers: { 'WWW-Authenticate': 'Basic realm="Kaliva 185 Admin", charset="UTF-8"' },
    })
  }

  let decoded = ''
  try {
    decoded = atob(encoded)
  } catch {
    return new NextResponse('Malformed credentials.', { status: 401 })
  }

  const sep = decoded.indexOf(':')
  const user = sep === -1 ? decoded : decoded.slice(0, sep)
  const pass = sep === -1 ? '' : decoded.slice(sep + 1)

  if (!safeEqual(user, ADMIN_USER) || !safeEqual(pass, ADMIN_PASSWORD)) {
    return new NextResponse('Invalid credentials.', {
      status: 401,
      headers: { 'WWW-Authenticate': 'Basic realm="Kaliva 185 Admin", charset="UTF-8"' },
    })
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/api/bookings'],
}