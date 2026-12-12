import { useRevealOnScroll } from '../hooks/useScrollAnim'
import { usePageMeta } from '../hooks/usePageMeta'
import { Hero, Section, Prose, MoreLink, TwoColumns, Contact } from '../components/Blocks'

export default function Home() {
  useRevealOnScroll()
  usePageMeta(
    'Independent Product Management | Eddystone Mersey',
    'Independent Product Management for complex products and services. Clear product direction, better decisions and delivery grounded in user needs.'
  )

  return (
    <>
      <Hero
        showLogo
        fullHeight
        title="Product Management for complex products and services."
        paragraphs={[
          'I help organisations give their products direction, make better decisions and turn user needs into products that work.',
          'I bring Product Management, service design and systems thinking together to understand the problem, shape the product and guide it through delivery.',
        ]}
        primary={{ label: 'Talk about your product' }}
        secondary={{ label: 'Explore Product Management', to: '/product-management' }}
      />

      <Section eyebrow="Product Management" heading="Clear direction. Better product decisions.">
        <Prose
          paragraphs={[
            'A product needs more than a backlog and a delivery team. It needs someone who understands what it is there to achieve, who it serves and what needs to happen next.',
            'I take responsibility for the product: setting direction, understanding users, shaping the roadmap, prioritising work and making the decisions that keep delivery focused on what matters.',
            'I work closely with your people and delivery teams, bringing the wider service and organisational context into product decisions.',
          ]}
        />
        <MoreLink label="Product Management" to="/product-management" />
      </Section>

      <Section eyebrow="Working together" heading="Independent product leadership, where you need it." tone="surface">
        <Prose
          paragraphs={[
            "I work directly with organisations that need experienced Product Management, and alongside implementation partners who need independent product leadership on the organisation's side.",
          ]}
        />
        <div className="mt-12">
          <TwoColumns
            items={[
              {
                title: 'Direct with your organisation',
                paragraphs: [
                  'You need someone to take ownership of a product, bring clarity to its direction and work with your teams to make the right decisions.',
                ],
              },
              {
                title: 'Alongside an implementation partner',
                paragraphs: [
                  'You need someone who understands your organisation, its users and services, and can represent those needs throughout an implementation.',
                ],
              },
            ]}
          />
        </div>
        <p className="max-w-[720px] text-navy text-[18px] md:text-[19px] font-semibold leading-relaxed mt-12" data-reveal>
          In both cases, my focus is the same: making sure the product serves the people and organisation it exists for.
        </p>
      </Section>

      <Section eyebrow="Education Cloud" heading="University-side Product Management for Salesforce Education Cloud." tone="navy">
        <Prose
          dark
          paragraphs={[
            'Implementing Education Cloud is about more than putting a platform in place. It means understanding how your university works, the services it provides and the needs of the people who use them.',
            'I bring independent Product Management from the university side, connecting institutional priorities and operational needs with product direction and implementation.',
            'I can work directly with a university or alongside Salesforce and its implementation partners.',
          ]}
        />
        <MoreLink label="Product Management for Education Cloud" to="/education-cloud" dark />
      </Section>

      <Section eyebrow="Experience" heading="Product experience grounded in the realities of work.">
        <Prose
          paragraphs={[
            'I started my career in frontline operations before moving into product roles. That experience still shapes how I work.',
            'I understand the pressures people face when they use and deliver services. I look beyond the process on paper to understand what happens in practice, where things get difficult and what needs to change.',
            "I've worked across government and higher education, taking products and services from early shaping through to live operation.",
          ]}
        />
        <MoreLink label="Explore my experience" to="/experience" />
      </Section>

      <Section eyebrow="Writing" heading="Thinking about products, services and the systems around them." tone="surface">
        <Prose
          paragraphs={[
            'I write about Product Management, service design, systems thinking and organisational change. These are subjects I work through in practice, and ideas I want to explore further.',
          ]}
        />
        <MoreLink label="Read my writing" to="/writing" />
      </Section>

      <Contact
        heading="Need experienced Product Management?"
        body="If your product needs clearer direction, stronger ownership or someone to bring the organisation and delivery team together, let's talk."
      />
    </>
  )
}
