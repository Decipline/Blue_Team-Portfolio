import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(err, info) {
    console.error("Portfolio error:", err, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-ink-950 px-6 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-mint-400">error</p>
          <h1 className="mt-3 text-2xl font-bold text-white">Something went wrong</h1>
          <p className="mt-2 max-w-sm text-sm text-slate-400">
            An unexpected error occurred. Please refresh the page or head back home.
          </p>
          <a
            href="#top"
            onClick={() => this.setState({ hasError: false })}
            className="mt-6 rounded-md bg-mint-400 px-6 py-2.5 text-sm font-semibold text-ink-950"
          >
            Back to portfolio
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}
