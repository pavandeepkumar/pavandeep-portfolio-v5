'use client'

import { useState } from 'react'
import { craft } from '@/v6/content'
import { out } from '@/v6/ui'

export default function Lab() {
  const [spike, setSpike] = useState(false)
  const [offline, setOffline] = useState(false)
  const total = spike ? 270 : 120
  const count = offline ? 2 : 3
  const served = Math.min(count * 100, total)
  return (
    <section className="lab">
      <div>
        <span className="label">SystemCraft · Load balancing</span>
        <h2>Can you keep up?</h2>
        <p>
          Each server can handle 100 requests per second. What happens when traffic spikes and a server goes
          offline?
        </p>
        <div className="pills" id="controls">
          <button aria-pressed={spike} onClick={() => setSpike(!spike)}>
            {spike ? 'Reset traffic' : 'Spike traffic'}
          </button>
          <button aria-pressed={offline} onClick={() => setOffline(!offline)}>
            {offline ? 'Restore server' : 'Stop server'}
          </button>
        </div>
        <a href={craft}>Explore SystemCraft {out}</a>
      </div>
      <div>
        <div className="servers">
          {[1, 2, 3].map((n) => (
            <div key={n}>
              <span>Server {n}</span>
              <meter
                min="0"
                max="100"
                value={n <= count ? served / count : 0}
                aria-label={'Server ' + n + ' utilization'}
              ></meter>
              <b>{n <= count ? served / count + '%' : 'Offline'}</b>
            </div>
          ))}
        </div>
        <p role="status" id="served">
          {served} of {total} requests served per second.
          {served < total ? ' Restore the third server to handle the extra traffic.' : ''}
        </p>
      </div>
    </section>
  )
}
