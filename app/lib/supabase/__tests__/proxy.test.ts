/**
 * @jest-environment node
 */
import { NextRequest } from 'next/server'

import { updateSession } from '@/app/lib/supabase/proxy'

const mockGetClaims = jest.fn()

// No network or database: the Supabase client and its configuration are faked.
jest.mock('@supabase/ssr', () => ({
  createServerClient: () => ({ auth: { getClaims: mockGetClaims } }),
}))
jest.mock('@/app/lib/supabase/env', () => ({
  supabaseUrl: () => 'http://supabase.test',
  supabaseAnonKey: () => 'test-key',
}))

const visit = (path: string) => updateSession(new NextRequest(`http://localhost${path}`))

test('redirects a signed-out visitor to the login page', async () => {
  mockGetClaims.mockResolvedValue({ data: null })

  const response = await visit('/')

  expect(response.headers.get('location')).toBe('http://localhost/login')
})

test('lets a signed-in visitor reach the dashboard', async () => {
  mockGetClaims.mockResolvedValue({ data: { claims: {} } })

  const response = await visit('/')

  expect(response.headers.get('location')).toBeNull()
})
