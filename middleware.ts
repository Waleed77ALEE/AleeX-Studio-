import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  // For now, just pass through - using localStorage for auth
  return request
}

export const config = {
  matcher: [],
}
