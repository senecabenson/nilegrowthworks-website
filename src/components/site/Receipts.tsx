import { siteContent } from '@/content/site'

/** What the founder built before. */
export function Receipts() {
  return (
    <ul className="receipts">
      {siteContent.receipts.map((r) => (
        <li key={r.what} className="paper receipt">
          <h3>{r.source}</h3>
          <p className="what">{r.what}</p>
          <p className="big num">{r.big}</p>
          <p className="note">{r.note}</p>
          <p className="status">{r.status}</p>
        </li>
      ))}
    </ul>
  )
}
