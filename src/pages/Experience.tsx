import { useRevealOnScroll } from '../hooks/useScrollAnim'
import { usePageMeta } from '../hooks/usePageMeta'
import { Hero, Section, Prose, MoreLink, TwoColumns, Contact } from '../components/Blocks'

export default function Experience() {
  useRevealOnScroll()
  usePageMeta(
    'Product Management Experience | Eddystone Mersey',
    'Product Management experience across complex products, services and technology change in government and higher education.'
  )

  return (
    <>
      <Hero
        title="Product Management grounded in complex services and real work."
        paragraphs={[
          'My experience spans frontline operations, product ownership and the delivery of services and technology in complex organisations.',
          'I bring an understanding of the people doing the work, the systems they work within and the product decisions that connect the two.',
        ]}
      />

      <Section eyebrow="Independent consultancy" heading="Product Management on the organisation's side.">
        <Prose
          paragraphs={[
            'I provide independent Product Management for organisations working through complex product and service change.',
            'My current specialist work includes university-side Product Management for Salesforce Education Cloud. I work with institutional teams and implementation partners to connect university services and priorities with product direction and delivery.',
            'Client details and project specifics are confidential, so I do not publish identifiable case studies from current engagements.',
          ]}
        />
      </Section>

      <Section eyebrow="Previous professional experience" tone="surface">
        <div className="mt-8">
          <TwoColumns
            items={[
              {
                title: 'Government services and products',
                paragraphs: [
                  'I have worked across government product and service delivery, including leading the development of a complex service from its early stages through to live operation. This involved working across organisational boundaries and connecting policy, operational needs, technology and the people delivering the service.',
                ],
              },
              {
                title: 'Product roles in a large operational organisation',
                paragraphs: [
                  'I spent seven years at HM Land Registry. I started in frontline operations, moved into the product world within my first year and progressed through lead-user, support and Product Owner roles.',
                  'I worked first with an individual team and later across multiple teams. That experience gave me a view of products from both sides: the people using and supporting them, and the people responsible for product direction and decisions.',
                  'A team I worked with received a Real Innovation Technology Award for a 40% improvement in operational efficiency. This was a team achievement, not an individual result.',
                ],
              },
            ]}
          />
        </div>
      </Section>

      <Section eyebrow="How that experience shapes my work" heading="There's no product without its users." tone="navy">
        <Prose
          dark
          paragraphs={[
            'I have worked close to frontline operations. I know that the process described in a document is not always the process people have to make work.',
            'When a service struggles, it is easy to blame the people at the front of it. Often they are working hard within rules, systems and constraints they did not create.',
            'I take the time to understand what is happening in practice, listen to the people doing the work and challenge assumptions when the evidence points somewhere else.',
            'That perspective stays with me as a Product Manager. The product needs to work for the people who use it and the people who deliver the service around it.',
          ]}
        />
      </Section>

      <Section eyebrow="Independent projects" heading="Things I've built.">
        <Prose
          paragraphs={[
            'Alongside client and professional work, I build and explore independent projects. They give me space to experiment with technology, test ideas and learn by making things.',
          ]}
        />
        <MoreLink label="Things I've Built" to="/things-ive-built" />
      </Section>

      <Contact
        heading="Talk about the product work you need."
        body="If you need experienced Product Management for a complex product or service, let's talk."
      />
    </>
  )
}
