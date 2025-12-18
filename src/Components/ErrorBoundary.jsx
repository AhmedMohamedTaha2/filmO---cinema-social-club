import React from "react";
import { motion } from "framer-motion";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorCount: 0 };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Log error to error reporting service in production
    console.error("ErrorBoundary caught an error:", error);
    console.error("Error info:", errorInfo);
    console.error("Error stack:", error?.stack);
    console.error("Error message:", error?.message);
    
    // Prevent infinite loops by tracking error count
    this.setState((prevState) => ({
      errorCount: (prevState.errorCount || 0) + 1,
    }));

    // If too many errors, just reload
    if ((this.state.errorCount || 0) > 2) {
      setTimeout(() => {
        window.location.href = "/";
      }, 1000);
    }
  }

  resetError = () => {
    this.setState({ hasError: false, error: null, errorCount: 0 });
    // Use window.location to avoid React Router issues
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-8 max-w-md w-full text-center"
          >
            <h1 className="text-3xl font-black text-red-400 mb-4">
              Something went wrong
            </h1>
            <p className="text-slate-300 mb-6">
              We're sorry, but something unexpected happened. Please try
              refreshing the page.
            </p>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-sky-600 hover:bg-sky-500 text-white font-semibold rounded-xl transition-colors"
              >
                Refresh Page
              </button>
              <button
                onClick={this.resetError}
                className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-xl transition-colors"
              >
                Go to Home
              </button>
            </div>
          </motion.div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
