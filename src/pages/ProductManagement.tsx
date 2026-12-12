import { useRevealOnScroll } from '../hooks/useScrollAnim'
import { usePageMeta } from '../hooks/usePageMeta'
import { Hero, Section, Prose, CardGrid, TwoColumns, Contact } from '../components/Blocks'

export default function ProductManagement() {
  useRevealOnScroll()
  usePageMeta(
    'Product Management for Complex Products | Eddystone Mersey',
    'Independent Product Management for complex products and services. Product direction, user understanding, roadmaps, priorities and decisions that keep delivery focused.'
  )

  return (
    <>
      <Hero
        title="Product Management for complex products and services."
        paragraphs={[
          'I take ownership of products that need clearer direction, stronger decisions and a closer connection between what the organisation needs and what users experience.',
          'From product strategy and roadmap to priorities, backlog and delivery, I help teams understand what they are building, why it matters and what to do next.',
        ]}
        primary={{ label: 'Talk about your product' }}
      />

      <Section eyebrow="The challenge" heading="Delivery can move quickly in the wrong direction.">
        <Prose
          paragraphs={[
            'A team can deliver every item in its backlog and still fail to solve the problem. Priorities shift, decisions get made without a clear view of user needs and the product becomes a collection of features rather than something with a purpose.',
            'This is especially difficult in complex organisations. The people who understand the service, the people who own the technology and the people making strategic decisions may all see a different part of the problem.',
            'Product Management connects those perspectives and gives the product a clear direction.',
          ]}
        />
      </Section>

      <Section eyebrow="What I do" heading="Take responsibility for the product." tone="surface">
        <CardGrid
          items={[
            {
              title: 'Set direction',
              body: 'Establish what the product is for, who it serves and what it needs to achieve. Turn strategic ambition into a product vision and a direction the team can act on.',
            },
            {
              title: 'Understand users and the service',
              body: 'Work with users and frontline teams to understand their needs and the reality of the service. Look beyond individual requests to the problems people are trying to solve.',
            },
            {
              title: 'Shape the roadmap',
              body: "Make choices about what matters, what comes next and what should wait. Keep priorities connected to the product's purpose and the evidence available.",
            },
            {
              title: 'Own the backlog and decisions',
              body: 'Give delivery teams clear priorities, context and decisions. Make trade-offs visible and keep the backlog focused on the outcomes the product needs to achieve.',
            },
            {
              title: 'Work with delivery teams',
              body: 'Stay close to the work. Help teams resolve questions, test assumptions and make decisions without losing sight of the product direction.',
            },
            {
              title: 'Learn and adapt',
              body: 'Use feedback and evidence to understand what is working, what is not and what needs to change next.',
            },
          ]}
        />
      </Section>

      <Section eyebrow="How I approach Product Management" heading="The product does not exist on its own.">
        <Prose
          paragraphs={[
            'I bring service design and systems thinking into Product Management because a product sits within a wider service and organisation.',
            'Service design helps me understand the end-to-end experience: the people using the service, the teams delivering it, the handoffs and the operational work behind it.',
            'Systems thinking helps me understand the conditions shaping that experience: structures, governance, incentives, dependencies and decisions.',
            'That context matters. A product decision can make sense in isolation and still create problems elsewhere. I look at the whole picture before deciding what the product needs to do.',
          ]}
        />
      </Section>

      <Section eyebrow="Working together" tone="navy">
        <div className="mt-8">
          <TwoColumns
            dark
            items={[
              {
                title: 'Direct with your organisation',
                paragraphs: [
                  'You may need an experienced Product Manager to take ownership of a product, establish direction or give an existing team the product leadership it needs. I work with your people and delivery teams, bringing clarity to priorities and decisions.',
                ],
              },
              {
                title: 'Alongside an implementation partner',
                paragraphs: [
                  "You may have chosen a platform or appointed a delivery partner, but need independent product leadership on your side. I help represent your organisation's needs, understand the service and make sure product decisions stay connected to the outcomes you need.",
                ],
              },
            ]}
          />
        </div>
      </Section>

      <Section eyebrow="Engagement" heading="Full-time Product Management, with flexibility where it helps.">
        <Prose
          paragraphs={[
            'I primarily take on full-time contract Product Management engagements. Fractional support may also be possible where the product, team and level of responsibility make that the right arrangement.',
            'The shape of the work depends on the product and the decisions it needs.',
          ]}
        />
      </Section>

      <Contact
        heading="Does your product need clearer direction?"
        body="If you need someone to take responsibility for the product and work with your teams to move it forward, let's talk."
      />
    </>
  )
}
