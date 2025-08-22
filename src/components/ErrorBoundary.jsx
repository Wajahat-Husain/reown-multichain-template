import React from 'react';
import { APP_CONFIG } from '@constants';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: null,
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error,
      errorId: Date.now().toString(36) + Math.random().toString(36).substr(2),
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);

    this.setState({
      errorInfo,
    });

    // Log error to console for debugging
    console.group('🚨 Error Boundary Report');
    console.error('Error:', error);
    console.error('Error Info:', errorInfo);
    console.error('Error ID:', this.state.errorId);
    console.error('Component Stack:', errorInfo.componentStack);
    console.groupEnd();

    // In a production app, you might want to send this to an error reporting service
    // this.logErrorToService(error, errorInfo)
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  handleReportError = () => {
    const { error, errorInfo, errorId } = this.state;
    const errorReport = {
      errorId,
      message: error?.message || 'Unknown error',
      stack: error?.stack,
      componentStack: errorInfo?.componentStack,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href,
    };

    // Copy error report to clipboard
    navigator.clipboard
      .writeText(JSON.stringify(errorReport, null, 2))
      .then(() => {
        alert('Error report copied to clipboard. Please send this to support.');
      })
      .catch(() => {
        console.log('Error Report:', errorReport);
        alert(
          'Error report logged to console. Please check console and contact support.'
        );
      });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className='error-boundary'>
          <div className='error-boundary-content'>
            <div className='error-boundary-header'>
              <div className='error-boundary-icon'>🚨</div>
              <h1 className='error-boundary-title'>Something went wrong</h1>
              <p className='error-boundary-subtitle'>
                We're sorry, but something unexpected happened. Our team has
                been notified.
              </p>
            </div>

            <div className='error-boundary-details'>
              <div className='error-boundary-info'>
                <p>
                  <strong>Error ID:</strong> {this.state.errorId}
                </p>
                <p>
                  <strong>Time:</strong> {new Date().toLocaleString()}
                </p>
                <p>
                  <strong>App Version:</strong> {APP_CONFIG.VERSION}
                </p>
              </div>

              {this.state.error && (
                <details className='error-boundary-stack'>
                  <summary>Error Details</summary>
                  <div className='error-boundary-error'>
                    <strong>Message:</strong>
                    <pre>{this.state.error.toString()}</pre>

                    {this.state.error.stack && (
                      <>
                        <strong>Stack Trace:</strong>
                        <pre>{this.state.error.stack}</pre>
                      </>
                    )}
                  </div>
                </details>
              )}
            </div>

            <div className='error-boundary-actions'>
              <button
                onClick={this.handleReload}
                className='btn-primary'
                aria-label='Reload the page'
              >
                🔄 Reload Page
              </button>

              <button
                onClick={this.handleGoHome}
                className='btn-secondary'
                aria-label='Go to home page'
              >
                🏠 Go Home
              </button>

              <button
                onClick={this.handleReportError}
                className='btn-warning'
                aria-label='Report this error'
              >
                📧 Report Error
              </button>
            </div>

            <div className='error-boundary-help'>
              <p>
                If this problem persists, please contact our support team at{' '}
                <a href={`mailto:${APP_CONFIG.SUPPORT_EMAIL}`}>
                  {APP_CONFIG.SUPPORT_EMAIL}
                </a>
              </p>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
