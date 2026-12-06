import { connection } from 'next/server'
import { cache } from 'react'

import { createClient } from './server'

/**
 * Returns the verified JWT claims of the current request's session, or null when signed out.
 * Memoized per request, so server components can call it freely.
 */
export const getSession = cache(async () => {
  // Session validation compares token expiry against the current time (Date.now()), which Cache
  // Components only allows at request time. Opt this call out of prerendering explicitly.
  await connection()

  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  return data?.claims ?? null
})
