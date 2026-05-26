import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

// Stub for compatibility - actual auth is handled client-side via localStorage
export async function updateSession(request: NextRequest) {
  return NextResponse.next({ request })
}
