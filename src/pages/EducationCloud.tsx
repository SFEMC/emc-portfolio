import { useRevealOnScroll } from '../hooks/useScrollAnim'
import { usePageMeta } from '../hooks/usePageMeta'
import { Hero, Section, Prose, CardGrid, TwoColumns, Contact } from '../components/Blocks'

export default function EducationCloud() {
  useRevealOnScroll()
  usePageMeta(
    'Salesforce Education Cloud Product Management | Eddystone Mersey',
    'Independent, university-side Product Management for Salesforce Education Cloud. Connecting university services, product decisions and implementation.'
  )

  return (
    <>
      <Hero
        title="University-side Product Management for Salesforce Education Cloud."
        paragraphs={[
          'Education Cloud needs to work for the university using it, not the other way around.',
          'I provide independent Product Management from the university side of an Education Cloud implementation. I connect institutional priorities, the services your university provides and the needs of staff and students with the decisions shaping the platform.',
        ]}
        primary={{ label: 'Talk about Education Cloud' }}
      />

      <Section eyebrow="The challenge" heading="Your university is more than its data model.">
        <Prose
          paragraphs={[
            'Education Cloud provides a platform and a model for supporting education institutions. Your university has its own services, structures, policies, relationships and ways of working. Those have developed over time and do not always fit neatly into a standard platform model.',
            'The challenge is not simply configuring the technology. It is understanding how the university works, deciding what needs to change and making sure the product supports the services people rely on.',
            "Your implementation partner understands the platform. Your staff understand their work. Someone needs to connect those perspectives and represent the university's product interests throughout the implementation.",
          ]}
        />
      </Section>

      <Section eyebrow="Your side of the build" heading="Independent Product Management, grounded in the university." tone="surface">
        <Prose
          paragraphs={[
            "I work on the university side, helping define what the product needs to do and making sure implementation decisions reflect the institution's needs.",
          ]}
        />
        <CardGrid
          items={[
            {
              title: 'Understand the service',
              body: "Build a clear picture of the university's services, users, teams and operating context. Look beyond one process or department to understand how the parts connect and where the experience crosses organisational boundaries.",
            },
            {
              title: 'Set product direction',
              body: 'Translate institutional priorities and service needs into product direction. Make choices about scope, priorities and what the university needs from the platform.',
            },
            {
              title: 'Own product decisions and priorities',
              body: 'Shape and manage the backlog, clarify requirements and acceptance criteria, make trade-offs and give the implementation team the decisions it needs.',
            },
            {
              title: 'Work with the implementation partner',
              body: 'Provide a clear university-side product perspective. Connect platform decisions to the service and operational context, and make sure questions are resolved by the right people.',
            },
            {
              title: 'Prepare for the service that follows',
              body: 'Keep the needs of staff and students in view as the product develops. Consider how changes affect roles, processes and the wider service the university must operate.',
            },
          ]}
        />
      </Section>

      <Section eyebrow="Who I work with" tone="navy">
        <div className="mt-8">
          <TwoColumns
            dark
            items={[
              {
                title: 'Directly with universities',
                paragraphs: [
                  "You may be preparing for Education Cloud, already implementing it or looking at how to get more from the platform. I provide independent Product Management that represents the university's needs and connects the implementation to its services and priorities.",
                ],
              },
              {
                title: 'Alongside Salesforce and implementation partners',
                paragraphs: [
                  "You may need experienced university-side Product Management to work alongside your account and delivery teams. I bring an understanding of institutional services and product ownership, helping connect the platform and implementation to the university's context.",
                ],
              },
            ]}
          />
        </div>
      </Section>

      <Section eyebrow="A wider university view" heading="The student experience does not belong to one department.">
        <Prose
          paragraphs={[
            "A student's relationship with a university can span recruitment, application, admissions, finance, academic departments, compliance, student records, accommodation, support and learning services.",
            'The platform is only one part of that picture. Product decisions need to account for the services and teams around it, as well as the people moving between them.',
            "My approach starts with understanding the university's own service and the role the platform needs to play within it.",
          ]}
        />
      </Section>

      <Section eyebrow="What I bring" heading="Product Management from the university side." tone="surface">
        <Prose
          paragraphs={[
            'I bring Product Management, service design and systems thinking to Education Cloud work. I understand how to connect user needs and operational realities to product decisions, roadmaps and delivery.',
            'I work alongside Salesforce and implementation partners. I do not sell licences or provide platform configuration, development or architecture services.',
          ]}
        />
      </Section>

      <Contact
        heading="Planning an Education Cloud implementation?"
        body="Whether you're a university or an implementation partner, let's talk about the product leadership the work needs."
      />
    </>
  )
}
