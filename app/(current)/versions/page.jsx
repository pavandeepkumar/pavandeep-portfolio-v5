import Frame, { seo } from '@/v6/Frame'
import { versions } from '@/versions'
import { arrow } from '@/v6/ui'
import styles from './versions.module.css'

export const metadata = seo(
  '/versions/',
  'Portfolio versions | Pavandeep Kumar',
  'Explore how Pavandeep Kumar’s portfolio evolved from early layouts to interactive project walkthroughs.',
)

export default function Versions() {
  return (
    <Frame metadata={metadata} type="CollectionPage">
      <h1>
        Portfolio versions<em>.</em>
      </h1>
      <div className={styles.grid}>
        {versions.map(({ id, href, title, description }, i) => (
          <a className={styles.card} key={id} href={href}>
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
                loading={i > 1 ? 'lazy' : 'eager'}
              />
            </div>
            <div className={styles.caption}>
              <span className="label">
                {id} · {i === 0 ? 'Current' : 'Archive'}
              </span>
              <h2>
                {title} {arrow}
              </h2>
              <p>{description}</p>
            </div>
          </a>
        ))}
      </div>
    </Frame>
  )
}
