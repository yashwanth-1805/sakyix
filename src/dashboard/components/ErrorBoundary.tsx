import { Component, type ErrorInfo, type ReactNode } from "react"

type Props = { children: ReactNode; resetKey?: string }
type State = { failed: boolean }

/** Shows a friendly message instead of a blank page when a screen crashes. */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false }
  static getDerivedStateFromError(): State { return { failed: true } }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error("SAKYIX screen error:", error, info.componentStack) }
  componentDidUpdate(previous: Props) {
    if (this.state.failed && previous.resetKey !== this.props.resetKey) this.setState({ failed: false })
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="empty-state" role="alert" style={{ margin: "48px auto", maxWidth: 480 }}>
        <strong>Something went wrong on this page</strong>
        <span>Your data is safe. Try again, or go back to the dashboard.</span>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 12 }}>
          <button className="button secondary" onClick={() => this.setState({ failed: false })}>Try again</button>
          <a className="button primary" href={import.meta.env.BASE_URL + "app"}>Back to dashboard</a>
        </div>
      </div>
    )
  }
}
