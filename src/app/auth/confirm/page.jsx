'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Mail, RefreshCw, ArrowLeft, CheckCircle } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

export default function ConfirmPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isLoading, setIsLoading] = useState(false)
  const [showResendSuccess, setShowResendSuccess] = useState(false)
  const [showResendError, setShowResendError] = useState(false)
  const [resendLoading, setResendLoading] = useState(false)

  const email = searchParams.get('email')

  const handleResendConfirmation = async () => {
    if (!email) return

    setResendLoading(true)
    setShowResendSuccess(false)
    setShowResendError(false)

    try {
      const supabase = createClient()
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/welcome`,
        },
      })

      if (error) {
        setShowResendError(true)
        console.error('Resend error:', error)
      } else {
        setShowResendSuccess(true)
      }
    } catch (error) {
      setShowResendError(true)
      console.error('Resend error:', error)
    } finally {
      setResendLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex bg-dark">
      {/* Left Side - Branding (similar to login/signup) */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center px-12 bg-dark-secondary">
        <div className="max-w-md">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-light">
              S<span className="line-through text-accent">in</span>
              kedIn
            </h1>
            <p className="mt-2 text-lg text-light-secondary">
              Almost there! Just one more step to join the chaos.
            </p>
          </div>
          <div
            className="rounded-lg p-6 mb-8"
            style={{
              backgroundColor: 'rgba(224, 49, 49, 0.1)',
              border: '1px solid rgba(224, 49, 49, 0.3)',
            }}
          >
            <div className="flex items-start">
              <div className="mr-3 mt-1 text-accent">📧</div>
              <div>
                <h3 className="font-semibold mb-2 text-accent">
                  Check Your Email!
                </h3>
                <p className="text-sm leading-relaxed text-light">
                  We've sent you a confirmation link. Click it to verify your
                  account and unlock your access to professional disasters and
                  career fails.
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center text-light">
              <div className="w-2 h-2 rounded-full mr-3 bg-accent"></div>
              <span className="text-sm">
                Your inbox holds the key to endless workplace drama
              </span>
            </div>
            <div className="flex items-center text-light">
              <div className="w-2 h-2 rounded-full mr-3 bg-accent"></div>
              <span className="text-sm">
                One click away from joining the professional dysfunction
              </span>
            </div>
            <div className="flex items-center text-light">
              <div className="w-2 h-2 rounded-full mr-3 bg-accent"></div>
              <span className="text-sm">
                Don't forget to check your spam folder!
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Confirmation Card */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden text-center mb-8">
            <h1 className="text-3xl font-bold text-light">
              S<span className="line-through text-accent">in</span>
              kedIn
            </h1>
            <p className="mt-1 text-light-secondary">Almost there!</p>
          </div>

          <div className="rounded-lg border p-8 bg-dark-secondary border-dark-border">
            {/* Email Icon */}
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-light mb-2">
                Confirmation Link Sent!
              </h2>
              <p className="text-light-secondary text-sm">
                We've sent a confirmation link to:
              </p>
            </div>

            {/* Email Display */}
            <div className="bg-dark rounded-lg p-4 mb-6 border border-dark-border">
              <p className="text-light font-medium text-center break-all">
                {email || 'your email address'}
              </p>
            </div>

            <div className="text-center mb-6">
              <p className="text-light-secondary text-sm leading-relaxed">
                Click the link in the email to verify your account and complete
                your registration. The link will redirect you to start your
                professional disaster journey.
              </p>
            </div>

            {/* Resend Section */}
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-sm text-light-secondary mb-3">
                  Didn't receive the email?
                </p>

                <button
                  onClick={handleResendConfirmation}
                  disabled={resendLoading || !email}
                  className="w-full bg-accent hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed text-light font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  {resendLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4" />
                      Resend Confirmation Email
                    </>
                  )}
                </button>
              </div>

              {/* Success Message */}
              {showResendSuccess && (
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <p className="text-green-400 text-sm">
                      Confirmation email sent successfully!
                    </p>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {showResendError && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                  <p className="text-red-400 text-sm">
                    ❌ Failed to resend email. Please try again.
                  </p>
                </div>
              )}
            </div>

            {/* Help Section */}
            <div className="mt-8 pt-6 border-t border-dark-border">
              <div className="text-center space-y-3">
                <p className="text-xs text-light-secondary">
                  Still having trouble? Check your spam folder or contact
                  support.
                </p>

                <Link
                  href="/auth/login"
                  className="inline-flex items-center gap-2 text-accent hover:opacity-70 transition-opacity text-sm"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
