import { origin, name, email, years, date, profiles, person } from './content'
import { Icon, arrow, out, cv, badge } from './ui'
import { CopyEmail, Navigation, ReviewDialog } from './Controls'

export function seo(path, title, description) {
  return {
    title,
    description,
    alternates: { canonical: origin + path },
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
    name: title,
    description,
    url: alternates.canonical,
    mainEntity: entity,
    isPartOf: { '@type': 'WebSite', name, url: origin + '/' },
    author: person,
  }
  const path = new URL(alternates.canonical).pathname
  return (
    <div className={path === '/' ? 'landing' : undefined}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll('<', '\\u003c') }}
      />
      <a href="#main" className="skip">
        Skip to content
      </a>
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
          <dd>Software Engineer at Devstree IT Services</dd>
          <dt>Core stack</dt>
          <dd>React, TypeScript, NestJS, PostgreSQL</dd>
          <dt>Work options</dt>
          <dd>Remote, hybrid or on-site · Open to relocation</dd>
          <dt>Notice period</dt>
          <dd>Negotiable</dd>
        </dl>
        <a className="more" href="/experience/">
          Full experience and skills →
        </a>
        <div className="cta">
          <a className="btn" href={'mailto:' + email}>
            Let’s talk {out}
          </a>
          {cv}
          <CopyEmail />
        </div>
      </ReviewDialog>
      <main className="wrap" id="main">
        {children}
      </main>
      <footer id="contact" aria-labelledby="contact-title">
        <div className="postcard">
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
            <a href="/experience/">Explore my experience {arrow}</a>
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
              <a className="email" href={'mailto:' + email}>
                {email}
              </a>
            </address>
            <div className="post-actions">
              <CopyEmail />
              <a rel="me" href={profiles.LinkedIn}>
                LinkedIn {out}
              </a>
              {cv}
            </div>
          </div>
        </div>
        <div className="bottom">
          <span>
            © {date.getFullYear()} {name}
          </span>
          {Object.entries(profiles)
            .filter(([label]) => label !== 'LinkedIn')
            .map(([label, url]) => (
              <a key={label} rel="me" href={url}>
                {label} {out}
              </a>
            ))}
        </div>
      </footer>
    </div>
  )
}
