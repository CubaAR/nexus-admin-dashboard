import { Component } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { isRouteErrorResponse, useNavigate, useRouteError } from 'react-router-dom';

function getErrorDescription(error) {
  if (isRouteErrorResponse(error)) {
    return error.statusText || `Request failed with status ${error.status}.`;
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return 'An unexpected runtime error occurred while rendering this view.';
}

function ErrorFallbackCard({ error, onGoHome }) {
  const message = getErrorDescription(error);
  return (
    <div className="page-content">
      <section className="placeholder-panel" role="alert" aria-live="assertive">
        <div className="placeholder-orbit" aria-hidden="true">
          <AlertTriangle size={24} />
        </div>
        <h2>Something went wrong</h2>
        <p>{message}</p>
        <div className="orders-toolbar-actions">
          <button type="button" className="orders-clear-button" onClick={onGoHome}>
            Go to Overview
          </button>
          <button
            type="button"
            className="orders-export-button"
            onClick={() => window.location.reload()}
          >
            <RotateCcw size={14} />
            Reload page
          </button>
        </div>
      </section>
    </div>
  );
}

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('Unhandled application error:', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <ErrorFallbackCard
          error={this.state.error}
          onGoHome={() => {
            this.setState({ error: null });
            window.location.assign('/overview');
          }}
        />
      );
    }
    return this.props.children;
  }
}

export function RouteErrorFallback() {
  const error = useRouteError();
  const navigate = useNavigate();
  return (
    <ErrorFallbackCard error={error} onGoHome={() => navigate('/overview', { replace: true })} />
  );
}
