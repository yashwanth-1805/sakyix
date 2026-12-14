import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

const logoUrl = `${import.meta.env.BASE_URL}sakyix-logo.png`

export default function AuthShell({ title, subtitle, children, wide = false }: { title: string; subtitle?: string; children: ReactNode; wide?: boolean }) {
  return <div className="min-h-svh bg-page text-ink">
    <div className="mx-auto flex min-h-svh max-w-[1600px] flex-col px-5 sm:px-10 lg:px-[5.55%]">
      <header className="flex min-h-[77px] items-center border-b border-line sm:min-h-[88px]">
        <Link to="/" className="flex items-center gap-3">
          <img src={logoUrl} alt="" className="size-9 object-contain" />
          <span className="font-brand text-base font-bold tracking-[.23em]">SAKYIX</span>
        </Link>
      </header>
      <main className="flex flex-1 items-center justify-center py-8 sm:py-12">
        <section className={`w-full ${wide ? 'max-w-[640px]' : 'max-w-[440px]'} rounded-[25px] border border-line bg-white p-6 shadow-[0_16px_48px_#0B1B3F0D] sm:p-9`}>
          <h1 className="font-brand text-[clamp(26px,5vw,34px)] leading-tight font-bold tracking-[-.04em]">{title}</h1>
          {subtitle && <p className="mt-2 text-sm leading-relaxed text-muted">{subtitle}</p>}
          <div className="mt-6">{children}</div>
        </section>
      </main>
      <footer className="flex min-h-[68px] items-center justify-between gap-3 border-t border-line">
        <p className="text-sm font-medium tracking-[.10em] text-muted uppercase">© {new Date().getFullYear()} SAKYIX</p>
        <nav className="flex gap-4 text-sm font-semibold text-brand"><Link to="/terms">Terms</Link><Link to="/privacy">Privacy</Link></nav>
      </footer>
    </div>
  </div>
}

export const inputClass = 'h-12 w-full rounded-xl border border-field bg-white px-3.5 text-sm outline-offset-[-1px] placeholder:text-subtle focus:border-brand focus:outline-2 focus:outline-brand'
export const buttonClass = 'flex h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-brand px-4 text-sm font-bold text-white hover:bg-brand-dark focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60'
export const ghostButtonClass = 'flex h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-line-strong bg-white px-4 text-sm font-semibold text-ink hover:bg-brand-soft'

export function FormField({ label, error, children, htmlFor }: { label: string; error?: string; children: ReactNode; htmlFor?: string }) {
  return <div>
    <label htmlFor={htmlFor} className="text-sm font-semibold">{label}</label>
    <div className="mt-2">{children}</div>
    {error && <p role="alert" className="mt-1.5 text-xs text-accent-red">{error}</p>}
  </div>
}
