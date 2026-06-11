import { Component } from 'react';
import { Link } from 'react-router-dom';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
          <p className="font-display text-2xl text-ink">Something went wrong</p>
          <p className="max-w-sm text-ink-muted">
            An unexpected error occurred. Try refreshing the page.
          </p>
          <Link
            to="/"
            className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white"
            onClick={() => this.setState({ hasError: false })}
          >
            Go home
          </Link>
        </div>
      );
    }

    return this.props.children;
  }
}
