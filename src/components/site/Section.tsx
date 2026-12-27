import { cn } from '@/lib/cn'

const tones = {
  page: '',
  alt: 'sec-alt',
  navy: 'band',
  deep: 'band band-deep',
}

interface SectionProps {
  tone?: keyof typeof tones
  id?: string
  label?: string
  title?: React.ReactNode
  lede?: React.ReactNode
  className?: string
  children?: React.ReactNode
}

export function Section({ tone = 'page', id, label, title, lede, className, children }: SectionProps) {
  return (
    <section id={id} className={cn('sec', tones[tone], className)}>
      <div className="wrap">
        {title && (
          <div className="sec-head">
            {label && <p className="label">{label}</p>}
            <h2>{title}</h2>
            {lede && <p className="lede">{lede}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
