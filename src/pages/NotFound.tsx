import { Link } from 'react-router-dom'
import { useNoIndex } from '../hooks/useNoIndex'

export default function NotFound() {
  useNoIndex('Page not found | Eddystone Mersey')
  return (
    <section className="section-light">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 pt-20 md:pt-28 pb-28">
        <span className="eyebrow mb-6">Page not found</span>
        <h1 className="text-navy text-[44px] md:text-[56px] font-semibold tracking-[-0.025em] leading-[1.06] mt-5 mb-8 max-w-3xl">
          We cannot find that page.
        </h1>
        <p className="max-w-[680px] text-[var(--grey-text)] text-[18px] md:text-[19px] leading-relaxed mb-10">
          The link may be old or mistyped. Try the homepage, or email us and we will point you to what you need.
        </p>
        <div className="flex items-center gap-4 flex-wrap">
          <Link to="/" className="btn-primary">Go to the homepage</Link>
          <a href="mailto:samuel.field@eddystonemersey.com" className="btn-secondary">Email us</a>
        </div>
      </div>
    </section>
  )
}
