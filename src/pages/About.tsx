import { useRevealOnScroll } from '../hooks/useScrollAnim'
import { usePageMeta } from '../hooks/usePageMeta'
import { Hero, Section, Prose, Contact } from '../components/Blocks'

export default function About() {
  useRevealOnScroll()
  usePageMeta(
    'About Eddystone Mersey | Independent Product Management',
    'Meet Samuel Field, an independent Product Manager bringing frontline experience, product ownership and service design to complex products and services.'
  )

  return (
    <>
      <Hero
        title="Independent Product Management, led by Samuel Field."
        paragraphs={[
          'Eddystone Mersey is my independent consultancy. I work with organisations that need experienced Product Management for complex products and services.',
          'I bring product ownership, service design and systems thinking together, grounded in experience of frontline operations and the realities of delivering services.',
        ]}
      />

      <Section heading="From frontline operations to Product Management">
        <Prose
          paragraphs={[
            'I started my career as an apprentice at HM Land Registry, working in frontline operations. Within my first year, I became a lead user. I later moved into a full-time support officer role, before progressing into Product Ownership, first for one team and then across multiple teams.',
            'Over seven years, I experienced products from several perspectives, moving from frontline operations and user support into product ownership and decision-making.',
            'That progression shaped how I work. I understand the difference between how an organisation thinks a service works and what people have to do to make it work in practice.',
          ]}
        />
      </Section>

      <Section heading="There's no product without its users." tone="navy">
        <Prose
          dark
          paragraphs={[
            'I spend time with the people who use and deliver services. I want to understand their needs, the pressures they work under and the workarounds they have developed.',
            'I do not assume that frontline teams are the cause of a problem simply because they are closest to it. I look at the rules, systems, processes and decisions shaping their work.',
            'That sometimes means challenging the assumptions of senior people. I will explain what I see and what I think needs to change, even when it is uncomfortable. My responsibility is to the product and the people it needs to serve.',
          ]}
        />
      </Section>

      <Section eyebrow="How I work" heading="Product first. Whole-service perspective." tone="surface">
        <Prose
          paragraphs={[
            'I take responsibility for product direction and decisions. I use service design to understand the experience end to end, and systems thinking to understand the organisation and conditions around it.',
            'I work directly with organisations and alongside implementation partners. I am independent, hands-on and comfortable working with people at different levels, from frontline teams to senior leadership.',
            'Eddystone Mersey is deliberately an independent practice. Where a piece of work needs additional expertise, I can draw on trusted people in my professional network.',
          ]}
        />
      </Section>

      <Contact
        heading="Start a conversation."
        body="If you need independent Product Management for a complex product or service, I'd be happy to hear from you."
      />
    </>
  )
}
