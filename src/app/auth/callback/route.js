import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/feed'

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error) {
      const forwardedHost = request.headers.get('x-forwarded-host')
      const isLocalEnv = process.env.NODE_ENV === 'development'

      // Add email verified flag to the redirect URL
      const redirectUrl = new URL(next, origin)
      redirectUrl.searchParams.set('emailVerified', 'true')

      if (isLocalEnv) {
        return NextResponse.redirect(redirectUrl.toString())
      } else if (forwardedHost) {
        const httpsUrl = new URL(next, `https://${forwardedHost}`)
        httpsUrl.searchParams.set('emailVerified', 'true')
        return NextResponse.redirect(httpsUrl.toString())
      } else {
        return NextResponse.redirect(redirectUrl.toString())
      }
    }
  }

  // Return the user to an error page with instructions
  return NextResponse.redirect(`${origin}/auth/auth-code-error`)
}
