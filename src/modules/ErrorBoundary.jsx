import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // You could log to an external service here
    // console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
          <div className="max-w-lg w-full bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-red-600 mb-2">Something went wrong</h2>
            <p className="text-sm text-gray-700 mb-4">The UI failed to render. Try reloading the page or returning to the dashboard.</p>
            {this.state.error && (
              <pre className="text-xs bg-gray-50 p-3 rounded border overflow-auto max-h-48">{String(this.state.error)}</pre>
            )}
            <div className="mt-4 flex gap-2">
              <button onClick={() => window.location.reload()} className="px-3 py-2 bg-rose-600 text-white rounded hover:bg-rose-700">Reload</button>
              {this.props.fallbackAction && (
                <button onClick={this.props.fallbackAction} className="px-3 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300">Go Back</button>
              )}
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;