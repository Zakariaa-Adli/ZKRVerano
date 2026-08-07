import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { children: ReactNode };
type State = { error: Error | null; info: ErrorInfo | null };

/**
 * A real error boundary — not a fake fallback screen. If any component in
 * the tree throws during render, this shows the ACTUAL error message and
 * component stack instead of leaving a silent black page. This is the
 * single highest-value thing we can ship for a "black page with no
 * console errors visible" report: whatever crashes next, this makes it
 * visible immediately, in this app, without needing devtools.
 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null, info: null };

  static getDerivedStateFromError(error: Error) {
    return { error, info: null };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.setState({ error, info });
    // eslint-disable-next-line no-console
    console.error("ZKR VERANO crashed:", error, info.componentStack);
  }

  render() {
    const { error, info } = this.state;
    if (!error) return this.props.children;

    return (
      <div
        style={{
          minHeight: "100svh",
          background: "#0b0710",
          color: "#fdf5ee",
          fontFamily: "monospace",
          padding: "2rem",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        <p style={{ color: "#ff6b35", fontSize: "0.75rem", letterSpacing: "0.2em" }}>
          ZKR VERANO — RENDER ERROR
        </p>
        <p style={{ fontSize: "1rem", maxWidth: "60ch" }}>{error.message}</p>
        <pre
          style={{
            fontSize: "0.75rem",
            opacity: 0.7,
            whiteSpace: "pre-wrap",
            maxWidth: "80ch",
            overflowX: "auto",
          }}
        >
          {error.stack}
        </pre>
        {info?.componentStack && (
          <>
            <p style={{ fontSize: "0.7rem", letterSpacing: "0.15em", opacity: 0.5, marginTop: "1rem" }}>
              COMPONENT STACK
            </p>
            <pre style={{ fontSize: "0.7rem", opacity: 0.6, whiteSpace: "pre-wrap" }}>
              {info.componentStack}
            </pre>
          </>
        )}
      </div>
    );
  }
}
