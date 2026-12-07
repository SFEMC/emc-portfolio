import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import CalendlyButton from '../components/CalendlyButton'
import BlueprintToBacklog from '../components/diagrams/BlueprintToBacklog'
import { useRevealOnScroll } from '../hooks/useScrollAnim'
import { usePageMeta } from '../hooks/usePageMeta'

const H2 = 'text-navy text-[36px] md:text-[44px] font-semibold tracking-[-0.02em] leading-[1.12] mt-5 mb-6 max-w-[760px]'
const BODY = 'max-w-[680px] text-[var(--grey-text)] text-[18px] md:text-[19px] leading-relaxed'
const WRAP = 'max-w-[1200px] mx-auto px-6 lg:px-10 py-24 md:py-[110px]'

export const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
)

export const Tick = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0"><path d="M20 6 9 17l-5-5"/></svg>
)

const steps = [
  { title: 'Map the service.', body: 'We blueprint the end-to-end journey across every channel and handoff before anyone touches the platform.' },
  { title: 'Write the requirements.', body: 'We write user stories in GDS format with acceptance criteria and trace each one back to the blueprint.' },
  { title: 'Own the backlog.', body: 'We prioritise the build, make the product decisions and keep the build team focused on user needs.' },
  { title: 'Test with real users.', body: 'We write UAT scenarios from the journey and check accessibility and data protection from the first sprint.' },
  { title: 'Get your people ready.', body: 'We lead change management and business readiness. We redesign roles and processes with your staff, train them and check each team can run the new service before go-live.' },
  { title: 'Plan go-live and fallback.', body: 'We write the cutover plan, the continuity and reversion plan and the issue management model.' },
  { title: 'Improve after launch.', body: 'We keep the roadmap after launch and change the service as we learn from the people who use it.' },
]

const roles = [
  {
    title: 'Product owner and product manager',
    body: 'We set the product vision and scope, prioritise the backlog a sprint ahead and accept sprint work on signed-off tickets only. We keep an out-of-scope register and recommend what comes next.',
  },
  {
    title: 'Delivery manager',
    body: 'We run the RAID log, milestone plan and change control, report risks and decisions each week and agree one accountable owner for every activity through to go-live.',
  },
  {
    title: 'Business analyst',
    body: 'We write the requirements and user stories, agree them with your developers or partner and prepare the subject matter input each sprint needs before planning.',
  },
  {
    title: 'Service designer',
    body: 'We blueprint the end-to-end service, map the processes and align your operating procedures to what the build does.',
  },
  {
    title: 'Change and readiness lead',
    body: 'We train your users, issue the guides, prepare the data protection and legal sign-offs and assemble the go/no-go readiness pack. We stay through early life support to exit.',
  },
]

const work = [
  {
    tag: 'A UK university. In delivery.',
    title: 'Admissions on Salesforce Education Cloud',
    body: 'Samuel acts as product owner and service designer as the university moves its whole admissions service onto Education Cloud. He designed and delivered a partner application pilot that proved the approach before the university committed to the full build.',
  },
  {
    tag: 'DEFRA. Live.',
    title: 'Windsor Framework Pet Travel Scheme',
    body: 'Samuel led the service design and delivery of a £10m+ service from inception to live, across DEFRA, UK Government, port operators and the EU. He acted as product owner for 12 interim solutions and took the back-end team through to MVP.',
  },
  {
    tag: 'Seven years.',
    title: 'Product management at HM Land Registry',
    body: 'Samuel held product roles at HM Land Registry. His team won a RITA (Real Innovation Technology Award) for a 40% improvement in operational efficiency.',
  },
]

const engagements = [
  {
    title: 'Own the implementation',
    scenario: 'We are about to start an implementation and need someone to own it.',
    body: 'We join as product owner and service designer, embedded with your team from blueprint to go-live and beyond.',
    get: [
      'A service blueprint and the backlog your build team works from',
      'Change, readiness and go-live plans that bring your staff and users with you',
    ],
  },
  {
    title: 'Recover an implementation',
    scenario: 'The platform is live but the service does not work.',
    body: 'We map the service as your users experience it, find where the build and the service part ways and own the backlog that fixes it.',
    get: [
      'A map of where the service breaks and why',
      'A prioritised recovery backlog and a product owner to run it',
    ],
  },
]

export default function Delivery() {
  useRevealOnScroll()
  usePageMeta(
    'Platform Implementation and Product Delivery | EMC',
    'Service-led delivery for SaaS platforms and custom builds. We design the service and own the build, so the platform works for the people who use it.'
  )

  // Support links such as /delivery#how-we-deliver from other pages
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    // Wait for the page transition and the global scroll-to-top to finish
    const t = setTimeout(() => {
      const el = document.querySelector<HTMLElement>(hash)
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' })
    }, 700)
    return () => clearTimeout(t)
  }, [hash])

  return (
    <>
      {/* 1. HERO */}
      <section className="section-navy-deep on-dark min-h-[calc(100vh-84px)] flex items-center">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-20 text-center w-full">
          <img src="/logo-white.png" alt="Eddystone Mersey Consulting" className="h-24 md:h-28 w-auto mx-auto mb-10" data-reveal />
          <span className="eyebrow justify-center mb-6" data-reveal>Platform implementation</span>
          <h1 className="text-white text-[44px] sm:text-[60px] md:text-[76px] font-semibold leading-[1.04] tracking-[-0.03em] mt-5 mb-6" data-reveal>
            Platform Implementation and Product Delivery.
          </h1>
          <p className="text-white text-[20px] md:text-[24px] font-semibold mb-3" data-reveal>
            Service-led delivery for SaaS platforms and custom builds.
          </p>
          <p className="italic text-[18px] md:text-[20px] text-[var(--gold)] max-w-2xl mx-auto mb-12" data-reveal>
            Whether you buy a platform or build your own, we make sure it works for the people who use it.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap" data-reveal>
            <a href="#how-we-deliver" className="btn-primary">
              How we deliver
              <Arrow />
            </a>
            <div className="on-dark inline-flex">
              <CalendlyButton className="btn-secondary">Book a call</CalendlyButton>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM */}
      <section className="section-light">
        <div className={WRAP}>
          <span className="eyebrow mb-6" data-reveal>The problem</span>
          <h2 className={H2} data-reveal>Where implementations go wrong.</h2>
          <div className={`${BODY} space-y-5`}>
            <p data-reveal>
              Organisations buy a platform or commission a build to fix a service. The build team configures or codes it around the process they find. Nobody has designed that process. Staff build workarounds before go-live. Users meet the old problems in a new system.
            </p>
            <p data-reveal>
              Requirements pass from the person who maps the journey to the person who writes the backlog to the team who builds. Each handoff strips out the reason behind a requirement. The build team delivers what the ticket says and users still get stuck.
            </p>
          </div>
        </div>
      </section>

      {/* 3. STATEMENT */}
      <section className="section-navy on-dark min-h-[60vh] flex items-center">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-20 text-center w-full">
          <div className="w-14 h-[2px] bg-[var(--gold)] mx-auto mb-8" data-reveal />
          <p className="text-white text-[36px] md:text-[60px] font-semibold tracking-[-0.02em] leading-[1.08] max-w-3xl mx-auto" data-reveal>
            We design the service and own the build.
          </p>
          <div className="w-14 h-[2px] bg-[var(--gold)] mx-auto mt-8" data-reveal />
        </div>
      </section>

      {/* 4. HOW WE DELIVER */}
      <section id="how-we-deliver" className="section-light scroll-mt-24">
        <div className={WRAP}>
          <span className="eyebrow mb-6" data-reveal>The method</span>
          <h2 className={H2} data-reveal>How we deliver.</h2>
          <p className={`${BODY} mb-14`} data-reveal>
            Samuel works across the roles a delivery needs: product owner, delivery manager, business analyst, service designer and change lead. He takes the role your team lacks, or holds several at once. He maps the service, turns it into the backlog and makes the product decisions through to go-live. Your developers, supplier or implementation partner do the build.
          </p>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16" data-reveal-stagger>
            {steps.map((s, i) => (
              <li key={s.title} data-reveal className="bg-white border border-[color:var(--border-card)] border-l-[3px] border-l-[var(--gold)] rounded-lg p-6 flex gap-5">
                <span className="text-[var(--gold)] text-[22px] font-semibold leading-none pt-0.5">{i + 1}</span>
                <div>
                  <h3 className="text-navy text-[18px] font-semibold mb-1.5">{s.title}</h3>
                  <p className="text-[var(--grey-text)] text-[15px] leading-relaxed">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <BlueprintToBacklog />
        </div>
      </section>

      {/* 4a. ROLES */}
      <section className="section-surface border-t border-[color:var(--border-light)]">
        <div className={WRAP}>
          <span className="eyebrow mb-6" data-reveal>The roles</span>
          <h2 className={H2} data-reveal>Roles we take on.</h2>
          <p className={`${BODY} mb-14`} data-reveal>
            We take the role your team lacks, or hold several at once. We hand each one to your permanent team before we leave, with a plan, shadowing and a walk-through of every decision.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7" data-reveal-stagger>
            {roles.map((r) => (
              <div key={r.title} className="emc-card" data-reveal>
                <h3 className="text-navy text-[20px] font-semibold mb-3 leading-snug">{r.title}</h3>
                <p className="text-[var(--grey-text)] text-[15px] leading-relaxed">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4b. SAAS OR CUSTOM BUILD */}
      <section className="section-light border-t border-[color:var(--border-light)]">
        <div className={WRAP}>
          <span className="eyebrow mb-6" data-reveal>Any build</span>
          <h2 className={H2} data-reveal>SaaS or custom build.</h2>
          <p className={`${BODY} mb-14`} data-reveal>
            The method stays the same whether you configure a platform or build from scratch. We adapt the roles we take to the team you already have.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7" data-reveal-stagger>
            {[
              {
                title: 'SaaS platforms',
                body: 'You buy a platform such as Salesforce Education Cloud and a partner configures it. We design your service around the platform, own the configuration backlog and keep the partner building what your users need.',
              },
              {
                title: 'Custom builds',
                body: 'Your own developers or a supplier build the service. We write the user stories, own the backlog and lead the team from discovery to live, as Samuel did on the Windsor Framework Pet Travel Scheme.',
              },
            ].map((c) => (
              <div key={c.title} className="emc-card" data-reveal>
                <h3 className="text-navy text-[22px] font-semibold mb-3">{c.title}</h3>
                <p className="text-[var(--grey-text)] text-[15px] leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HIGHER EDUCATION TEASER */}
      <section className="section-surface border-t border-[color:var(--border-light)]">
        <div className={`${WRAP} grid grid-cols-1 md:grid-cols-12 gap-10 items-center`}>
          <div className="md:col-span-8">
            <span className="eyebrow mb-6" data-reveal>Higher education</span>
            <h2 className={H2} data-reveal>Salesforce Education Cloud for universities.</h2>
            <p className={BODY} data-reveal>
              We work with universities that implement Education Cloud for admissions and the student journey. We sit on your side of the build, design the service and own the backlog your partner works from.
            </p>
          </div>
          <div className="md:col-span-4 md:justify-self-end" data-reveal>
            <Link to="/delivery/education-cloud" className="btn-primary">
              Education Cloud for universities
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. OUR WORK */}
      <section id="our-work" className="section-light border-t border-[color:var(--border-light)] scroll-mt-24">
        <div className={WRAP}>
          <span className="eyebrow mb-6" data-reveal>Our work</span>
          <h2 className={`${H2} mb-14`} data-reveal>Where we have delivered.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7" data-reveal-stagger>
            {work.map((w) => (
              <div key={w.title} className="emc-card" data-reveal>
                <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[var(--gold)] mb-4">{w.tag}</p>
                <h3 className="text-navy text-[22px] font-semibold mb-3 leading-snug">{w.title}</h3>
                <p className="text-[var(--grey-text)] text-[15px] leading-relaxed">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ONE ROLE */}
      <section className="section-navy on-dark">
        <div className={WRAP}>
          <span className="eyebrow mb-6" data-reveal>One role</span>
          <h2 className="text-white text-[36px] md:text-[44px] font-semibold tracking-[-0.02em] leading-[1.12] mt-5 mb-6 max-w-[760px]" data-reveal>
            Design authority and delivery together.
          </h2>
          <p className="max-w-[680px] text-[#A9B4C6] text-[18px] md:text-[19px] leading-relaxed mb-10" data-reveal>
            You can take either offer on its own. If you take both, Samuel holds the service and system view across your transformation and owns the delivery of the services that come out of it. You get one person from the decision to go-live. Nothing gets lost between the board and the build team.
          </p>
          <div data-reveal>
            <Link to="/design-authority" className="btn-primary">
              Explore Design Authority
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. HOW WE WORK WITH YOU */}
      <section className="section-light">
        <div className={WRAP}>
          <span className="eyebrow mb-6" data-reveal>Engagements</span>
          <h2 className={`${H2} mb-14`} data-reveal>How we work with you.</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7" data-reveal-stagger>
            {engagements.map((e) => (
              <div key={e.title} className="emc-card flex flex-col" data-reveal>
                <h3 className="text-navy text-[24px] font-semibold mb-3">{e.title}</h3>
                <p className="italic text-navy text-[16px] leading-relaxed mb-4">"{e.scenario}"</p>
                <p className="text-[var(--grey-text)] text-[15px] leading-relaxed mb-6">{e.body}</p>
                <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[var(--gold)] mb-3">What you get</p>
                <ul className="space-y-2.5">
                  {e.get.map((g) => (
                    <li key={g} className="text-[var(--grey-text)] text-[15px] leading-relaxed flex items-start gap-2.5">
                      <Tick />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONTACT */}
      <section className="section-navy on-dark">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-24 md:py-[110px] text-center">
          <span className="eyebrow justify-center mb-6" data-reveal>Start a conversation</span>
          <h2 className="text-white text-[36px] md:text-[52px] font-semibold tracking-[-0.02em] leading-[1.1] mb-6" data-reveal>
            Talk to us.
          </h2>
          <p className="text-[#A9B4C6] text-[18px] md:text-[19px] leading-relaxed max-w-2xl mx-auto mb-10" data-reveal>
            If you are buying a platform, building a service or running one that does not work for your users, we should talk.
          </p>
          <CalendlyButton className="btn-primary">
            Book a call
            <Arrow />
          </CalendlyButton>
        </div>
      </section>
    </>
  )
}
