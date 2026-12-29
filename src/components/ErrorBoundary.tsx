import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  declare props: Readonly<ErrorBoundaryProps>;
  declare state: ErrorBoundaryState;
  declare setState: (nextState: Partial<ErrorBoundaryState>) => void;

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected application error occurred.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const displayDetail = this.state.message;

    return (
      <div className="min-h-screen bg-[#0A0A0B] text-[#F2E7D5] flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-[#151518] border border-amber-500/40 rounded-2xl p-6 space-y-4 shadow-2xl">
          <div className="flex items-center gap-3 text-amber-400">
            <AlertTriangle className="w-6 h-6 flex-shrink-0" />
            <h2 className="font-sans text-lg font-bold text-white">
              View Rendering Error
            </h2>
          </div>

          <p className="text-sm text-[#A19B8F] leading-relaxed">
            A view rendering error occurred while displaying this panel.
          </p>

          <div className="p-3 rounded-lg bg-[#0A0A0B] border border-[#2A2A2E] text-xs font-mono text-rose-300 break-words">
            {displayDetail}
          </div>

          <div className="pt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: '' })}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F59E0B] hover:bg-[#FBBF24] text-zinc-950 font-bold text-xs uppercase tracking-wider cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Recover View</span>
            </button>
          </div>
        </div>
      </div>
    );
  }
}
