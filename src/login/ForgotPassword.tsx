import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import AuthShell, { FormField, buttonClass, inputClass } from './AuthShell'

export default function ForgotPassword() {
  const [sent, setSent] = useState(false)
  function submit(e: FormEvent) { e.preventDefault(); setSent(true) }
  return <AuthShell title="Reset your password" subtitle="Enter the email you used to sign up and we will send you a reset link.">
    {sent
      ? <p role="status" className="rounded-xl bg-brand-soft p-4 text-sm text-ink">If an account exists for that email, a reset link will be sent. (Email sending is switched on once the backend is connected.)</p>
      : <form onSubmit={submit} className="space-y-5">
          <FormField label="Email" htmlFor="reset-email"><input id="reset-email" type="email" required placeholder="you@university.edu" className={inputClass} /></FormField>
          <button type="submit" className={buttonClass}>Send reset link</button>
        </form>}
    <p className="mt-6 text-center text-sm text-muted"><Link to="/" className="font-semibold text-brand">Back to sign in</Link></p>
  </AuthShell>
}
