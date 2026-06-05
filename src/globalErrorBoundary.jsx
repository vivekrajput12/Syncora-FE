import React from "react";

class GlobalErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Global Error Boundary Caught:", error, errorInfo);

    // OPTIONAL: send to monitoring tool like Sentry / LogRocket / Datadog
    // logErrorToService(error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 24 }}>
          <h2>Unexpected error occurred 😔</h2>
          <p>Please try again later.</p>
          <button onClick={this.handleReset}>Reload</button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default GlobalErrorBoundary;
