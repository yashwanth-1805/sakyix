import { useEffect, useId, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Link } from 'react-router-dom'

const logoUrl = `${import.meta.env.BASE_URL}sakyix-logo.png`
const logoCutout = ''
const tagline = 'Connect Students. Share Knowledge. Build Futures.'
const sessionKey = 'sakyix.intro.played'
const wordmark = 'SAKYIX'

function Icon({ name, size = 18 }: { name: 'arrow' | 'eye' | 'hide' | 'mail' | 'lock' | 'check' | 'google'; size?: number }) {
  const paths: Record<typeof name, ReactNode> = {
    arrow: <><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></>,
    eye: <><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/></>,
    hide: <><path d="m3 3 18 18M9.2 6.4A10.8 10.8 0 0 1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3 3.4M6.4 7.5A17 17 0 0 0 2 12s3.6 6 10 6a11 11 0 0 0 4-.8"/><path d="M10 10a2.8 2.8 0 0 0 4 4"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    google: <><path d="M20.5 12.2A8.5 8.5 0 1 1 18 6"/><path d="M12 12h8.5"/></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

const stars = [[6, 20], [11, 53], [16, 32], [19, 68], [21, 17], [25, 43], [28, 27], [33, 65], [38, 12], [39, 49], [43, 32], [47, 73], [52, 22], [54, 55], [58, 36], [63, 12], [66, 68], [70, 49], [74, 27], [77, 60], [81, 15], [85, 37], [88, 71], [92, 23], [95, 48], [10, 84], [35, 87], [68, 90], [90, 82]]

function Space() {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
    <svg className="absolute bottom-0 h-[47%] w-full" viewBox="0 0 1440 420" preserveAspectRatio="none">
      <defs>
        <linearGradient id="intro-grid" x2="0%" y2="100%">
          <stop stopColor="#1F5BFF" stopOpacity="0" />
          <stop offset=".45" stopColor="#1F5BFF" stopOpacity=".07" />
          <stop offset="1" stopColor="#1F5BFF" stopOpacity=".13" />
        </linearGradient>
      </defs>
      <g stroke="url(#intro-grid)" strokeWidth="1" fill="none">
        {Array.from({ length: 27 }, (_, i) => <path key={i} d={`M720 0 ${720 + (i - 13) * 142} 420`} />)}
        {[65, 82, 102, 125, 153, 185, 223, 268, 322, 386].map(y => <path key={y} d={`M0 ${y}h1440`} />)}
      </g>
    </svg>
    <div className="absolute inset-0 bg-[linear-gradient(0deg,#F6F8FC_0%,transparent_29%)]" />
    {stars.map(([x, y], i) => <i key={i} className="absolute rounded-full bg-brand motion-safe:animate-[drift_3s_ease-in-out_infinite_alternate]" style={{ left: `${x}%`, top: `${y}%`, width: i % 5 === 0 ? 3 : 2, height: i % 5 === 0 ? 3 : 2, opacity: .16 + (i % 5) * .07, animationDelay: `${-(i % 9) * .31}s` }} />)}
  </div>
}

function Orbit() {
  const id = useId()
  return <svg aria-hidden="true" className="absolute inset-0 size-full overflow-visible" viewBox="0 0 420 300" fill="none">
    <defs>
      <linearGradient id={`${id}-orbit`} x1="0%" y1="100%" x2="100%" y2="0%"><stop stopColor="#1F5BFF" stopOpacity=".10"/><stop offset=".5" stopColor="#1F5BFF" stopOpacity=".24"/><stop offset="1" stopColor="#1F5BFF" stopOpacity=".10"/></linearGradient>
    </defs>
    <g stroke={`url(#${id}-orbit)`}>
      <circle cx="210" cy="150" r="133" strokeDasharray="1 6" />
      <circle cx="210" cy="150" r="111" />
      <circle cx="210" cy="150" r="91" />
      <ellipse cx="210" cy="150" rx="179" ry="65" transform="rotate(-21 210 150)" />
      <path d="M210 3v24m0 246v24M63 150h24m246 0h24" />
    </g>
    <g fill="#1F5BFF" opacity=".45"><circle cx="89" cy="197" r="3"/><circle cx="318" cy="124" r="2"/><circle cx="175" cy="45" r="2"/></g>
    <circle cx="338" cy="77" r="4" fill="#F5B301" /><circle cx="338" cy="77" r="8" stroke="#F5B301" strokeOpacity=".35" />
  </svg>
}

function Brand({ image, variant, missing }: { image: boolean; variant: 'header' | 'card' | 'hero' | 'intro'; missing: () => void }) {
  const sizes = { header: 'size-9', card: 'size-15', hero: 'size-[175px]', intro: 'size-[min(260px,69vw)]' }
  if (image) return <img src={logoUrl} onError={missing} alt={variant === 'header' ? '' : 'SAKYIX'} className={`${sizes[variant]} ${logoCutout} relative shrink-0 object-contain`} />
  if (variant === 'hero' || variant === 'intro') return <div className={`${sizes[variant]} relative grid shrink-0 place-items-center`} aria-label="SAKYIX">
    <span className="absolute h-px w-12 -translate-y-9 bg-gold" />
    <span className={`font-brand font-semibold ${variant === 'intro' ? 'text-[clamp(26px,7vw,46px)]' : 'text-[31px]'} tracking-[.20em] [text-indent:.20em]`}>SAKYIX</span>
    <span className="absolute h-px w-12 translate-y-9 bg-brand" />
  </div>
  return <div className={`${sizes[variant]} grid shrink-0 place-items-center rounded-[27%] bg-brand-soft font-brand font-semibold tracking-tight text-brand ${variant === 'card' ? 'text-xl' : 'text-sm'}`} aria-hidden="true">S</div>
}

function Intro({ image, missing }: { image: boolean; missing: () => void }) {
  return <section aria-label="SAKYIX intro" className="fixed inset-0 z-20 isolate overflow-hidden bg-page animate-[outro_3.5s_linear_both]">
    <Space />
    <div className="absolute inset-x-0 top-[max(1.4rem,env(safe-area-inset-top))] flex justify-between px-6 sm:px-12">
      <div className="flex items-center gap-2 text-sm font-semibold tracking-[.23em]"><i className="size-1.5 rounded-full bg-accent-red" /> SAKYIX</div>
    </div>
    <div className="absolute inset-0 flex flex-col items-center justify-center px-5 pb-10 text-center">
      <div className="relative grid place-items-center [perspective:1000px]">
        <div className="absolute inset-[-34%] motion-safe:animate-[appear_.8s_.15s_both]"><Orbit /></div>
        <div className="relative grid place-items-center motion-safe:animate-[logo-flight_3.5s_both] [transform-style:preserve-3d]">
          <div className="absolute inset-[10%] -z-10 bg-[radial-gradient(ellipse_at_30%_44%,#E5202B17,transparent_66%),radial-gradient(ellipse_at_75%_57%,#1F5BFF22,transparent_71%)] blur-2xl" />
          <Brand image={image} variant="intro" missing={missing} />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-full [mask-image:radial-gradient(ellipse,black_12%,transparent_70%)] motion-reduce:hidden">
            <div className="absolute inset-y-0 left-1/2 w-1/4 skew-x-[-24deg] bg-gradient-to-r from-transparent via-white/70 to-transparent mix-blend-screen animate-[sweep_3.5s_both]" />
          </div>
        </div>
        {image && <img src={logoUrl} alt="" aria-hidden="true" className={`${logoCutout} pointer-events-none absolute inset-0 size-full object-contain opacity-0 [clip-path:polygon(70.7%_35.1%,77%_39.8%,87.1%_28.4%,92%_36%,93%_14.4%,73.2%_23.3%,83%_23.8%)] motion-safe:animate-[arrow-launch_3.5s_both]`} />}
        <div aria-hidden="true" className={`absolute ${image ? 'left-[61%] top-[23%]' : 'left-[56%] top-[36%]'} h-px w-20 origin-right -rotate-[35deg] bg-gradient-to-r from-transparent to-gold opacity-0 shadow-[0_0_8px_#F5B30180] motion-safe:animate-[streak_3.5s_both]`}>
          <div className="absolute -right-1 -top-0.5 size-[5px] rounded-full bg-gold" />
        </div>
      </div>
      <h1 aria-label="SAKYIX" className="relative mt-1 whitespace-nowrap font-brand text-[clamp(38px,9vw,76px)] leading-none font-bold tracking-[.24em] [text-indent:.24em]">
        {Array.from(wordmark, (letter, i) => <span key={letter} aria-hidden="true" className="inline-block motion-safe:animate-[letter-in_.4s_both]" style={{ animationDelay: `${1.78 + i * .085}s` }}>{letter}</span>)}
      </h1>
      <p className="relative mt-5 max-w-[calc(100vw-2.5rem)] text-sm text-muted sm:text-base motion-safe:animate-[appear_.48s_2.36s_both]">{tagline}</p>
    </div>
    <div className="absolute inset-x-0 bottom-[max(1.4rem,env(safe-area-inset-bottom))] flex items-end justify-between gap-6 px-6 sm:px-12">
      <div aria-hidden="true" className="mb-2 flex w-[min(32vw,160px)] flex-col gap-2.5">
        <span className="text-xs tracking-[.2em] text-muted">INTRO SEQUENCE</span><div className="h-px w-full bg-line-strong"><div className="h-full origin-left bg-brand motion-safe:animate-[progress_3.5s_linear_both]" /></div>
      </div>
    </div>
  </section>
}

function hasPlayed() {
  try { return sessionStorage.getItem(sessionKey) === '1' } catch { return false }
}

export default function LoginPage({ onSignIn }: { onSignIn?: (remember: boolean) => void }) {
  const [intro, setIntro] = useState(() => !hasPlayed())
  const [image, setImage] = useState(true)
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [googleNote, setGoogleNote] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!intro) return
    try { sessionStorage.setItem(sessionKey, '1') } catch { /* Still plays once for this mount. */ }
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => setIntro(false), reduced ? 1550 : 3500)
    return () => window.clearTimeout(timer)
  }, [intro])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (onSignIn) { onSignIn(new FormData(event.currentTarget).get('remember') === 'on'); return }
    setSubmitted(true)
  }

  const missing = () => setImage(false)

  return <div className="relative isolate min-h-svh bg-page text-ink">
    <div inert={intro} className="relative mx-auto flex min-h-svh max-w-[1600px] flex-col px-5 sm:px-10 lg:px-[5.55%]">
      <header className="flex min-h-[77px] items-center justify-between gap-3 border-b border-line sm:min-h-[88px]">
        <div className="flex items-center gap-3">
          <Brand image={image} missing={missing} variant="header" />
          <span className="font-brand text-base font-bold tracking-[.23em]">SAKYIX</span>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold tracking-[.12em] text-muted"><span className="size-1.5 rounded-full bg-accent-red" /> <span>CAMPUS NETWORK</span></div>
      </header>
      <main className="mx-auto grid w-full max-w-[1140px] flex-1 content-center items-center gap-10 py-8 sm:py-12 lg:grid-cols-[1fr_440px] lg:gap-16 xl:gap-24">
        <section className="hidden min-w-0 lg:block" aria-labelledby="network-title">
          <div className="relative -mt-6 mb-3 grid aspect-[420/265] max-w-[435px] place-items-center">
            <Orbit />
            <Brand image={image} missing={missing} variant="hero" />
          </div>
          <p className="mb-4 flex items-center gap-3 text-sm font-semibold tracking-[.20em] text-muted uppercase"><span className="h-0.5 w-7 bg-gold" /> The student network</p>
          <h2 id="network-title" className="font-brand text-[clamp(46px,5.1vw,77px)] leading-[1.02] font-bold tracking-[-.065em]">Better<br /><span className="text-brand">together.</span></h2>
          <p className="mt-5 text-base leading-relaxed text-muted">{tagline}</p>
        </section>
        <section aria-labelledby="login-title" className="mx-auto w-full max-w-[440px] rounded-[25px] border border-line bg-white p-6 shadow-[0_16px_48px_#0B1B3F0D] sm:p-9">
          <div className="mb-6 flex items-center justify-between gap-3">
            <Brand image={image} variant="card" missing={missing} />
            <span className="rounded-full bg-brand-soft px-3 py-1.5 text-xs font-semibold tracking-[.12em] text-ink uppercase">Student access</span>
          </div>
          <h1 id="login-title" ref={heading} tabIndex={-1} className="font-brand text-[clamp(29px,5vw,38px)] leading-tight font-bold tracking-[-.045em] outline-none">Welcome back.</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">Sign in to reconnect with your campus.</p>
          <form className="mt-7 space-y-5" onSubmit={submit} onChange={() => submitted && setSubmitted(false)}>
            <label className="block text-sm font-semibold">Student email
              <span className="relative mt-2 block">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-subtle"><Icon name="mail" /></span>
                <input type="email" autoComplete="username" placeholder="you@university.edu" required className="h-12 w-full rounded-xl border border-field bg-white pr-3 pl-11 text-sm outline-offset-[-1px] placeholder:text-subtle focus:border-brand focus-visible:outline-brand" />
              </span>
            </label>
            <div>
              <label htmlFor="password" className="text-sm font-semibold">Password</label>
              <div className="relative mt-2">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-subtle"><Icon name="lock" /></span>
                <input id="password" type={passwordVisible ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your password" required className="h-12 w-full rounded-xl border border-field bg-white pr-13 pl-11 text-sm outline-offset-[-1px] placeholder:text-subtle focus:border-brand focus-visible:outline-brand" />
                <button type="button" className="absolute top-0 right-0 grid size-12 cursor-pointer place-items-center rounded-xl text-subtle hover:text-brand" aria-label={passwordVisible ? 'Hide password' : 'Show password'} onClick={() => setPasswordVisible(state => !state)}><Icon name={passwordVisible ? 'hide' : 'eye'} /></button>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 text-sm">
              <label className="flex cursor-pointer items-center gap-2 text-muted"><input type="checkbox" name="remember" className="size-4 accent-brand" /> Remember me</label>
              <Link to="/forgot-password" className="font-semibold text-brand hover:text-brand-dark">Forgot password?</Link>
            </div>
            <button type="submit" className="flex h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-brand px-4 text-sm font-bold text-white hover:bg-brand-dark focus-visible:outline-brand">Sign in <Icon name="arrow" size={17} /></button>
            {submitted && <p role="status" className="flex items-start gap-2 text-sm text-muted"><span className="shrink-0 text-brand"><Icon name="check" size={17} /></span> Preview complete. No credentials were sent or saved.</p>}
            <div className="flex items-center gap-3 text-xs text-muted"><span className="h-px flex-1 bg-line" />or<span className="h-px flex-1 bg-line" /></div>
            <button type="button" onClick={() => setGoogleNote(true)} className="flex h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-line-strong bg-white px-4 text-sm font-semibold text-ink hover:bg-brand-soft"><Icon name="google" size={17} /> Continue with Google</button>
            {googleNote && <p role="status" className="text-sm text-muted">Google sign-in will be available once the backend is connected.</p>}
          </form>
          <p className="mt-6 text-center text-sm text-muted">New to SAKYIX? <Link to="/register" className="font-semibold text-brand hover:text-brand-dark">Create an account</Link></p>
          <p className="mt-3 text-center text-xs text-muted">By continuing you agree to our <Link to="/terms" className="font-semibold text-brand">Terms</Link> and <Link to="/privacy" className="font-semibold text-brand">Privacy Policy</Link>.</p>
        </section>
      </main>
      <footer className="flex min-h-[68px] items-center justify-between gap-3 border-t border-line">
        <p className="text-sm font-medium tracking-[.10em] text-muted uppercase">© {new Date().getFullYear()} SAKYIX</p>
      </footer>
    </div>
    {intro && <Intro image={image} missing={missing} />}
  </div>
}
