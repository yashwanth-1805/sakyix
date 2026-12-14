import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import AuthShell, { FormField, buttonClass, ghostButtonClass, inputClass } from './AuthShell'
import { MAX_IMAGE_MB, compressImage, saveProfile } from '../dashboard/lib/profile'

const accountTypes = ['Student', 'College Student', 'Mentor', 'Admin'] as const
const levels = ['Undergraduate', 'Postgraduate', 'Doctoral', 'Diploma', 'Other']
const years = ['1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year', 'Graduated']
const countries = ['India', 'United States', 'United Kingdom', 'Canada', 'Australia', 'Other']
const stepNames = ['Account', 'Education', 'Profile']
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

type Values = Record<string, string>

export default function Register({ onRegistered }: { onRegistered: () => void }) {
  const [step, setStep] = useState(0)
  const [v, setV] = useState<Values>({ accountType: 'Student', country: 'India' })
  const [errors, setErrors] = useState<Values>({})
  const [photo, setPhoto] = useState('')
  const [idName, setIdName] = useState('')
  const [agreed, setAgreed] = useState(false)
  const set = (k: string) => (e: { target: { value: string } }) => setV(s => ({ ...s, [k]: e.target.value }))
  const get = (k: string) => (v[k] ?? '').trim()

  function validate(s: number): Values {
    const e: Values = {}
    const need = (k: string, msg: string) => { if (!get(k)) e[k] = msg }
    if (s === 0) {
      need('name', 'Enter your full name.')
      if (!emailOk(get('email'))) e.email = 'Enter a valid email address.'
      if (!/^\d{10}$/.test(get('mobile').replace(/[\s-]/g, ''))) e.mobile = 'Enter a 10-digit mobile number.'
      if ((v.password ?? '').length < 8 || !/\d/.test(v.password ?? '') || !/[A-Za-z]/.test(v.password ?? '')) e.password = 'Use at least 8 characters with letters and numbers.'
      if (v.password !== v.confirm) e.confirm = 'Passwords do not match.'
    }
    if (s === 1) {
      need('state', 'Enter your state.'); need('college', 'Enter your college or university.'); need('level', 'Choose your education level.')
      need('course', 'Enter your course.'); need('department', 'Enter your department.'); need('year', 'Choose your academic year.')
    }
    if (s === 2) {
      if (get('collegeEmail') && !emailOk(get('collegeEmail'))) e.collegeEmail = 'Enter a valid college email.'
      if (!agreed) e.agreed = 'Please accept the Terms and Privacy Policy.'
    }
    return e
  }

  function next() { const e = validate(step); setErrors(e); if (!Object.keys(e).length) setStep(step + 1) }

  async function pickPhoto(file?: File) {
    if (!file) return
    try { setPhoto(await compressImage(file)); setErrors(x => ({ ...x, photo: '' })) } catch (err) { setErrors(x => ({ ...x, photo: err instanceof Error ? err.message : 'Could not use that image.' })) }
  }

  function pickId(file?: File) {
    if (!file) return
    if (file.size > MAX_IMAGE_MB * 1024 * 1024) { setErrors(x => ({ ...x, id: `File must be smaller than ${MAX_IMAGE_MB} MB.` })); return }
    setIdName(file.name); setErrors(x => ({ ...x, id: '' }))
  }

  function submit(e: FormEvent) {
    e.preventDefault()
    const found = validate(2); setErrors(found)
    if (Object.keys(found).length) return
    const filled = ['name', 'email', 'mobile', 'college', 'course', 'department', 'year'].filter(k => get(k)).length + (photo ? 1 : 0) + (get('collegeEmail') || idName ? 1 : 0)
    // The password is deliberately not saved. Real accounts need the backend.
    saveProfile({
      name: get('name'), email: get('email'), mobile: get('mobile'), country: get('country'), state: get('state'),
      college: get('college'), educationLevel: get('level'), course: get('course'), department: get('department'), year: get('year'),
      accountType: v.accountType, role: v.accountType === 'Mentor' ? 'Mentor' : 'Student',
      university: '', semester: '', city: '', bio: '', skills: [], interests: [], careerGoals: [], achievements: [], projects: [],
      completion: Math.round((filled / 10) * 100), ...(photo ? { photo } : {}),
      verification: { collegeEmail: get('collegeEmail'), idFileName: idName, status: get('collegeEmail') || idName ? 'pending' : 'none' },
    })
    onRegistered()
  }

  const text = (k: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) =>
    <FormField label={label} error={errors[k]} htmlFor={`f-${k}`}><input id={`f-${k}`} className={inputClass} value={v[k] ?? ''} onChange={set(k)} {...props} /></FormField>
  const select = (k: string, label: string, options: string[]) =>
    <FormField label={label} error={errors[k]} htmlFor={`f-${k}`}><select id={`f-${k}`} className={inputClass} value={v[k] ?? ''} onChange={set(k)}><option value="">Select</option>{options.map(o => <option key={o}>{o}</option>)}</select></FormField>

  return <AuthShell title="Create your account" subtitle="Join students and mentors from colleges across India and beyond." wide>
    <ol className="mb-7 flex gap-2" aria-label="Progress">
      {stepNames.map((n, i) => <li key={n} className="flex-1" aria-current={i === step ? 'step' : undefined}>
        <div className={`h-1.5 rounded-full ${i <= step ? 'bg-brand' : 'bg-line'}`} />
        <span className={`mt-2 block text-xs font-semibold ${i === step ? 'text-brand' : 'text-muted'}`}>{i + 1}. {n}</span>
      </li>)}
    </ol>
    <form onSubmit={submit} noValidate className="space-y-5">
      {step === 0 && <>
        {text('name', 'Full name', { autoComplete: 'name' })}
        <div className="grid gap-5 sm:grid-cols-2">{text('email', 'Email address', { type: 'email', autoComplete: 'email' })}{text('mobile', 'Mobile number', { type: 'tel', inputMode: 'numeric', placeholder: '10-digit number', autoComplete: 'tel' })}</div>
        <div className="grid gap-5 sm:grid-cols-2">{text('password', 'Password', { type: 'password', autoComplete: 'new-password' })}{text('confirm', 'Confirm password', { type: 'password', autoComplete: 'new-password' })}</div>
        <fieldset><legend className="text-sm font-semibold">Account type</legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">{accountTypes.map(t => {
            const locked = t === 'Admin'
            return <label key={t} className={`flex items-start gap-3 rounded-xl border p-3 text-sm ${v.accountType === t ? 'border-brand bg-brand-soft' : 'border-line'} ${locked ? 'opacity-60' : 'cursor-pointer'}`}>
              <input type="radio" name="accountType" value={t} disabled={locked} checked={v.accountType === t} onChange={set('accountType')} className="mt-1" />
              <span><strong>{t}</strong>{locked && <small className="block text-muted">Created by the SAKYIX team</small>}</span>
            </label>
          })}</div>
        </fieldset>
      </>}
      {step === 1 && <>
        <div className="grid gap-5 sm:grid-cols-2">{select('country', 'Country', countries)}{text('state', 'State')}</div>
        {text('college', 'College or university name')}
        <div className="grid gap-5 sm:grid-cols-2">{select('level', 'Education level', levels)}{select('year', 'Current academic year', years)}</div>
        <div className="grid gap-5 sm:grid-cols-2">{text('course', 'Course', { placeholder: 'e.g. B.E., MBBS' })}{text('department', 'Department', { placeholder: 'e.g. Computer Science' })}</div>
      </>}
      {step === 2 && <>
        <FormField label="Profile photograph (optional)" error={errors.photo}>
          <div className="flex items-center gap-4">
            <div className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-full bg-brand-soft text-xs text-muted">{photo ? <img src={photo} alt="Your profile preview" className="size-full object-cover" /> : 'Photo'}</div>
            <input type="file" accept="image/*" onChange={e => pickPhoto(e.target.files?.[0])} className="text-sm" aria-label="Upload profile photograph" />
          </div>
        </FormField>
        <div className="rounded-xl border border-line p-4">
          <p className="text-sm font-semibold">Verify you are a student (optional now, needed for the Verified badge)</p>
          <div className="mt-4 space-y-4">
            {text('collegeEmail', 'College email', { type: 'email', placeholder: 'you@college.edu' })}
            <FormField label="College ID card (image or PDF)" error={errors.id}>
              <input type="file" accept="image/*,.pdf" onChange={e => pickId(e.target.files?.[0])} className="text-sm" aria-label="Upload college ID" />
              {idName && <p className="mt-1.5 text-xs text-muted">Selected: {idName}. It is reviewed once the backend is connected.</p>}
            </FormField>
          </div>
        </div>
        <label className="flex items-start gap-3 text-sm"><input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} className="mt-1" />
          <span>I agree to the <Link to="/terms" className="font-semibold text-brand">Terms and Conditions</Link> and <Link to="/privacy" className="font-semibold text-brand">Privacy Policy</Link>.</span></label>
        {errors.agreed && <p role="alert" className="-mt-3 text-xs text-accent-red">{errors.agreed}</p>}
      </>}
      <div className="flex gap-3">
        {step > 0 && <button type="button" className={ghostButtonClass} onClick={() => { setErrors({}); setStep(step - 1) }}>Back</button>}
        {step < 2 ? <button type="button" className={buttonClass} onClick={next}>Continue</button> : <button type="submit" className={buttonClass}>Create account</button>}
      </div>
    </form>
    <p className="mt-6 text-center text-sm text-muted">Already have an account? <Link to="/" className="font-semibold text-brand">Sign in</Link></p>
  </AuthShell>
}
