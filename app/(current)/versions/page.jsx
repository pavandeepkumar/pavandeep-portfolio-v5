import Link from 'next/link'
import Frame, { seo } from '@/v6/Frame'
import { versions } from '@/versions'
import { arrow } from '@/v6/ui'
import styles from './versions.module.css'

export const metadata = seo(
  '/versions/',
  'Portfolio versions | Pavandeep Kumar',
  'Explore the V6 and V5 portfolios of Pavandeep Kumar, featuring interactive project walkthroughs and architecture diagrams.',
)

export default function Versions() {
  const displayed = versions.filter(({ id }) => id === 'v6' || id === 'v5')
  return (
    <Frame metadata={metadata} type="CollectionPage">
      <h1>
        Portfolio versions<em>.</em>
      </h1>
      <div className={styles.grid}>
        {displayed.map(({ id, href, title, description }) => (
          <Link key={id} className={styles.card} href={href}>
            <div className={styles.browser}>
              <div>
                <i />
                <i />
                <i />
                <span>pavandeep.in{href}</span>
              </div>
              <img
                src={'/previews/' + id + '.webp'}
                alt=""
                width="1000"
                height="550"
                loading="eager"
              />
            </div>
            <div className={styles.caption}>
              <span className="label">{id} &middot; {href === '/' ? 'Current' : 'Archive'}</span>
              <h2>
                {title} {arrow}
              </h2>
              <p>{description}</p>
            </div>
          </Link>
        ))}
      </div>
    </Frame>
  )
}
