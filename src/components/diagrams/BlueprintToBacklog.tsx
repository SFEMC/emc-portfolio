import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../hooks/useScrollAnim'

/**
 * Delivery page diagram: the four layers of a service blueprint connect to
 * items in the build backlog. Gold lines draw in as the visitor scrolls.
 * Desktop shows two columns with curved connectors; mobile stacks them.
 */
const layers = ['User actions', 'Frontstage', 'Backstage', 'Support processes']
const backlog = [
  'Story: applicant applies',
  'Story: portal status view',
  'Story: staff review queue',
  'Story: compliance checks',
  'Readiness: train each team',
]

// Layer index -> backlog index for each connector
const links: [number, number][] = [
  [0, 0],
  [1, 1],
  [2, 2],
  [3, 3],
  [2, 4],
]

// Desktop geometry in px. Both columns are 304px tall:
// layers 4 x 64px + 3 x 16px gaps, backlog 5 x 48px + 4 x 16px gaps.
const LAYER_Y = (i: number) => 32 + i * 80
const ITEM_Y = (i: number) => 24 + i * 64

export default function BlueprintToBacklog() {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const root = containerRef.current
    if (!root) return
    if (prefersReducedMotion()) return
    // Animate only the layout on screen (desktop or mobile), so the stagger
    // does not spend time on hidden copies.
    const visible = <T extends Element>(els: T[]) =>
      els.filter((el) => (el as unknown as HTMLElement).closest('.hidden, .md\\:hidden')?.getClientRects().length !== 0)
    const paths = visible(Array.from(root.querySelectorAll<SVGPathElement>('[data-connector]')))
    const items = visible(Array.from(root.querySelectorAll<HTMLElement>('[data-backlog]')))

    paths.forEach((p) => {
      const len = p.getTotalLength()
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len })
    })
    gsap.set(items, { opacity: 0, x: 24 })

    const trigger = ScrollTrigger.create({
      trigger: root,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        gsap.timeline()
          .to(paths, { strokeDashoffset: 0, duration: 1, stagger: 0.15, ease: 'power2.inOut' })
          .to(items, { opacity: 1, x: 0, duration: 0.5, stagger: 0.12, ease: 'power2.out' }, '-=0.8')
      },
    })
    return () => { trigger.kill() }
  }, [])

  return (
    <div ref={containerRef} className="bg-white border border-[color:var(--border-card)] rounded-lg p-6 md:p-10">
      {/* Desktop */}
      <div className="hidden md:grid grid-cols-[1fr_200px_1fr] items-stretch">
        <div>
          <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[var(--gold)] mb-5">Service blueprint</p>
          <div className="flex flex-col gap-4">
            {layers.map((l) => (
              <div key={l} className="bg-navy rounded-md px-6 h-16 flex items-center">
                <span className="text-white font-semibold text-[16px]">{l}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
        <p className="text-[12px] font-semibold tracking-[0.18em] uppercase mb-5 invisible" aria-hidden="true">Spacer</p>
        <svg viewBox="0 0 200 304" preserveAspectRatio="none" className="w-full h-[304px] block" aria-hidden="true">
          {links.map(([from, to], i) => {
            const y1 = LAYER_Y(from)
            const y2 = ITEM_Y(to)
            return (
              <path
                key={i}
                data-connector
                d={`M 0 ${y1} C 100 ${y1}, 100 ${y2}, 200 ${y2}`}
                fill="none"
                stroke="var(--gold)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            )
          })}
        </svg>
        </div>
        <div>
          <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[var(--gold)] mb-5">Build backlog</p>
          <div className="flex flex-col gap-4">
            {backlog.map((b) => (
              <div key={b} data-backlog className="border border-[var(--gold)] bg-[var(--warm-white)] rounded-md px-5 h-12 flex items-center">
                <span className="text-navy text-[15px]">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden">
        <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[var(--gold)] mb-4">Service blueprint</p>
        <div className="flex flex-col gap-3">
          {layers.map((l) => (
            <div key={l} className="bg-navy rounded-md px-5 py-3">
              <span className="text-white font-semibold text-[15px]">{l}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-center py-4" aria-hidden="true">
          <svg width="24" height="48" viewBox="0 0 24 48">
            <path data-connector d="M 12 0 L 12 40" stroke="var(--gold)" strokeWidth="2" fill="none" />
            <polygon points="12,48 6,38 18,38" fill="var(--gold)" />
          </svg>
        </div>
        <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[var(--gold)] mb-4">Build backlog</p>
        <div className="flex flex-col gap-3">
          {backlog.map((b) => (
            <div key={b} data-backlog className="border border-[var(--gold)] bg-[var(--warm-white)] rounded-md px-5 py-3">
              <span className="text-navy text-[15px]">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
