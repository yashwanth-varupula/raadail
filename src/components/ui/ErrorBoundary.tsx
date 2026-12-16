import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

/**
 * Top-level error boundary preventing unhandled render exceptions from showing a blank screen in production.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error('RAADAIL application error:', error, info)
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#050B09] px-6 text-center text-[#F5F8F6]">
          <div className="max-w-md space-y-4 rounded-2xl border border-[#17382B] bg-[#0B2119] p-8 shadow-xl">
            <h1 className="font-display text-2xl font-bold text-[#F5F8F6]">
              Something went wrong
            </h1>
            <p className="text-sm leading-relaxed text-[#A7B5AE]">
              We encountered an unexpected display error. Please reload the page
              or return to the RAADAIL homepage.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="rounded-md bg-[#08DF9C] px-4 py-2 text-sm font-semibold text-[#050B09] transition-colors hover:bg-[#35F0B5]"
              >
                Reload Page
              </button>
              <Link
                to="/"
                onClick={() => this.setState({ hasError: false })}
                className="rounded-md border border-[#C1F6ED]/40 px-4 py-2 text-sm font-semibold text-[#F5F8F6] transition-colors hover:border-[#08DF9C]"
              >
                Go Home
              </Link>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
