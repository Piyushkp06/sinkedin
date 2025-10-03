'use client'

import { AlertCircle, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function AuthCodeErrorPage() {
  return (
    <div className="min-h-screen flex bg-dark items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="rounded-lg border p-8 bg-dark-secondary border-dark-border text-center">
          {/* Error Icon */}
          <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-8 h-8 text-red-500" />
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-light mb-4">
            Email Verification Failed
          </h1>

          {/* Description */}
          <p className="text-light-secondary mb-6 leading-relaxed">
            There was a problem verifying your email address. This could happen
            if:
          </p>

          <div className="text-left bg-dark rounded-lg p-4 mb-6 border border-dark-border">
            <ul className="space-y-2 text-sm text-light-secondary">
              <li>• The verification link has expired</li>
              <li>• The link was already used</li>
              <li>• There was a network error</li>
            </ul>
          </div>

          {/* Actions */}
          <div className="space-y-4">
            <Link
              href="/auth/signup"
              className="w-full bg-accent hover:bg-accent/90 text-light font-semibold py-3 px-4 rounded-lg transition-colors inline-block"
            >
              Try Signing Up Again
            </Link>

            <Link
              href="/auth/login"
              className="inline-flex items-center gap-2 text-accent hover:opacity-70 transition-opacity text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Sign In
            </Link>
          </div>

          {/* Help */}
          <div className="mt-8 pt-6 border-t border-dark-border">
            <p className="text-xs text-light-secondary">
              Still having issues? Contact support for assistance.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
