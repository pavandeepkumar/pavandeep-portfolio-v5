import { MessagesSquare, Cable, Rocket } from 'lucide-react'
import Link from 'next/link'

export function FdeWorkflow() {
  return (
    <figure className="fde-workflow">
      {[
        [MessagesSquare, '01 · Discover', 'Watch a receptionist check a booking.'],
        [Cable, '02 · Integrate', 'Read room availability with staff permissions.'],
        [Rocket, '03 · Roll out', 'Test suggestions with one front desk.'],
      ].map(([Icon, title, text]) => (
        <div key={title}>
          <Icon aria-hidden="true"/>
          <strong>{title}</strong>
          {text}
        </div>
      ))}
    </figure>
  )
}

export function FdeDemand() {
  return (
    <figure className="fde-demand">
      <strong>New FDE job postings worldwide</strong>
      <div>January 2025 <b>Under 150</b></div>
      <span aria-hidden="true"><i style={{width:'2%'}}/></span>
      <div>October 2026 <b>Over 7,500</b></div>
      <span aria-hidden="true"><i/></span>
      <figcaption>Bars show the reported bounds on a shared scale. Source — <Link href="https://www.reveliolabs.com/news/tech/forward-deployed-engineer-jobs-salary">Revelio Labs</Link>, December 2026.</figcaption>
    </figure>
  )
}
