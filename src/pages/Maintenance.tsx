import { usePageMeta } from '../hooks/usePageMeta'

export default function Maintenance() {
  usePageMeta(
    'Eddystone Mersey | Site update',
    'We\'re working on a new website. In the meantime, we\'d be happy to hear from you at samuel.field@eddystonemersey.com.'
  )
  return (
    <main className="section-navy-deep on-dark min-h-screen flex items-center">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-20 text-center w-full">
        <img src="/logo-white.png" alt="Eddystone Mersey Consulting" className="h-24 md:h-28 w-auto mx-auto mb-10" />
        <div className="w-14 h-[2px] bg-[var(--gold)] mx-auto mb-10" />
        <h1 className="text-white text-[40px] sm:text-[56px] md:text-[68px] font-semibold leading-[1.06] tracking-[-0.03em] mb-6">
          We&apos;re working on a new website.
        </h1>
        <p className="text-[#A9B4C6] text-[18px] md:text-[20px] leading-relaxed max-w-xl mx-auto mb-10">
          In the meantime, we&apos;d be happy to hear from you.
        </p>
        <a href="mailto:samuel.field@eddystonemersey.com" className="btn-primary break-all">
          samuel.field@eddystonemersey.com
        </a>
        <p className="text-[#A9B4C6] text-[13px] mt-16">
          Eddystone Mersey Consulting Limited. Company 16665724. Registered in England.
        </p>
      </div>
    </main>
  )
}
