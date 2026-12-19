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
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F8F6] px-6 text-center text-[#02353C]">
          <div className="max-w-md space-y-4 rounded-xl border border-slate-200 bg-white p-8 shadow-lg">
            <h1 className="font-display text-2xl font-bold text-[#02353C]">
              Something went wrong
            </h1>
            <p className="text-sm leading-relaxed text-slate-600">
              We encountered an unexpected display error. Please reload the page
              or return to the RAADAIL homepage.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="rounded-[4px] bg-[#02353C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#034952]"
              >
                Reload Page
              </button>
              <Link
                to="/"
                onClick={() => this.setState({ hasError: false })}
                className="rounded-[4px] border border-[#02353C]/30 px-4 py-2 text-sm font-semibold text-[#02353C] transition-colors hover:bg-[#EBF9F6]"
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
