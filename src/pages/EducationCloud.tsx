import { Link } from 'react-router-dom'
import CalendlyButton from '../components/CalendlyButton'
import { useRevealOnScroll } from '../hooks/useScrollAnim'
import { usePageMeta } from '../hooks/usePageMeta'
import { Arrow } from './Delivery'

const H2 = 'text-navy text-[36px] md:text-[44px] font-semibold tracking-[-0.02em] leading-[1.12] mt-5 mb-6 max-w-[760px]'
const BODY = 'max-w-[680px] text-[var(--grey-text)] text-[18px] md:text-[19px] leading-relaxed'
const WRAP = 'max-w-[1200px] mx-auto px-6 lg:px-10 py-24 md:py-[110px]'

const bring = [
  {
    title: 'Service design',
    body: 'We map admissions across your routes, from direct and UCAS applications to partner routes, along with the compliance checks and the applicant journey through to enrolment. We show where your process and the platform differ and design what changes.',
    icon: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></>,
  },
  {
    title: 'Product ownership',
    body: 'We turn the blueprint into user stories with acceptance criteria, prioritise the build and make the product decisions your partner needs to keep moving. We plan UAT, cutover and go-live around your intake dates.',
    icon: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h6M7 16h8"/></>,
  },
  {
    title: 'Change and readiness',
    body: 'We lead change management and business readiness for admissions and the teams around it. We redesign roles and processes with your staff, train them and confirm each team can run the new service before each intake.',
    icon: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
  },
]

export default function EducationCloud() {
  useRevealOnScroll()
  usePageMeta(
    'Education Cloud for Universities | Eddystone Mersey',
    'Service design, product ownership and change management for Salesforce Education Cloud implementations in UK higher education.'
  )

  return (
    <>
      {/* 1. HERO */}
      <section className="section-navy-deep on-dark min-h-[calc(100vh-84px)] flex items-center">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-20 text-center w-full">
          <span className="eyebrow justify-center mb-6" data-reveal>Higher education</span>
          <h1 className="text-white text-[44px] sm:text-[60px] md:text-[76px] font-semibold leading-[1.04] tracking-[-0.03em] mt-5 mb-6 max-w-5xl mx-auto" data-reveal>
            Salesforce Education Cloud for universities.
          </h1>
          <p className="italic text-[20px] md:text-[24px] text-[var(--gold)] max-w-2xl mx-auto mb-12" data-reveal>
            Built around how your university works.
          </p>
          <div className="flex justify-center" data-reveal>
            <CalendlyButton className="btn-primary">
              Book a call
              <Arrow />
            </CalendlyButton>
          </div>
        </div>
      </section>

      {/* 2. THE CHALLENGE */}
      <section className="section-light">
        <div className={WRAP}>
          <span className="eyebrow mb-6" data-reveal>The challenge</span>
          <h2 className={H2} data-reveal>Where Education Cloud projects struggle.</h2>
          <div className={`${BODY} space-y-5`}>
            <p data-reveal>
              Education Cloud arrives with a standard data model for applicants, students and programmes. Your admissions routes, partner arrangements and compliance checks grew over years. Few of them match it. Somebody has to design how your service fits the platform. On many projects that job falls between the partner and the university.
            </p>
            <p data-reveal>
              Your implementation partner knows Salesforce. Your staff know the current process. The person who designs the space between the two decides whether applicants and staff get a better service or the old problems in a new system.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHAT WE BRING */}
      <section className="section-surface border-t border-[color:var(--border-light)]">
        <div className={WRAP}>
          <span className="eyebrow mb-6" data-reveal>What we bring</span>
          <h2 className={H2} data-reveal>Your side of the build.</h2>
          <p className={`${BODY} mb-14`} data-reveal>
            Samuel works on the university's side of the implementation as service designer and product owner. He maps your services end to end, owns the backlog your implementation partner builds from and gets your staff ready to run the new service.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7" data-reveal-stagger>
            {bring.map((b) => (
              <div key={b.title} className="emc-card" data-reveal>
                <div className="text-[var(--gold)] mb-5">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{b.icon}</svg>
                </div>
                <h3 className="text-navy text-[22px] font-semibold mb-3">{b.title}</h3>
                <p className="text-[var(--grey-text)] text-[15px] leading-relaxed">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE CYCLE */}
      <section className="section-light border-t border-[color:var(--border-light)]">
        <div className={WRAP}>
          <span className="eyebrow mb-6" data-reveal>The cycle</span>
          <h2 className={H2} data-reveal>Planned around your admissions cycle.</h2>
          <p className={`${BODY} mb-10`} data-reveal>
            You cannot pause recruitment to change systems. We plan each release around the admissions cycle, so you know what goes live before which intake and how you fall back if a release goes wrong.
          </p>
          <div data-reveal>
            <Link to="/delivery#how-we-deliver" className="btn-secondary">
              See how we deliver
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. CASE STUDY */}
      <section className="section-navy on-dark">
        <div className={WRAP}>
          <span className="eyebrow mb-6" data-reveal>Our work</span>
          <h2 className="text-white text-[36px] md:text-[44px] font-semibold tracking-[-0.02em] leading-[1.12] mt-5 mb-10 max-w-[760px]" data-reveal>
            Admissions on Education Cloud.
          </h2>
          <div className="max-w-[760px] rounded-lg p-8 md:p-10 border border-[color:var(--border-dark)] bg-white/5" data-reveal>
            <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[var(--gold)] mb-4">A UK university. In delivery.</p>
            <p className="text-[#D5DAE4] text-[17px] md:text-[18px] leading-relaxed">
              A UK university is moving its whole admissions service onto Salesforce Education Cloud. Samuel designed and delivered a partner application pilot first. The pilot proved the approach before the university committed to the full build. He now acts as product owner and service designer for the full admissions build.
            </p>
          </div>
        </div>
      </section>

      {/* 6. DESIGN AUTHORITY */}
      <section className="section-light">
        <div className={WRAP}>
          <span className="eyebrow mb-6" data-reveal>One role</span>
          <h2 className={H2} data-reveal>Design authority comes with it.</h2>
          <p className={`${BODY} mb-10`} data-reveal>
            Samuel also works as design authority across university transformation. He checks each Education Cloud decision against the operating model and the other changes in flight, so the build fits the university around it.
          </p>
          <div data-reveal>
            <Link to="/design-authority" className="btn-secondary">
              Explore Design Authority
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. WORKING WITH SALESFORCE */}
      <section className="section-surface border-t border-[color:var(--border-light)]">
        <div className={WRAP}>
          <span className="eyebrow mb-6" data-reveal>Our place in the build</span>
          <h2 className={H2} data-reveal>We work alongside your Salesforce team.</h2>
          <p className={BODY} data-reveal>
            We work with your Salesforce account team and your implementation partner. We do not sell licences or configure the platform. We make sure the service your partner builds works for your applicants and staff.
          </p>
        </div>
      </section>

      {/* 8. CONTACT */}
      <section className="section-navy on-dark">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-24 md:py-[110px] text-center">
          <span className="eyebrow justify-center mb-6" data-reveal>Start a conversation</span>
          <h2 className="text-white text-[36px] md:text-[52px] font-semibold tracking-[-0.02em] leading-[1.1] mb-6 max-w-3xl mx-auto" data-reveal>
            Starting on Education Cloud, or already in and stuck?
          </h2>
          <p className="text-[#A9B4C6] text-[18px] md:text-[19px] leading-relaxed max-w-2xl mx-auto mb-10" data-reveal>
            Either way, we should talk.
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
