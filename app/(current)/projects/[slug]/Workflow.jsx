'use client'

import { useEffect, useState } from 'react'
import { Illustration, arrow } from '@/v6/ui'

export default function Workflow({ example, steps, challenge, index }) {
  const [changed, setChanged] = useState(false)
  const [step, setStep] = useState(-1)
  const playing = step >= 0 && step < steps.length
  useEffect(() => {
    if (!playing) return
    const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 750 : 1050
    const timer = setTimeout(() => setStep(step + 1), delay)
    return () => clearTimeout(timer)
  }, [step, playing, changed])
  function simulate() {
    setChanged(!changed)
    setStep(changed ? -1 : 0)
  }
  return (
    <section className={'walkthrough' + (changed ? ' changed' : '')}>
      <div className="walk-head">
        <h2>
          How it works<em>.</em>
        </h2>
        <button className="play" disabled={playing} onClick={() => setStep(0)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 4v16l13-8Z" fill="currentColor" />
          </svg>
          <span>
            {playing
              ? 'Step ' + (step + 1) + ' of ' + steps.length
              : step < 0
                ? 'Play workflow'
                : 'Replay workflow'}
          </span>
        </button>
      </div>
      <ol className="journey">
        {steps.map((label, i) => (
          <li key={label} className={step === i ? 'active' : ''}>
            <b className="step-no">0{i + 1}</b>
            <Illustration index={index * 3 + i} />
            <div>
              <h3>{label}</h3>
              <span className="reading">{(changed ? example.after : example.before)[i]}</span>
            </div>
            {i < steps.length - 1 && <span className="bridge">{arrow}</span>}
          </li>
        ))}
      </ol>
      <div className="experiment">
        <div>
          <span className="label">Example scenario</span>
          <p role="status">{changed ? example.result : challenge}</p>
        </div>
        <button onClick={simulate}>
          {changed ? (
            'Reset example ↺'
          ) : (
            <>
              {example.action} {arrow}
            </>
          )}
        </button>
      </div>
    </section>
  )
}
