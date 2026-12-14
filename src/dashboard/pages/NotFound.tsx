import { Link } from "react-router-dom"

export default function NotFound() {
  return (
    <div className="empty-state" style={{ margin: "48px auto", maxWidth: 480 }}>
      <strong>Page not found</strong>
      <span>The page you are looking for does not exist or has moved.</span>
      <Link className="button primary" to="/app" style={{ marginTop: 12 }}>Back to dashboard</Link>
    </div>
  )
}
