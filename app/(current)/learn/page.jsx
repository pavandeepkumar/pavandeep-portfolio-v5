import Link from 'next/link'
import { ArrowRight, ArrowUpRight, BookOpen, Play, Instagram } from 'lucide-react'
import Frame, { seo } from '@/v6/Frame'
import { name, craft, profiles, person } from '@/v6/content'
import Lab from './Lab'
import s from './learn.module.css'

export const metadata = seo(
  '/learn/',
  'Learn system design with ' + name,
  'Experiment with load balancing in a live simulation, read visual engineering guides and watch Easy Explain Tech videos by Pavandeep Kumar.',
)

export default function Learn() {
  const entity = {
    '@type': 'WebApplication',
    name: 'SystemCraft',
    url: craft,
    creator: person,
    applicationCategory: 'EducationalApplication',
  }
  return (
    <Frame metadata={metadata} entity={entity}>
      <div className={s.heading}>
        <h1>Learn with me<em>.</em></h1>
        <p>Try a simulation, watch a short video or dive into a technical guide.</p>
      </div>
      <Lab />
      <section className={s.resources} aria-label="More ways to learn">
        <article>
          <span className={s.eyebrow}><Play/> Short videos</span>
          <h2>Easy Explain Tech</h2>
          <p>Everyday tech explained in bite-sized videos.</p>
          <div><Link href={profiles.YouTube}>YouTube <ArrowUpRight/></Link>
            <Link href={profiles.Instagram}><Instagram/>Instagram</Link></div>
        </article>
        <article>
          <span className={s.eyebrow}><BookOpen/> Visual guides</span>
          <h2>Engineering blog</h2>
          <p>Trace real problems with diagrams and code examples.</p>
          <div><Link href="/blog/">Browse guides <ArrowRight/></Link></div>
        </article>
      </section>
    </Frame>
  )
}
