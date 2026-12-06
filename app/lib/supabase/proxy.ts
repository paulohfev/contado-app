import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

import { supabaseAnonKey, supabaseUrl } from './env'

const PUBLIC_PAGES = ['/login']
const PUBLIC_API = ['/api/auth/login']

/**
 * Refreshes the Supabase session cookies and enforces authentication.
 * Uses getClaims(), which verifies the JWT signature, rather than trusting the cookie blindly.
 * Builds its own client from request cookies (unlike getSession() in ./session.ts) so refreshed
 * session cookies can be written onto the response.
 */
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request })

  const supabase = createServerClient(supabaseUrl(), supabaseAnonKey(), {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (cookiesToSet) => {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
        response = NextResponse.next({ request })
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options))
      },
    },
  })

  const { data } = await supabase.auth.getClaims()
  const isAuthenticated = Boolean(data?.claims)
  const { pathname } = request.nextUrl

  const isApi = pathname.startsWith('/api/')
  const isPublic = isApi ? PUBLIC_API.includes(pathname) : PUBLIC_PAGES.includes(pathname)

  if (!isAuthenticated && !isPublic) {
    if (isApi) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    return redirectWithCookies(request, response, '/login')
  }

  if (isAuthenticated && PUBLIC_PAGES.includes(pathname)) {
    return redirectWithCookies(request, response, '/')
  }

  return response
}

// A redirect must carry over any refreshed session cookies set on `response`.
function redirectWithCookies(request: NextRequest, response: NextResponse, path: string) {
  const redirect = NextResponse.redirect(new URL(path, request.url))
  response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie))
  return redirect
}
