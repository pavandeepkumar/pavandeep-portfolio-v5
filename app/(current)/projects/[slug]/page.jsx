import { Crumbs } from '@/tools/Shell'
import { visible } from '@/blog/data'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Frame, { seo } from '@/v6/Frame'
import { projects, name, origin, person } from '@/v6/content'
import { Artwork, Tags, arrow } from '@/v6/ui'
import icons from '@/v6/step-icons.json'
import { examples } from '@/v6/examples.mjs'
import Workflow from './Workflow'

export const dynamicParams = false
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }))
}

async function project(params) {
  const { slug } = await params
  return projects.find((p) => p.id === slug) ?? notFound()
}

function metadataFor(p) {
  return seo(
    p.path,
    p.title + ' • ' + p.field + ' case study | ' + name,
    p.summary + ' See how Pavandeep Kumar built it.',
  )
}

export async function generateMetadata({ params }) {
  return metadataFor(await project(params))
}

export default async function CaseStudy({ params }) {
  const p = await project(params)
  const next = projects[(p.index + 1) % projects.length]
  const entity = {
    '@type': 'CreativeWork',
    name: p.title,
    description: p.summary,
    url: origin + p.path,
    author: person,
    keywords: p.technologies,
  }
  return (
    <Frame metadata={metadataFor(p)} entity={entity}>
      <Crumbs items={[['Projects','/projects/'],[p.title,p.path]]}/>
      <section className="case-hero" style={{ '--tint': p.tint }}>
        <div>
          <span className="label">
            {p.field} · {p.year}
          </span>
          <h1>{p.title}</h1>
          <p>{p.summary}</p>
          <Tags items={p.stack} />
        </div>
        <div className="orbit" aria-hidden="true">
          <Artwork index={p.index} />
          <span dangerouslySetInnerHTML={{ __html: icons[p.id][0] + icons[p.id][2] }} />
        </div>
      </section>
      <Workflow example={examples[p.id]} steps={p.steps} challenge={p.challenge} index={p.index} />
      <section className="engineering">
        <div>
          <h2>
            Under the hood<em>.</em>
          </h2>
          <Tags items={p.technologies} />
        </div>
        <div>
          <details>
            <summary>How I solved it</summary>
            <p>{p.answer}</p>
            <p>{p.solution}</p>
          </details>
          <details>
            <summary>My contribution</summary>
            <ul>
              {p.whatIBuilt.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </details>
          <details>
            <summary>Follow a request through the system</summary>
            <ol>
              {p.architecture.flow.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
          </details>
          <details>
            <summary>Components and responsibilities</summary>
            {p.architecture.components.map((c) => (
              <p key={c.name}>
                <b>{c.name}</b> · {c.tech}
                <br />
                {c.role}
              </p>
            ))}
          </details>
        </div>
      </section>
      {visible.some(article=>article.project===p.id) && <section className="project-reading"><h2>Further reading</h2>
      {visible.filter(article=>article.project===p.id).slice(0,3).map(article=><Link key={article.slug} href={'/blog/'+article.slug+'/'}>{article.title} {arrow}</Link>)}</section>}
      <Link className="teaser" href={next.path}>
        Next project <b>{next.title}</b> {arrow}
      </Link>
    </Frame>
  )
}
