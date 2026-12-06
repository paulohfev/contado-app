import type { LoginInput } from '../validation/auth'

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message)
  }
}

async function post(url: string, body?: unknown) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  if (!response.ok) {
    const data = await response.json().catch(() => null)
    throw new ApiError(data?.error ?? 'Something went wrong. Try again.', response.status)
  }
}

export const login = (input: LoginInput) => post('/api/auth/login', input)
export const logout = () => post('/api/auth/logout')
