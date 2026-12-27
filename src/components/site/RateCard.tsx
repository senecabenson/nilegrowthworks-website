import { siteContent } from '@/content/site'

export function ReportContents() {
  return (
    <div className="paper contents">
      <h3 className="paper-title">What&rsquo;s in the report</h3>
      <ol>
        {siteContent.report.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
      <p className="mt-4 text-sm text-muted">If you don&rsquo;t move forward, you still own the playbook.</p>
    </div>
  )
}

export function RateTable() {
  return (
    <table className="rates">
      <caption className="label">Three ways to work with us</caption>
      <thead>
        <tr>
          {['Tier', 'What you get', 'Timeline', 'Price', 'Not for'].map((head) => (
            <th key={head} scope="col">
              {head}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {siteContent.services.tiers.map((tier) => (
          <tr key={tier.name}>
            <th scope="row">
              <small>{tier.tier}</small>
              {tier.name}
            </th>
            <td data-h="What you get">{tier.rate.get}</td>
            <td data-h="Timeline">{tier.rate.timeline}</td>
            <td data-h="Price" className="price">
              {tier.rate.price}
              <small>{tier.rate.priceNote}</small>
            </td>
            <td data-h="Not for" className="not">
              {tier.rate.notFor}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function RateCard() {
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,8fr)] lg:items-start">
      <ReportContents />
      <RateTable />
    </div>
  )
}
