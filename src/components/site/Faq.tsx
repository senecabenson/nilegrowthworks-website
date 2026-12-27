import { JsonLd } from '@/components/seo/JsonLd'
import { Section } from '@/components/site/Section'
import { buildFaqSchema } from '@/lib/schema'

interface FaqProps {
  faq: readonly { question: string; answer: string }[]
  title?: string
  tone?: 'page' | 'alt'
  children?: React.ReactNode
}

export function Faq({ faq, title = 'Straight answers before you book.', tone = 'alt', children }: FaqProps) {
  return (
    <Section tone={tone} label="Questions, answered" title={title}>
      <JsonLd data={buildFaqSchema([...faq])} />
      <div className="ledger ledger-two">
        {faq.map((item) => (
          <div key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </div>
        ))}
      </div>
      {children}
    </Section>
  )
}
