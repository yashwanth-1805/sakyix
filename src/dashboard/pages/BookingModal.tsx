import { useEffect, useRef, useState, type FormEvent } from "react"
import { CheckCircle2, CreditCard, Landmark, Smartphone } from "lucide-react"
import { Field, Modal } from "../components/PageKit"
import { usePersistentState } from "../hooks"
import { daysFromToday, isoDate } from "../lib/dates"

// DEMO PAYMENT: no money moves and nothing is sent anywhere. Replace the `pay()` step with a real
// gateway (for example Razorpay or Cashfree) once the backend can create and verify orders.
const PRICES = { "30 minutes": 299, "60 minutes": 499 } as const
type Duration = keyof typeof PRICES
const METHODS = ["UPI", "Card", "Net banking"] as const
type Method = (typeof METHODS)[number]
type Receipt = { id: string; mentor: string; date: string; time: string; duration: string; amount: number; method: Method; paidAt: string }
const methodIcon = { UPI: Smartphone, Card: CreditCard, "Net banking": Landmark } as const

export const BookingModal = ({ name, onClose, onDone }: { name: string; onClose: () => void; onDone: () => void }) => {
  const [step, setStep] = useState<"details" | "payment" | "paid">("details")
  const [details, setDetails] = useState({ date: "", time: "", duration: "30 minutes" as Duration, topic: "" })
  const [method, setMethod] = useState<Method>("UPI")
  const [upi, setUpi] = useState("")
  const [bank, setBank] = useState("")
  const [error, setError] = useState("")
  const [processing, setProcessing] = useState(false)
  const [receipt, setReceipt] = useState<Receipt | null>(null)
  const [, setHistory] = usePersistentState<Receipt[]>("payments", [])
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const amount = PRICES[details.duration]
  const rupees = `₹${amount}`

  function toPayment(e: FormEvent) { e.preventDefault(); setStep("payment") }

  function pay(e: FormEvent) {
    e.preventDefault()
    if (method === "UPI" && !/^[\w.-]+@[\w.-]+$/.test(upi.trim())) { setError("Enter a UPI ID like name@bank (any sample ID works in this demo)."); return }
    if (method === "Net banking" && !bank) { setError("Choose a bank."); return }
    setError(""); setProcessing(true)
    timer.current = window.setTimeout(() => {
      const next: Receipt = { id: `SKX-${Date.now().toString(36).toUpperCase()}`, mentor: name, date: details.date, time: details.time, duration: details.duration, amount, method, paidAt: new Date().toISOString() }
      setHistory((h) => [next, ...h].slice(0, 20))
      setReceipt(next); setProcessing(false); setStep("paid")
    }, 1400)
  }

  const demoNote = <p style={{ margin: 0, padding: "10px 12px", borderRadius: 10, background: "#EDF2FF", fontSize: 13 }}>Demo payment. No money is charged and nothing is sent to a bank. Please do not enter real card or bank details.</p>

  return <Modal title={step === "paid" ? "Booking confirmed" : `Book a session with ${name}`} onClose={onClose}>
    {step === "details" && <form className="ui-form" onSubmit={toPayment}>
      <Field label="Date"><input type="date" required min={isoDate(daysFromToday(0))} value={details.date} onChange={(e) => setDetails((d) => ({ ...d, date: e.target.value }))} /></Field>
      <Field label="Time"><input type="time" required value={details.time} onChange={(e) => setDetails((d) => ({ ...d, time: e.target.value }))} /></Field>
      <Field label="Duration"><select value={details.duration} onChange={(e) => setDetails((d) => ({ ...d, duration: e.target.value as Duration }))}>{(Object.keys(PRICES) as Duration[]).map((k) => <option key={k} value={k}>{k} · ₹{PRICES[k]}</option>)}</select></Field>
      <Field label="Topic"><textarea rows={4} required placeholder="What would you like guidance on?" value={details.topic} onChange={(e) => setDetails((d) => ({ ...d, topic: e.target.value }))} /></Field>
      <button className="button primary">Continue to payment · {rupees}</button>
    </form>}
    {step === "payment" && <form className="ui-form" onSubmit={pay}>
      <div className="card" style={{ padding: 14 }}>
        <strong>{name}</strong>
        <p style={{ margin: "4px 0 0", fontSize: 13 }}>{details.date} at {details.time} · {details.duration}</p>
        <p style={{ margin: "8px 0 0", fontWeight: 700 }}>Amount to pay: {rupees}</p>
      </div>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ fontWeight: 600, marginBottom: 8 }}>Payment method</legend>
        <div style={{ display: "grid", gap: 8 }}>{METHODS.map((m) => { const Icon = methodIcon[m]; return <label key={m} style={{ display: "flex", gap: 10, alignItems: "center", padding: 12, border: `1px solid ${method === m ? "#1F5BFF" : "#DAE2F0"}`, borderRadius: 10, cursor: "pointer" }}>
          <input type="radio" name="method" checked={method === m} onChange={() => { setMethod(m); setError("") }} /><Icon size={18} aria-hidden="true" />{m}</label> })}</div>
      </fieldset>
      {method === "UPI" && <Field label="UPI ID"><input value={upi} onChange={(e) => setUpi(e.target.value)} placeholder="name@bank" autoComplete="off" /></Field>}
      {method === "Net banking" && <Field label="Bank"><select value={bank} onChange={(e) => setBank(e.target.value)}><option value="">Select a bank</option>{["State Bank of India", "HDFC Bank", "ICICI Bank", "Axis Bank", "Canara Bank"].map((b) => <option key={b}>{b}</option>)}</select></Field>}
      {method === "Card" && <p style={{ margin: 0, fontSize: 13 }}>A secure card form will open here once a payment gateway is connected.</p>}
      {demoNote}
      {error && <p role="alert" style={{ color: "#c4232b", margin: 0 }}>{error}</p>}
      <div style={{ display: "flex", gap: 10 }}>
        <button type="button" className="button secondary" disabled={processing} onClick={() => setStep("details")}>Back</button>
        <button className="button primary" disabled={processing}>{processing ? "Processing…" : `Pay ${rupees} (demo)`}</button>
      </div>
    </form>}
    {step === "paid" && receipt && <div className="ui-form" role="status">
      <div style={{ textAlign: "center" }}><CheckCircle2 size={40} color="#16A34A" aria-hidden="true" /><h3 style={{ margin: "8px 0 0" }}>Payment successful (demo)</h3></div>
      <div className="card" style={{ padding: 14, fontSize: 14, display: "grid", gap: 6 }}>
        <span>Receipt: <strong>{receipt.id}</strong></span>
        <span>Mentor: <strong>{receipt.mentor}</strong></span>
        <span>When: <strong>{receipt.date} at {receipt.time}</strong> · {receipt.duration}</span>
        <span>Paid: <strong>₹{receipt.amount}</strong> via {receipt.method}</span>
      </div>
      {demoNote}
      <button className="button primary" onClick={onDone}>Done</button>
    </div>}
  </Modal>
}
