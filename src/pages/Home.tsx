import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import CalendlyButton from '../components/CalendlyButton'
import LatestArticles from '../components/LatestArticles'
import { useRevealOnScroll, gsap, prefersReducedMotion } from '../hooks/useScrollAnim'

/**
 * Homepage — concise 5-section company introduction.
 * Hero, the two offers, proof, capabilities, writing, contact.
 */
export default function Home() {
  useRevealOnScroll()
  const heroLine = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    if (heroLine.current) {
      gsap.fromTo(
        heroLine.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8, delay: 0.4, ease: 'power2.out', transformOrigin: 'left center' }
      )
    }
  }, [])

  return (
    <>
      {/* 1. HERO — full viewport, deep navy */}
      <section className="section-navy-deep on-dark min-h-[calc(100vh-84px)] flex items-center">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-20 text-center w-full">
          <img src="/logo-white.png" alt="Eddystone Mersey Consulting" className="h-28 md:h-36 w-auto mx-auto mb-10" data-reveal />
          <div ref={heroLine} className="w-16 h-[2px] bg-[var(--gold)] mx-auto mb-8" />
          <h1 className="text-white text-[40px] sm:text-[52px] md:text-[62px] font-semibold leading-[1.08] tracking-[-0.025em] max-w-4xl mx-auto mb-6" data-reveal>
            Design authority and platform delivery for UK government and universities.
          </h1>
          <p className="italic text-[20px] md:text-[22px] text-[#A9B4C6] max-w-2xl mx-auto mb-10" data-reveal>
            We hold the service view across your transformation and own the delivery of the platforms you buy or build.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap" data-reveal>
            <a href="#offers" className="btn-primary">
              See our offers
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </a>
            <div className="on-dark inline-flex">
              <CalendlyButton className="btn-secondary">
                Book a call
              </CalendlyButton>
            </div>
          </div>
          <div className="mt-20 flex justify-center" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="animate-bounce">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </div>
        </div>
      </section>

      {/* 2. OUR OFFERS — Design Authority and Delivery, equal weight */}
      <section id="offers" className="section-light scroll-mt-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-24 md:py-[110px]">
          <span className="eyebrow mb-6" data-reveal>Our offers</span>
          <h2 className="text-navy text-[36px] md:text-[44px] font-semibold tracking-[-0.02em] leading-[1.12] mt-5 mb-14 max-w-[760px]" data-reveal>
            What we offer.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7" data-reveal-stagger>
            {[
              {
                title: 'Design Authority',
                body: 'We hold the service and system view across your transformation, so you invest in the right thing.',
                cta: 'Explore Design Authority',
                to: '/design-authority',
              },
              {
                title: 'Platform Implementation and Product Delivery',
                body: 'We design the service, own the build and prepare your staff for go-live, so the platform you buy or build works for the people who use it.',
                cta: 'Explore delivery',
                to: '/delivery',
              },
            ].map((o) => (
              <div key={o.title} className="emc-card flex flex-col border-t-[3px] border-t-[var(--gold)]" data-reveal>
                <h3 className="text-navy text-[26px] font-semibold mb-4">{o.title}</h3>
                <p className="text-[var(--grey-text)] text-[17px] leading-relaxed mb-8 flex-1">{o.body}</p>
                <div>
                  <Link to={o.to} className="btn-primary">
                    {o.cta}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <p className="max-w-[680px] text-navy text-[18px] md:text-[19px] font-semibold leading-relaxed mt-12" data-reveal>
            You can take either on its own, or both in one role from the decision to go-live.
          </p>
        </div>
      </section>

      {/* 2b. PROOF — where we have delivered */}
      <section className="section-navy on-dark">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-20 md:py-24">
          <span className="eyebrow mb-6" data-reveal>Our work</span>
          <h2 className="text-white text-[32px] md:text-[40px] font-semibold tracking-[-0.02em] leading-[1.12] mt-5 mb-12" data-reveal>
            Where we have delivered.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10" data-reveal-stagger>
            {[
              { tag: 'A UK university. In delivery.', title: 'Admissions on Salesforce Education Cloud', body: 'Samuel works as product owner and service designer as the university moves its whole admissions service onto Education Cloud.' },
              { tag: 'DEFRA. Live.', title: 'Windsor Framework Pet Travel Scheme', body: 'Samuel led the service design and delivery of a £10m+ service from inception to live, across government, port operators and the EU.' },
              { tag: 'HM Land Registry. Seven years.', title: 'Product management', body: "Samuel's team won a Real Innovation Technology Award for a 40% improvement in operational efficiency." },
            ].map((w) => (
              <div key={w.title} className="border-t border-white/20 pt-6" data-reveal>
                <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[var(--gold)] mb-3">{w.tag}</p>
                <h3 className="text-white text-[20px] font-semibold leading-snug mb-3">{w.title}</h3>
                <p className="text-[#A9B4C6] text-[15px] leading-relaxed">{w.body}</p>
              </div>
            ))}
          </div>
          <Link to="/delivery#our-work" className="inline-flex items-center gap-2 mt-12 text-[var(--gold)] font-semibold text-[15px] hover:opacity-80" data-reveal>
            See our work in full
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </Link>
        </div>
      </section>

      {/* 3. CAPABILITIES — 3 capability cards */}
      <section className="section-surface border-t border-[color:var(--border-light)]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-24 md:py-[110px]">
          <span className="eyebrow mb-6" data-reveal>What we do</span>
          <h2 className="text-navy text-[36px] md:text-[44px] font-semibold tracking-[-0.02em] leading-[1.12] mt-5 mb-6" data-reveal>
            Capabilities.
          </h2>
          <p className="max-w-[680px] text-[var(--grey-text)] text-[18px] md:text-[19px] leading-relaxed mb-14" data-reveal>
            The capabilities we bring to every engagement.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7" data-reveal-stagger>
            {[
              {
                title: 'Product management',
                body: 'We own the backlog, the roadmap and the prioritisation decisions. We work with delivery teams to turn user needs into requirements and make sure teams build what matters most.',
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h6M7 16h8"/>
                  </svg>
                ),
              },
              {
                title: 'Systemic service design',
                body: 'We research user needs, map end-to-end journeys and trace the problems we find back to the structural forces that produce them. We design the service and the system around it.',
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>
                  </svg>
                ),
              },
              {
                title: 'Delivery leadership',
                body: 'We lead multidisciplinary teams from discovery through to live. We run controlled prototypes to test assumptions before committing resource.',
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
                  </svg>
                ),
              },
              {
                title: 'Platform implementation',
                body: 'We take the product owner, delivery manager, business analyst and service design roles on SaaS implementations and custom builds, from blueprint to go-live. We lead the change management and business readiness that go with them. For universities, our focus is Salesforce Education Cloud.',
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4M7 8l3 3-3 3M13 14h4"/>
                  </svg>
                ),
              },
            ].map((card) => (
              <div key={card.title} className="emc-card" data-reveal>
                <div className="text-[var(--gold)] mb-5">{card.icon}</div>
                <h3 className="text-navy text-[22px] font-semibold mb-3">{card.title}</h3>
                <p className="text-[var(--grey-text)] text-[15px] leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WRITING TEASER */}
      <section className="section-light border-t border-[color:var(--border-light)]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-24 md:py-[110px]">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <span className="eyebrow mb-6" data-reveal>Writing</span>
              <h2 className="text-navy text-[36px] md:text-[44px] font-semibold tracking-[-0.02em] leading-[1.12] mt-5 mb-4 max-w-[760px]" data-reveal>
                Thinking out loud.
              </h2>
              <p className="text-[var(--grey-text)] text-[18px] leading-relaxed max-w-[600px]" data-reveal>
                Samuel writes about service design, systems thinking, delivery and transformation. Three recent articles below.
              </p>
            </div>
            <Link to="/articles" className="btn-secondary" data-reveal>
              All articles
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </Link>
          </div>
          <LatestArticles
            slugs={[
              'thinking-in-services',
              'why-services-keep-breaking',
              'test-before-you-transform',
            ]}
          />
        </div>
      </section>

      {/* 5. CONTACT */}
      <section className="section-navy on-dark">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-24 md:py-[96px] text-center">
          <span className="eyebrow justify-center mb-6" data-reveal>Start a conversation</span>
          <h2 className="text-white text-[36px] md:text-[52px] font-semibold tracking-[-0.02em] leading-[1.1] mb-6" data-reveal>
            Let's talk.
          </h2>
          <p className="text-[#A9B4C6] text-[18px] md:text-[19px] leading-relaxed max-w-2xl mx-auto mb-10" data-reveal>
            If you are transforming, buying a platform or recovering one that does not work, we should talk.
          </p>
          <CalendlyButton className="btn-primary">
            Book a call
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </CalendlyButton>
          <p className="text-[#A9B4C6] text-[14px] mt-10 flex flex-wrap justify-center gap-x-3 gap-y-1">
            <a href="mailto:samuel.field@eddystonemersey.com" className="hover:text-[var(--gold)] transition-colors break-all">
              samuel.field@eddystonemersey.com
            </a>
            <span className="opacity-40 hidden sm:inline" aria-hidden="true">|</span>
            <span>eddystonemersey.com</span>
          </p>
        </div>
      </section>
    </>
  )
}
