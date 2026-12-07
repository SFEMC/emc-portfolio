import { useState, useEffect } from 'react'
import { useRevealOnScroll, gsap, ScrollTrigger, prefersReducedMotion } from '../hooks/useScrollAnim'
import { usePageMeta } from '../hooks/usePageMeta'

type BookCard = {
  category: string
  title: string
  author?: string
  description: string
  url: string
}

const startHere: BookCard[] = [
  { category: 'Service Design', title: 'Good Services', author: 'Lou Downe', description: 'Lou Downe, former Head of Design at GDS, sets out 15 principles for designing services that work for users.', url: 'https://good.services/' },
  { category: 'Systems & Org Design', title: 'Thinking in Systems', author: 'Donella Meadows', description: 'Meadows gives you the mental models for feedback loops, delays and leverage points. Read it to understand why a service keeps producing the same outcome and why fixing one part can break another.', url: 'https://donellameadows.org/thinking-in-systems-book/' },
  { category: 'Transformation', title: 'Digital Transformation at Scale', author: 'Greenway, Terrett, Bracken, Loosemore', description: 'Written by the team who built GDS. What leaders need to know about digital transformation in large institutions.', url: 'https://public.digital/pd-books' },
  { category: 'Transformation', title: 'Escaping the Build Trap', author: 'Melissa Perri', description: 'How organisations move from shipping features to delivering outcomes.', url: 'https://melissaperri.com/books/escaping-build-trap' },
  { category: 'Strategy', title: 'Good Strategy Bad Strategy', author: 'Richard Rumelt', description: 'Distinguishes real strategy (a diagnosis, a guiding policy and coherent actions) from aspirational goal-setting.', url: 'https://goodbadstrategy.com/' },
  { category: 'Systems & Org Design', title: 'Team Topologies', author: 'Skelton, Pais', description: 'Treats organisational structure as a design problem. Four team types, three interaction modes.', url: 'https://teamtopologies.com/book' },
]

const books: BookCard[] = [
  // Service Design
  { category: 'Service Design', title: 'Good Services', author: 'Lou Downe', description: 'Lou Downe, former Head of Design at GDS, sets out 15 principles for designing services that work for users. I use these principles to assess admissions, enrolment and partner-facing services.', url: 'https://good.services/' },
  { category: 'Service Design', title: 'This Is Service Design Doing', author: 'Stickdorn, Hormess, Lawrence, Schneider', description: 'A practical methods handbook covering workshops, prototyping, journey mapping and implementation. Teams pick up specific techniques for running discovery sessions or mapping end-to-end student journeys.', url: 'https://www.thisisservicedesigndoing.com/' },
  { category: 'Service Design', title: 'This Is Service Design Thinking', author: 'Marc Stickdorn, Jakob Schneider', description: 'The foundational companion to Doing. Covers the mindset and theory behind service design. Read this first if the approach is new to you.', url: 'https://www.thisisservicedesignthinking.com/' },
  { category: 'Service Design', title: 'Service Design for Business', author: 'Reason, Løvlie, Brand Flu (Livework)', description: 'Connects service design methods to commercial and organisational outcomes. Useful when you need to build a business case for investing in service improvement.', url: 'https://www.liveworkstudio.com/book' },
  { category: 'Service Design', title: 'Product in Service', author: 'Scott Colfer', description: 'A short, sharp manifesto for pragmatic product management in complex services. Draws on work across local and central government, the NHS, education and charities.', url: 'https://scottcolfer.com/ProductInService/' },

  // Strategy
  { category: 'Strategy', title: 'Playing to Win', author: 'A.G. Lafley, Roger Martin', description: 'A strategy framework built around five questions: where to play, how to win, what capabilities you need and what management systems to build. Apply it to decisions about which markets to serve and how to differentiate.', url: 'https://rogerlmartin.com/lets-read/playing-to-win' },
  { category: 'Strategy', title: 'The Design of Business', author: 'Roger Martin', description: 'Martin argues that organisations gain competitive advantage by moving from analytical thinking to design thinking. Relevant when leadership needs to treat design as a strategic capability rather than a cosmetic function.', url: 'https://rogerlmartin.com/lets-read/the-design-of-business' },
  { category: 'Strategy', title: 'Competing Against Luck', author: 'Christensen, Hall, Dillon, Duncan', description: 'The Jobs to Be Done framework in full. Reframes competitive advantage around what users need to accomplish. Apply it to understand why students and partners choose your institution over alternatives.', url: 'https://www.christenseninstitute.org/books/competing-against-luck/' },
  { category: 'Strategy', title: 'Change by Design', author: 'Tim Brown', description: 'Tim Brown of IDEO explains how organisations embed design thinking as a strategic tool. A good starting point for leaders who want to understand what design-led means in practice.', url: 'https://www.ideo.com/journal/change-by-design' },
  { category: 'Strategy', title: 'Good Strategy Bad Strategy', author: 'Richard Rumelt', description: 'Rumelt distinguishes real strategy (a diagnosis, a guiding policy and coherent actions) from aspirational goal-setting. Read this when you need to challenge vague strategic statements and demand specifics.', url: 'https://goodbadstrategy.com/' },
  { category: 'Strategy', title: 'Competitive Advantage by Design', author: 'Public Digital', description: 'Public Digital explores how design-led approaches create lasting institutional advantage. Draws on public sector and commercial examples.', url: 'https://public.digital/pd-insights/publications' },

  // Transformation
  { category: 'Transformation', title: 'Digital Transformation at Scale', author: 'Greenway, Terrett, Bracken, Loosemore', description: 'Written by the team who built GDS. Covers what leaders need to know about digital transformation in large institutions, from governance to culture. Directly applicable to multi-campus expansion and institutional reform.', url: 'https://public.digital/pd-books' },
  { category: 'Transformation', title: 'Technology for Transformation', author: 'Public Digital', description: "Public Digital's guide to making technology decisions that support transformation rather than constrain it. Useful when evaluating platforms and systems.", url: 'https://public.digital/pd-books/pd-technology-book' },
  { category: 'Transformation', title: 'Test and Learn', author: 'Public Digital', description: 'A short, practical guide to running experiments and pilots before committing to large-scale delivery. Apply it when you want to reduce risk on new initiatives by testing assumptions early.', url: 'https://public.digital/pd-books/test-and-learn' },
  { category: 'Transformation', title: 'Leading Public Design', author: 'Christian Bason', description: 'Bason, former head of MindLab in Denmark, examines how public sector leaders create the conditions for design and innovation. Read this when your challenge is senior buy-in rather than method.', url: 'https://policy.bristoluniversitypress.co.uk/leading-public-design' },
  { category: 'Transformation', title: 'Switch', author: 'Chip Heath, Dan Heath', description: 'A behaviour change framework (rider, elephant, path) for leading change without relying on authority alone. Use the framework to design change interventions for staff adoption of new processes and systems.', url: 'https://heathbrothers.com/books/switch/' },
  { category: 'Transformation', title: 'Sense and Respond', author: 'Jeff Gothelf, Josh Seiden', description: 'Argues that continuous learning loops outperform big-bang transformation programmes. Apply it when shifting from project-based delivery to ongoing, outcome-focused improvement.', url: 'https://senseandrespond.co/' },
  { category: 'Transformation', title: 'Escaping the Build Trap', author: 'Melissa Perri', description: 'Perri explains how organisations move from shipping features to delivering outcomes. Relevant when you want teams to focus on whether something worked rather than whether it launched.', url: 'https://melissaperri.com/books/escaping-build-trap' },

  // Systems & Org Design
  { category: 'Systems & Org Design', title: 'Thinking in Systems', author: 'Donella Meadows', description: 'Meadows provides mental models for understanding feedback loops, delays and unintended consequences. Read this to see why optimising one part of a service can damage another.', url: 'https://donellameadows.org/thinking-in-systems-book/' },
  { category: 'Systems & Org Design', title: 'Team Topologies', author: 'Skelton, Pais', description: 'Treats organisational structure as a design problem. Offers four team types and three interaction modes. Use it when deciding how to structure teams and capabilities across multiple campuses.', url: 'https://teamtopologies.com/book' },
  { category: 'Systems & Org Design', title: 'The Art of Action', author: 'Stephen Bungay', description: 'Bungay applies military strategy principles to business, arguing for clarity of intent and decentralised execution. Useful when leaders want to set direction without micromanaging delivery.', url: 'https://www.hachette.co.uk/titles/stephen-bungay/the-art-of-action/9781857885590/' },
  { category: 'Systems & Org Design', title: 'Wardley Maps', author: 'Simon Wardley', description: 'A free, open strategy tool that maps value chains by evolution stage. Helps you see where to invest, where to use commodity platforms and where competitors will move next.', url: 'https://learnwardleymapping.com/' },

  // Leadership
  { category: 'Leadership', title: 'Turn the Ship Around!', author: 'L. David Marquet', description: 'Marquet transformed a nuclear submarine crew by pushing decision-making authority down the chain. Read this when leaders say they want empowered teams but keep pulling decisions upward.', url: 'https://davidmarquet.com/turn-the-ship-around-book/' },
  { category: 'Leadership', title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', description: 'Kahneman explains the two systems that drive human judgement: fast intuition and slow deliberation. Foundational reading for anyone making decisions under uncertainty.', url: 'https://us.macmillan.com/books/9780374533557/thinkingfastandslow' },
  { category: 'Leadership', title: 'Radical Uncertainty', author: 'John Kay, Mervyn King', description: 'Kay and King (a former Bank of England governor) argue against false precision in planning and for narrative-based decision-making. Read this when detailed forecasts keep proving wrong.', url: 'https://www.littlebrown.co.uk/titles/mervyn-king/radical-uncertainty/9781408712580/' },
  { category: 'Leadership', title: 'An Elegant Puzzle', author: 'Will Larson', description: 'Larson writes about managing teams through growth and change. The sections on organisational design and migration apply well beyond software engineering.', url: 'https://lethain.com/elegant-puzzle/' },
  { category: 'Leadership', title: 'Lean Enterprise', author: "Humble, Molesky, O'Reilly", description: 'Extends lean startup principles to large organisations. Covers portfolio management, governance and culture change alongside delivery practices.', url: 'https://www.oreilly.com/library/view/lean-enterprise/9781491946527/' },
  { category: 'Leadership', title: 'Accelerate', author: 'Forsgren, Humble, Kim', description: 'Research-backed evidence connecting delivery performance to organisational performance. Gives you metrics and benchmarks to measure whether transformation efforts produce results.', url: 'https://itrevolution.com/product/accelerate/' },
]

const podcasts: BookCard[] = [
  // Service Design
  { category: 'Service Design', title: 'Michael Martino Show', author: 'Michael Martino', description: 'Service design, digital transformation and gov tech.', url: 'https://open.spotify.com/show/5lbPpVbpHjVRzD1i6GiAEc' },
  { category: 'Service Design', title: 'Service Design Show', author: 'Marc Fonteijn', description: 'Going beyond service design basics to deliver real impact.', url: 'https://www.servicedesignshow.com' },
  { category: 'Service Design', title: 'Service Design Podcast', author: 'Laurens Somers, Jeroen Depuydt', description: 'Conversations with practitioners worldwide, partnered with SDN.', url: 'https://www.servicedesignpodcast.com' },
  { category: 'Service Design', title: 'Service Design YAP', author: 'SDN UK Chapter', description: 'Career stories and design war stories from the UK community.', url: 'https://servicedesignyap.buzzsprout.com' },
  { category: 'Service Design', title: 'This Is HCD', author: 'Gerry Scullion', description: 'Human-centred design across government, health and services.', url: 'https://www.thisishcd.com' },

  // UK Digital & Government
  { category: 'UK Digital & Government', title: 'GDS Podcast', author: 'Government Digital Service', description: 'Official GDS podcast on policy, delivery and digital government.', url: 'https://governmentdigitalservice.podbean.com' },
  { category: 'UK Digital & Government', title: 'Transform Gov', author: 'Maeve Kneafsey', description: 'Leaders behind transformative digital government projects.', url: 'https://shows.acast.com/transform-the-digital-government-podcast' },
  { category: 'UK Digital & Government', title: 'Government Transformed', author: 'Global Government Forum', description: 'Public service reform case studies from the UK, Estonia and beyond.', url: 'https://www.globalgovernmentforum.com/government-transformed-podcast-sharing-the-inside-story-of-how-to-make-public-service-change-happen/' },

  // Product
  { category: 'Product', title: "Lenny's Podcast", author: 'Lenny Rachitsky', description: 'In-depth conversations with product leaders on strategy and growth.', url: 'https://www.lennyspodcast.com' },
  { category: 'Product', title: 'Product Thinking', author: 'Melissa Perri', description: 'Systems and strategies that elevate product leadership.', url: 'https://produxlabs.com/product-thinking' },
  { category: 'Product', title: 'The Product Experience', author: 'Randy Silver, Lily Smith', description: 'Practical product management from strategy to execution.', url: 'https://www.mindtheproduct.com/the-product-experience/' },
]

const articleCards: BookCard[] = [
  { category: 'Articles', title: 'Adopting a Prototype Mindset', author: 'Public Digital', description: 'The case for prototyping as a way of thinking, not just a phase.', url: 'https://public.digital/pd-insights/blog/2024/03/adopting-a-prototype-mindset' },
  { category: 'Articles', title: 'Doing User Research to Inform Strategy', author: 'Public Digital', description: 'How user research connects to strategic decisions, not just interface design.', url: 'https://public.digital/pd-insights/blog/2024/02/doing-user-research-to-inform-strategy' },
  { category: 'Articles', title: 'Working in the Open', author: 'Public Digital', description: 'Why showing your working builds trust and invites useful feedback.', url: 'https://public.digital/pd-books/test-and-learn/working-in-the-open-why-showing-your-working-out-matters-for-test-and-learn' },
  { category: 'Articles', title: 'Test and Learn as Competitive Advantage', author: 'Public Digital', description: 'The strategic case for test and learn as an organisational capability.', url: 'https://public.digital/pd-books/test-and-learn/why-test-and-learn-is-the-competitive-advantage-every-business-needs' },
  { category: 'Articles', title: 'The GOV.UK Service Standard', author: 'GOV.UK', description: 'The 14-point standard for designing and delivering public services.', url: 'https://www.gov.uk/service-manual/service-standard' },
  { category: 'Articles', title: 'Why We Created the Term Dynamic Operating Models', author: 'Public Digital', description: 'Why organisations need permanent feedback loops rather than a fixed future state.', url: 'https://public.digital/pd-insights/blog/2025/04/why-we-created-the-term-dynamic-operating-models' },
  { category: 'Articles', title: 'Operating Model', author: 'Public Digital', description: "Public Digital's approach to building organisations that stay adaptable.", url: 'https://public.digital/our-services/operating-model' },
  { category: 'Articles', title: 'Designing Operating Models That Deliver', author: 'Sullivan Stanley', description: 'What gets in the way of operating model change, and what helps.', url: 'https://www.sullivanstanley.com/insights/designing-operating-models-that-deliver-what-gets-in-the-way-and-what-helps/' },
  { category: 'Articles', title: "Most of What We Call a 'Service' Isn't One", author: 'Scott Colfer', description: 'On working out the landscape of a complex service and why most things labelled as services fall short of the definition.', url: 'https://productinservice.substack.com/p/most-of-what-we-call-a-service-isnt' },
  { category: 'Articles', title: 'Product Management vs Service Design', author: 'Scott Colfer', description: 'The differences between product management and service design as professions, and where each one helps.', url: 'https://productinservice.substack.com/p/product-management-vs-service-design' },
  { category: 'Newsletters', title: 'Product in Service', author: 'Scott Colfer', description: 'Monthly long-form for product people in complex services. Government, health, education, non-profit.', url: 'https://productinservice.substack.com/' },
  { category: 'Newsletters', title: 'One Useful Thing', author: 'Ethan Mollick', description: 'Thoughtful takes on AI in work and education. No hype.', url: 'https://www.oneusefulthing.org/' },
  { category: 'Newsletters', title: 'How to AI', author: 'Ruben Hassid', description: 'Practical AI workflows with screenshots. Step-by-step.', url: 'https://ruben.substack.com/' },
  { category: 'Newsletters', title: 'Andrew Greenway', description: 'Public Digital founder on government and digital reform.', url: 'https://andrewgreenway.substack.com/' },
  { category: 'Newsletters', title: "Lenny's Newsletter", author: 'Lenny Rachitsky', description: 'The biggest product management newsletter on Substack.', url: 'https://www.lennysnewsletter.com/' },
  { category: 'Newsletters', title: 'SVPG Newsletter', author: 'Marty Cagan', description: 'Strategic product leadership from the author of Inspired.', url: 'https://www.svpg.com/articles/' },
  { category: 'Blogs', title: 'GDS Blog', description: 'Official Government Digital Service blog. Policy, delivery, and the 2025-2030 digital roadmap.', url: 'https://gds.blog.gov.uk/' },
  { category: 'Blogs', title: 'Technology in Government', description: 'Technical counterpart to the GDS blog.', url: 'https://technology.blog.gov.uk/' },
  { category: 'Blogs', title: 'Government Digital and Data', description: 'Cross-government digital community blog.', url: 'https://cddo.blog.gov.uk/' },
  { category: 'Blogs', title: 'Design in Government', description: 'For people designing public services.', url: 'https://designnotes.blog.gov.uk/' },
  { category: 'Blogs', title: 'Digital People', description: 'Capability, careers, and the DDaT framework.', url: 'https://digitalpeople.blog.gov.uk/' },
  { category: 'Blogs', title: 'Public Digital Insights', description: 'Dynamic operating models, test and learn, prototyping, user research.', url: 'https://public.digital/pd-insights' },
  { category: 'Higher Education', title: 'Wonkhe', description: 'UK higher education policy analysis and debate.', url: 'https://wonkhe.com/' },
  { category: 'Higher Education', title: 'Jisc', description: 'Digital, data and technology guidance for UK universities.', url: 'https://www.jisc.ac.uk/' },
  { category: 'Higher Education', title: 'UCISA', description: 'Digital practitioners across UK universities and colleges.', url: 'https://www.ucisa.ac.uk/' },
  { category: 'Higher Education', title: 'HEPI', description: 'Independent UK higher education policy research.', url: 'https://www.hepi.ac.uk/' },
]

type SectionFilter = 'all' | 'books' | 'podcasts' | 'blogs'

const tabs: { value: SectionFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'books', label: 'Books' },
  { value: 'podcasts', label: 'Podcasts' },
  { value: 'blogs', label: 'Blogs' },
]

export default function Resources() {
  usePageMeta(
    'Resources | Eddystone Mersey',
    "Samuel's reading list on service design, systems thinking, operating models and digital transformation, with a note on why each one matters."
  )
  useRevealOnScroll()
  const [filter, setFilter] = useState<SectionFilter>('all')
  const [showAllBooks, setShowAllBooks] = useState(false)
  const [showAllArticles, setShowAllArticles] = useState(false)

  // When the filter changes, force every newly-mounted card visible.
  // The initial useRevealOnScroll sets opacity:0 on first paint and relies on
  // ScrollTrigger to fade things in. After a filter change, new cards mount
  // already in viewport with stale opacity:0 and no trigger fires for them.
  useEffect(() => {
    if (prefersReducedMotion()) return
    const cards = document.querySelectorAll<HTMLElement>('[data-reveal]')
    gsap.to(cards, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', stagger: 0.04 })
    ScrollTrigger.refresh()
  }, [filter, showAllBooks, showAllArticles])

  const showStartHere = filter === 'all' || filter === 'books'
  const showBooks = filter === 'all' || filter === 'books'
  const showPodcasts = filter === 'all' || filter === 'podcasts'
  const showBlogs = filter === 'all' || filter === 'blogs'

  const initialCount = 6
  const booksHead = books.slice(0, initialCount)
  const booksTail = books.slice(initialCount)
  const articlesHead = articleCards.slice(0, initialCount)
  const articlesTail = articleCards.slice(initialCount)

  function renderCard(item: BookCard, i: number) {
    return (
      <a
        key={i}
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        data-reveal
        className="emc-card group flex flex-col gap-2"
      >
        <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--gold)]">
          {item.category}
        </span>
        <h3 className="text-navy text-[19px] font-semibold leading-snug group-hover:text-[var(--gold)] transition-colors">
          {item.title}
        </h3>
        {item.author && (
          <p className="text-[13px] text-[var(--grey-text)]">{item.author}</p>
        )}
        <p className="text-[14px] text-[var(--grey-text)] leading-relaxed mt-1">
          {item.description}
        </p>
      </a>
    )
  }

  return (
    <>
      {/* Header */}
      <section className="section-light">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 pt-20 md:pt-28 pb-12">
          <span className="eyebrow mb-6">Resources</span>
          <h1 className="text-navy text-[44px] md:text-[56px] font-semibold tracking-[-0.025em] leading-[1.06] mt-5 mb-8 max-w-3xl">
            The sources we come back to.
          </h1>
          <p className="text-[var(--grey-text)] text-[18px] md:text-[19px] leading-relaxed max-w-[680px]">
            Books, podcasts and reading that shape how we think and work.
          </p>
        </div>
      </section>

      {/* Filters + content */}
      <section className="section-light pb-24 md:pb-[110px]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          {/* Section filter pills */}
          <div className="flex flex-wrap gap-2 mb-14 pb-10 border-b border-[color:var(--border-light)]">
            {tabs.map((tab) => {
              const active = filter === tab.value
              return (
                <button
                  key={tab.value}
                  onClick={() => setFilter(tab.value)}
                  className="px-4 py-2 text-[13px] font-semibold rounded-full transition-all"
                  style={{
                    background: active ? 'var(--gold)' : 'transparent',
                    color: 'var(--navy)',
                    border: active ? '1px solid var(--gold)' : '1px solid var(--border-strong)',
                  }}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Start here */}
          {showStartHere && (
            <section className="mb-20" data-reveal-stagger>
              <div className="flex items-end justify-between mb-3 gap-6 flex-wrap">
                <span className="eyebrow">Start here</span>
                <span className="text-[13px] text-[var(--grey-text)]">{startHere.length} essentials</span>
              </div>
              <p className="text-[15px] text-[var(--grey-text)] leading-relaxed max-w-2xl mb-8">
                Five books that shape how we think about services, transformation and strategy. Read these first.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {startHere.map(renderCard)}
              </div>
            </section>
          )}

          {/* Books */}
          {showBooks && (
            <section className="mb-20" data-reveal-stagger>
              <div className="flex items-end justify-between mb-8 gap-6 flex-wrap">
                <span className="eyebrow">Books</span>
                <span className="text-[13px] text-[var(--grey-text)]">{books.length} total</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {booksHead.map(renderCard)}
              </div>
              <div
                className="overflow-hidden transition-[max-height] duration-500 ease-in-out"
                style={{ maxHeight: showAllBooks ? '8000px' : '0px' }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                  {booksTail.map((b, i) => renderCard(b, i + initialCount))}
                </div>
              </div>
              {booksTail.length > 0 && (
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => setShowAllBooks(!showAllBooks)}
                    className="btn-secondary text-[13px]"
                  >
                    {showAllBooks ? 'Show less' : `Show all ${books.length}`}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: showAllBooks ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }}>
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                </div>
              )}
            </section>
          )}

          {/* Podcasts */}
          {showPodcasts && (
            <section className="mb-20" data-reveal-stagger>
              <div className="flex items-end justify-between mb-8 gap-6 flex-wrap">
                <span className="eyebrow">Podcasts</span>
                <span className="text-[13px] text-[var(--grey-text)]">{podcasts.length} total</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {podcasts.map(renderCard)}
              </div>
            </section>
          )}

          {/* Blogs (articles, newsletters, blogs) */}
          {showBlogs && (
            <section className="mb-20" data-reveal-stagger>
              <div className="flex items-end justify-between mb-8 gap-6 flex-wrap">
                <span className="eyebrow">Blogs</span>
                <span className="text-[13px] text-[var(--grey-text)]">{articleCards.length} total</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {articlesHead.map(renderCard)}
              </div>
              <div
                className="overflow-hidden transition-[max-height] duration-500 ease-in-out"
                style={{ maxHeight: showAllArticles ? '8000px' : '0px' }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                  {articlesTail.map((a, i) => renderCard(a, i + initialCount))}
                </div>
              </div>
              {articlesTail.length > 0 && (
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => setShowAllArticles(!showAllArticles)}
                    className="btn-secondary text-[13px]"
                  >
                    {showAllArticles ? 'Show less' : `Show all ${articleCards.length}`}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: showAllArticles ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }}>
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                </div>
              )}
            </section>
          )}
        </div>
      </section>
    </>
  )
}
