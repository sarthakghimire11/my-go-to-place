import { Component } from 'react';

/** A crashing screen shows a recovery card instead of a blank page. */
export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidUpdate(previous) {
    if (previous.resetKey !== this.props.resetKey && this.state.failed) this.setState({ failed: false });
  }

  componentDidCatch(error) {
    console.error(error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="card mx-auto my-16 max-w-md p-8 text-center">
        <h2 className="text-3xl text-gold">Something broke on this screen</h2>
        <p className="mt-2 text-sm text-cream/60">Your sign-up details are kept. Try again or reload.</p>
        <div className="mt-5 flex justify-center gap-3">
          <button type="button" className="btn-gold" onClick={() => this.setState({ failed: false })}>Try again</button>
          <button type="button" className="btn-ghost" onClick={() => window.location.reload()}>Reload</button>
        </div>
      </div>
    );
  }
}
