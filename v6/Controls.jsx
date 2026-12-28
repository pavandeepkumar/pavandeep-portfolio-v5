'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Icon, arrow, cv } from './ui'
import { name, email } from './content'

const nav = {
  '/': 'Home',
  '/projects/': 'Projects',
  '/experience/': 'Experience',
  '/learn/': 'Learn',
  '/blog/': 'Blog',
  '/tools/': 'Tools',
  '/versions/': 'Versions',
}

export function Navigation({ path }) {
  const [open, setOpen] = useState(false)
  const menu = useRef(null)
  const current = (href) => ((href === '/' ? path === href : path.startsWith(href)) ? 'page' : undefined)
  useEffect(() => {
    if (!open) return
    function close(e) {
      if (e.key === 'Escape') {
        setOpen(false)
        menu.current.focus()
      }
    }
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [open])
  return (
    <>
      <header>
        <div className="wrap bar">
          <Link href="/" className="brand">
            <img src="/assets/pk.svg" width="41" height="41" alt="" />
            {name}
          </Link>
          <nav id="navigation" className={open ? 'open' : ''}>
            {Object.entries(nav).map(([href, label]) => (
              <Link key={href} onClick={()=>setOpen(false)} href={href} aria-current={current(href)}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="actions">
            {cv}
            <Link className="btn" href={path === '/contact/' ? '#reach-me' : '#contact'} onClick={() => setOpen(false)}>
              Contact {arrow}
            </Link>
          </div>
          <button
            ref={menu}
            id="menu"
            aria-controls="navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>
      <nav className="dock ready" aria-label="Shortcuts">
        <Link href="/" aria-current={current('/')}>
          <Icon id="home" />
          Home
        </Link>
        <Link href="/projects/" aria-current={current('/projects/')}>
          <Icon id="projects" />
          Projects
        </Link>
        <button
          data-review
          aria-haspopup="dialog"
          onClick={() => {
            setOpen(false)
            showReview()
          }}
        >
          <Icon id="brief" />
          Review
        </button>
        <Link href="/learn/" aria-current={current('/learn/')}>
          <Icon id="learn" />
          Learn
        </Link>
        <Link href={path === '/contact/' ? '#reach-me' : '#contact'} onClick={() => setOpen(false)}>
          <Icon id="mail" />
          Contact
        </Link>
      </nav>
    </>
  )
}

function showReview(event) {
  const dialog = document.getElementById('overview')
  if (dialog?.showModal) {
    event?.preventDefault()
    dialog.showModal()
  }
}

export function ReviewButton() {
  return (
    <Link className="btn light" data-review href="/experience/" aria-haspopup="dialog" onClick={showReview}>
      <Icon id="brief" /> Quick review
    </Link>
  )
}

export function ReviewDialog({ children }) {
  return (
    <dialog
      id="overview"
      aria-labelledby="review-name"
      onClick={(e) => {
        if (e.target !== e.currentTarget) return
        const box = e.target.getBoundingClientRect()
        if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)
          e.target.close()
      }}
    >
      {children}
    </dialog>
  )
}

export function CopyEmail() {
  const [label, setLabel] = useState('Copy email')
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setLabel('Copied!')
    } catch {
      window.prompt('Copy email address', email)
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setLabel('Copy email'), 3500)
  }
  return (
    <button className="copy" data-copy={email} onClick={copy}>
      <Icon id="copy" />
      <span aria-live="polite">{label}</span>
    </button>
  )
}

export function SkySwitch() {
  const [evening, setEvening] = useState(false)
  useEffect(() => {
    try {
      setEvening(localStorage.getItem('riverfront') === 'evening')
    } catch {}
  }, [])
  useEffect(() => {
    document.body.classList.toggle('evening', evening)
    return () => document.body.classList.remove('evening')
  }, [evening])
  const label = evening ? 'Switch to daylight' : 'Switch to evening'
  return (
    <button
      className="sky-switch"
      aria-label={label}
      title={label}
      onClick={() => {
        setEvening(!evening)
        try {
          localStorage.setItem('riverfront', evening ? 'day' : 'evening')
        } catch {}
      }}
    >
      <Icon id="moon" />
      <Icon id="sun" />
    </button>
  )
}
