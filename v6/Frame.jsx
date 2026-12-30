import Link from 'next/link'
import { origin, name, email, years, roles, date, profiles, person } from './content'
import { Icon, arrow, out, cv, badge } from './ui'
import { CopyEmail, Navigation, ReviewDialog } from './Controls'

export function seo(path, title, description) {
  return {
    title,
    description,
    alternates: { canonical: origin + path },
    twitter: {card:'summary_large_image',title,description,images:[origin+'/assets/developer-blue.webp']},
    openGraph: {
      title,
      description,
      url: origin + path,
      type: 'website',
      images: [origin + '/assets/developer-blue.webp'],
    },
  }
}

export default function Frame({ metadata, entity = person, type = 'WebPage', children }) {
  const { title, description, alternates } = metadata
  const schema = {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': alternates.canonical+'#page',
    name: title,
    description,
    url: alternates.canonical,
    mainEntity: entity,
    isPartOf: { '@type': 'WebSite', '@id':origin+'/#website', name, url: origin + '/' },
    author: person,
  }
  const contactPage = type === "ContactPage"
  const path = new URL(alternates.canonical).pathname
  return (
    <div className={path === '/' ? 'landing' : undefined}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll('<', '\\u003c') }}
      />
      <Link href="#main" className="skip">
        Skip to content
      </Link>
      <Navigation path={path} />
      <ReviewDialog>
        <form method="dialog">
          <button aria-label="Close quick review">
            <Icon id="close" />
          </button>
        </form>
        {badge}
        <h2 id="review-name">{name}</h2>
        <p>Full Stack Engineer · Ahmedabad, India</p>
        <dl>
          <dt>Experience</dt>
          <dd>{years}+ years · 15+ projects shipped</dd>
          <dt>Current role</dt>
          <dd>{roles[0][1]} at DevsTree IT Services</dd>
          <dt>Core stack</dt>
          <dd>React, TypeScript, NestJS, PostgreSQL</dd>
          <dt>Work options</dt>
          <dd>Remote, hybrid or on-site · Open to relocation</dd>
          <dt>Notice period</dt>
          <dd>Negotiable</dd>
        </dl>
        <Link className="more" href="/experience/">
          Full experience and skills →
        </Link>
        <div className="cta">
          <Link className="btn" href={'mailto:' + email}>
            Let’s talk {out}
          </Link>
          {cv}
          <CopyEmail />
        </div>
      </ReviewDialog>
      <main className="wrap" id="main">
        {children}
      </main>
      <footer id={contactPage ? undefined : "contact"} aria-labelledby={contactPage ? undefined : "contact-title"}>
        {!contactPage && <div className="postcard">
          <section className="note">
            <h2 id="contact-title">
              Let’s
              <br />
              talk<em>.</em>
            </h2>
            <p>
              <strong>Hiring a full stack engineer?</strong>
              <br />
              Tell me about your team and what you’re building.
            </p>
            <Link href="/experience/">Explore my experience {arrow}</Link>
          </section>
          <div className="recipient">
            <img
              className="postage"
              src="/assets/postage.svg"
              alt=""
              width="200"
              height="140"
              loading="lazy"
            />
            <address>
              <span>{name}</span>
              <Link className="email" href={'mailto:' + email}>
                {email}
              </Link>
            </address>
            <div className="post-actions">
              <CopyEmail />
              <Link rel="me" href={profiles.LinkedIn}>
                LinkedIn {out}
              </Link>
              {cv}
            </div>
          </div>
        </div>}
        <div className="bottom">
          <Link href="/about/">About</Link>
          <Link href="/contact/">Contact</Link>
          <Link href="/privacy/">Privacy</Link>
          <Link href="/terms/">Terms</Link>
          <span>
            © {date.getFullYear()} {name}
          </span>
          {Object.entries(profiles)
            .filter(([label]) => label !== 'LinkedIn')
            .map(([label, url]) => (
              <Link key={label} rel="me" href={url}>
                {label} {out}
              </Link>
            ))}
        </div>
      </footer>
    </div>
  )
}
