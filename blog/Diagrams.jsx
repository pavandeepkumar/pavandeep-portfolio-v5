export function Relationships() {
  return <figure className="schema-blog">
    <div><strong>departures</strong><span>id · primary key</span><span>remaining ≥ 0</span></div>
    <b>1 → many</b>
    <div><strong>reservations</strong><span>departure_id → departures.id</span><span>passenger_id + request_id · unique</span></div>
    <figcaption>One departure owns capacity. Each confirmed attempt adds one reservation.</figcaption>
  </figure>
}

export function PaymentSequence() {
  return <figure className="timeline-blog">
    <div><strong>Order API</strong><strong>Stripe</strong></div>
    <ol>
      <li>Create intent with manual capture →</li>
      <li>← Authorization confirmed</li>
      <li>Seller approves, request capture →</li>
      <li>← Capture response or verified event</li>
    </ol>
    <figcaption>Either confirmation channel can arrive first. Apply the paid transition once.</figcaption>
  </figure>
}
