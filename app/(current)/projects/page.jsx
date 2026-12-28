import Link from 'next/link'
import Frame, { seo } from '@/v6/Frame'
import { projects, name, origin } from '@/v6/content'
import { Tags, Artwork, out } from '@/v6/ui'
import Filter from './Filter'

export const metadata = seo(
  '/projects/',
  'Software projects | ' + name,
  'Explore eight software projects by Pavandeep Kumar, with visual walkthroughs, architecture and implementation details.',
)
const list = projects.map((p) => ({
  tags: p.tags,
  search: [
    p.title,
    p.field,
    ...p.tags,
    ...p.technologies,
    p.technologies.includes('NestJS') ? 'Node.js' : '',
    p.summary,
  ]
    .join(' ')
    .toLowerCase(),
}))

export default function Projects() {
  const entity = {
    '@type': 'ItemList',
    itemListElement: projects.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: origin + p.path,
      name: p.title,
    })),
  }
  return (
    <Frame metadata={metadata} entity={entity} type="CollectionPage">
      <h1>
        Projects<em>.</em>
      </h1>
      <Filter list={list}>
        {projects.map((p) => (
          <Link key={p.id} className="card" style={{ '--tint': p.tint }} href={p.path}>
            <div className="cover">
              <div>
                <span className="label">{p.field}</span>
                <h3>{p.title}</h3>
              </div>
              <Artwork index={p.index} />
            </div>
            <p>{p.summary}</p>
            <div className="card-foot">
              <Tags items={p.stack} />
              {out}
            </div>
          </Link>
        ))}
      </Filter>
    </Frame>
  )
}
