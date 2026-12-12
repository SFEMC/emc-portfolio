import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import CalendlyButton from './CalendlyButton'

/**
 * Shared page sections built from the existing design system
 * (navy, warm white and gold; .eyebrow, .emc-card, .btn-primary, .btn-secondary).
 * Pages pass their copy in; these blocks only handle layout.
 */

const WRAP = 'max-w-[1200px] mx-auto px-6 lg:px-10'
const H2_LIGHT = 'text-navy text-[32px] md:text-[42px] font-semibold tracking-[-0.02em] leading-[1.12] max-w-[820px]'
const H2_DARK = 'text-white text-[32px] md:text-[42px] font-semibold tracking-[-0.02em] leading-[1.12] max-w-[820px]'
const BODY_LIGHT = 'text-[var(--grey-text)] text-[17px] md:text-[18px] leading-relaxed'
const BODY_DARK = 'text-[#C9D1DE] text-[17px] md:text-[18px] leading-relaxed'

export function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

type Tone = 'light' | 'surface' | 'navy'

function toneClass(tone: Tone) {
  if (tone === 'navy') return 'section-navy on-dark'
  if (tone === 'surface') return 'section-surface border-t border-[color:var(--border)]'
  return 'section-light border-t border-[color:var(--border)]'
}

export interface Cta {
  label: string
  /** Internal route. Leave out to open the Calendly booking pop-up. */
  to?: string
}

function CtaButton({ cta, primary }: { cta: Cta; primary: boolean }) {
  const cls = primary ? 'btn-primary' : 'btn-secondary'
  if (cta.to) {
    return (
      <Link to={cta.to} className={cls}>
        {cta.label}
        <Arrow />
      </Link>
    )
  }
  return (
    <CalendlyButton className={cls}>
      {cta.label}
      <Arrow />
    </CalendlyButton>
  )
}

/** Page hero: deep navy, centred heading, lead paragraphs and up to two calls to action. */
export function Hero({
  title,
  paragraphs = [],
  primary,
  secondary,
  showLogo = false,
  fullHeight = false,
}: {
  title: string
  paragraphs?: string[]
  primary?: Cta
  secondary?: Cta
  showLogo?: boolean
  fullHeight?: boolean
}) {
  return (
    <section className={`section-navy-deep on-dark flex items-center ${fullHeight ? 'min-h-[calc(100vh-84px)]' : ''}`}>
      <div className={`${WRAP} py-24 md:py-32 text-center w-full`}>
        {showLogo && (
          <img src="/logo-white.png" alt="Eddystone Mersey Consulting" className="h-24 md:h-32 w-auto mx-auto mb-10" data-reveal />
        )}
        <div className="w-16 h-[2px] bg-[var(--gold)] mx-auto mb-8" aria-hidden="true" />
        <h1 className="text-white text-[38px] sm:text-[50px] md:text-[60px] font-semibold leading-[1.08] tracking-[-0.025em] max-w-4xl mx-auto mb-8" data-reveal>
          {title}
        </h1>
        {paragraphs.map((p, i) => (
          <p
            key={i}
            className={`max-w-2xl mx-auto mb-5 leading-relaxed ${i === 0 ? 'text-white text-[19px] md:text-[21px]' : 'text-[#A9B4C6] text-[17px] md:text-[18px]'}`}
            data-reveal
          >
            {p}
          </p>
        ))}
        {(primary || secondary) && (
          <div className="flex items-center justify-center gap-4 flex-wrap mt-10" data-reveal>
            {primary && <CtaButton cta={primary} primary />}
            {secondary && <CtaButton cta={secondary} primary={false} />}
          </div>
        )}
      </div>
    </section>
  )
}

/** Standard content section: optional eyebrow, optional H2, then body content. */
export function Section({
  eyebrow,
  heading,
  tone = 'light',
  id,
  children,
}: {
  eyebrow?: string
  heading?: string
  tone?: Tone
  id?: string
  children?: ReactNode
}) {
  const dark = tone === 'navy'
  return (
    <section id={id} className={`${toneClass(tone)} ${id ? 'scroll-mt-24' : ''}`}>
      <div className={`${WRAP} py-20 md:py-24`}>
        {eyebrow && <span className="eyebrow mb-5" data-reveal>{eyebrow}</span>}
        {heading && (
          <h2 className={`${dark ? H2_DARK : H2_LIGHT} ${eyebrow ? 'mt-5' : ''} mb-8`} data-reveal>
            {heading}
          </h2>
        )}
        {children}
      </div>
    </section>
  )
}

/** Body paragraphs at reading width. */
export function Prose({ paragraphs, dark = false }: { paragraphs: string[]; dark?: boolean }) {
  return (
    <div className="max-w-[720px] space-y-5">
      {paragraphs.map((p, i) => (
        <p key={i} className={dark ? BODY_DARK : BODY_LIGHT} data-reveal>
          {p}
        </p>
      ))}
    </div>
  )
}

/** Text link with an arrow, used under a section. */
export function MoreLink({ label, to, dark = false }: { label: string; to: string; dark?: boolean }) {
  return (
    <div className="mt-10" data-reveal>
      <Link to={to} className={`inline-flex items-center gap-2 font-semibold text-[16px] hover:opacity-80 ${dark ? 'text-[var(--gold)]' : 'text-[var(--gold-text)]'}`}>
        {label}
        <Arrow />
      </Link>
    </div>
  )
}

export interface CardItem {
  title: string
  body: string
}

/** Grid of cards with a gold top rule, for "what I do" style lists. */
export function CardGrid({ items, columns = 3 }: { items: CardItem[]; columns?: 2 | 3 }) {
  return (
    <div className={`grid grid-cols-1 ${columns === 3 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'} gap-6 mt-12`} data-reveal-stagger>
      {items.map((c) => (
        <div key={c.title} className="emc-card border-t-[3px] border-t-[var(--gold)]" data-reveal>
          <h3 className="text-navy text-[20px] font-semibold leading-snug mb-3">{c.title}</h3>
          <p className="text-[var(--grey-text)] text-[16px] leading-relaxed">{c.body}</p>
        </div>
      ))}
    </div>
  )
}

/** Two side-by-side blocks with H3 headings, for the two engagement routes. */
export function TwoColumns({ items, dark = false }: { items: { title: string; paragraphs: string[] }[]; dark?: boolean }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14" data-reveal-stagger>
      {items.map((it) => (
        <div key={it.title} className={`border-t-[3px] pt-6 ${dark ? 'border-[var(--gold)]' : 'border-[var(--gold)]'}`} data-reveal>
          <h3 className={`text-[22px] md:text-[24px] font-semibold leading-snug mb-4 ${dark ? 'text-white' : 'text-navy'}`}>{it.title}</h3>
          <div className="space-y-4">
            {it.paragraphs.map((p, i) => (
              <p key={i} className={dark ? BODY_DARK : BODY_LIGHT}>{p}</p>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/** Closing contact section: heading, paragraph, Book a call (Calendly) and email. */
export function Contact({ heading, body }: { heading: string; body: string }) {
  return (
    <section className="section-navy on-dark">
      <div className={`${WRAP} py-24 md:py-[96px] text-center`}>
        <span className="eyebrow justify-center mb-6" data-reveal>Contact</span>
        <h2 className="text-white text-[34px] md:text-[48px] font-semibold tracking-[-0.02em] leading-[1.1] mt-5 mb-6 max-w-3xl mx-auto" data-reveal>
          {heading}
        </h2>
        <p className="text-[#A9B4C6] text-[18px] md:text-[19px] leading-relaxed max-w-2xl mx-auto mb-10" data-reveal>
          {body}
        </p>
        <CalendlyButton className="btn-primary">
          Book a call
          <Arrow />
        </CalendlyButton>
        <p className="mt-10">
          <a href="mailto:samuel.field@eddystonemersey.com" className="text-[#A9B4C6] text-[15px] hover:text-[var(--gold)] transition-colors break-all">
            samuel.field@eddystonemersey.com
          </a>
        </p>
      </div>
    </section>
  )
}
