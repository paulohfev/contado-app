import { NextResponse } from 'next/server'

import { createClient } from '@/app/lib/supabase/server'
import { loginSchema } from '@/app/lib/validation/auth'

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const parsed = loginSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword(parsed.data)

  if (error) {
    if (error.code === 'invalid_credentials') {
      // Deliberately generic: do not reveal whether the email exists.
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 })
    }
    if (error.status === 429) {
      return NextResponse.json({ error: 'Too many attempts. Try again later.' }, { status: 429 })
    }
    console.error('Login failed:', error.code)
    return NextResponse.json({ error: 'Something went wrong. Try again.' }, { status: 500 })
  }

  // The session lives in httpOnly cookies; no identifiers are returned to the client.
  return NextResponse.json({ ok: true })
}
