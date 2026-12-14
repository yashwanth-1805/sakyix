import { CheckCircle2, X } from "lucide-react"
import { type ReactNode, useEffect } from "react"

export function Avatar({ name, src, large = false }: { name: string; src?: string; large?: boolean }) {
  return src
    ? <img className={`ui-avatar photo ${large ? "large" : ""}`} src={src} alt={`${name} profile`} />
    : <span className={`ui-avatar ${large ? "large" : ""}`} aria-label={`${name} avatar`}>{name.split(" ").map(x => x[0]).slice(0,2).join("")}</span>
}

export function PageHeader({ eyebrow, title, description, actions }: { eyebrow?: string; title: string; description: string; actions?: ReactNode }) {
  return <header className="page-header">
    <div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1><p>{description}</p></div>
    {actions && <div className="page-actions">{actions}</div>}
  </header>
}

export function Verified({ mentor = false }: { mentor?: boolean }) {
  return <span className="verified"><CheckCircle2 />{mentor ? "Verified Mentor" : "Verified"}</span>
}

export function Tabs({ items, active, onChange }: { items: string[]; active: string; onChange: (value: string) => void }) {
  return <div className="ui-tabs" role="tablist">{items.map(item =>
    <button role="tab" aria-selected={active === item} className={active === item ? "active" : ""} onClick={() => onChange(item)} key={item}>{item}</button>
  )}</div>
}

export function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    document.addEventListener("keydown", key)
    return () => document.removeEventListener("keydown", key)
  }, [onClose])
  return <div className="modal-backdrop" role="presentation" onMouseDown={e => e.currentTarget === e.target && onClose()}>
    <section className="ui-modal" role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal-head"><h2>{title}</h2><button className="icon-btn" onClick={onClose} aria-label="Close"><X /></button></div>
      {children}
    </section>
  </div>
}

export function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => { const id = setTimeout(onDone, 2600); return () => clearTimeout(id) }, [onDone])
  return <div className="ui-toast" role="status"><CheckCircle2 />{message}</div>
}

export function Empty({ label }: { label: string }) {
  return <div className="empty-state"><strong>{label}</strong><span>Try changing your filters or check back later.</span></div>
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="ui-field"><span>{label}</span>{children}</label>
}

export function CardListSkeleton() {
  return <div className="feature-grid">{Array.from({length:6}).map((_,i)=><div className="skeleton feature-skeleton" key={i}/>)}</div>
}
