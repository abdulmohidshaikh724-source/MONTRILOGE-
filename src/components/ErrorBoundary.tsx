import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  override componentDidCatch(error: Error): void {
    console.error('MONTRILOGE ErrorBoundary caught:', error);
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#090A0C] text-[#D0D1D0] flex items-center justify-center px-6 py-16">
          <div className="max-w-lg w-full border border-white/10 bg-[#17191E] p-8">
            <p className="text-xs text-[#9996A2] tracking-wider mb-3">Application Notice</p>
            <h1 className="text-2xl font-semibold text-white mb-3">
              Something interrupted this view
            </h1>
            <p className="text-sm text-[#9996A2] leading-relaxed mb-6">
              Please reload the page or return to the homepage. If this persists on your account,
              reach us at montriloge@gmail.com.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 text-sm font-medium bg-[#287BFF] text-white hover:bg-[#3B89FF] transition-colors cursor-pointer"
              >
                Reload Page
              </button>
              <a
                href="/"
                className="px-5 py-2.5 text-sm font-medium border border-white/15 text-[#D0D1D0] hover:border-white/35 transition-colors"
              >
                Return Home
              </a>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
