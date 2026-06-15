import React from 'react';
import { Link } from 'react-router-dom';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center pt-20 px-4">
          <div className="glass p-8 rounded-2xl max-w-lg text-center">
            <h1 className="text-4xl font-bold text-red-500 mb-4">Oops! Something went wrong.</h1>
            <p className="text-gray-300 mb-6 text-sm bg-black/30 p-4 rounded-lg text-left overflow-auto">
              {this.state.error && this.state.error.toString()}
            </p>
            <button 
              onClick={() => { this.setState({ hasError: false }); window.location.href = '/'; }}
              className="btn-primary"
            >
              Return Home
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
