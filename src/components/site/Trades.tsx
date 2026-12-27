import Link from 'next/link'
import { tradeExample } from '@/content/calculator'
import { servicePages } from '@/content/services-data'

export function Trades() {
  return (
    <ul className="trades">
      {servicePages.map((page) => {
        const example = tradeExample(page.trade)
        return (
          <li key={page.slug}>
            <Link href={`/services/${page.slug}`}>
              <span className="t">{page.vertical}</span>
              <span className="n num">
                {example.amount}
                <small>a month, example</small>
              </span>
              <span className="d">
                {page.example.replace('{n}', String(example.missed)).replace('{ticket}', example.ticket)}
              </span>
              <span className="go">Open</span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
