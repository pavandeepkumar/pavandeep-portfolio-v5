import Link from 'next/link'
import Frame, { seo } from '@/v6/Frame'
import { projects as caseStudies, name, origin } from '@/v6/content'
import { Tags, Artwork, out } from '@/v6/ui'
import Filter from './Filter'

const projects = [
  {
    id: 'aws-cloud-city',
    title: 'AWS Cloud City',
    field: 'Interactive learning',
    tint: '#ffebcc',
    tags: ['Education'],
    technologies: ['AWS', 'IAM', 'EC2', 'SAA-C03'],
    stack: ['AWS', 'SAA-C03'],
    summary: 'Explore 21 places in a virtual city, then test your AWS Solutions Architect Associate knowledge with a mock exam.',
    path: 'https://aws-saa-visual.vercel.app/',
    art: <CloudCityArt />,
  },
  ...caseStudies,
]

function CloudCityArt() {
  return (
    <svg className="object new-art" viewBox="0 0 120 120" aria-hidden="true"
      style={{ height: 'auto', stroke: '#332754', strokeWidth: 4 }}>
      <path fill="#fff" d="M28 72a19 19 0 0 1-2-38 24 24 0 0 1 46-5 15 15 0 0 1 22 13 15 15 0 0 1 0 30Z" />
      <path fill="#ffae42" d="M17 102V63h27v39zm59 0V54h26v48z" />
      <path fill="#9179ef" d="M42 102V43l34-12v71z" />
      <path strokeLinecap="round" d="M10 102h100M29 75h3m-3 12h3m55-20h4m-4 12h4m-4 12h4M54 53h10M54 65h10M54 77h10M59 91v10" />
    </svg>
  )
}

export const metadata = seo(
  '/projects/',
  'Software projects | ' + name,
  'Explore software projects by Pavandeep Kumar, with visual walkthroughs, architecture and implementation details.',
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
      url: new URL(p.path, origin).href,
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
              {p.art ?? <Artwork index={p.index} />}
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
