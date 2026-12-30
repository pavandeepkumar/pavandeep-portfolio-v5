import Link from 'next/link'
import { ArrowRight, ArrowUpRight, BookOpen, Cloud, Play, Instagram } from 'lucide-react'
import Frame, { seo } from '@/v6/Frame'
import { name, craft, cloudCity, profiles, person } from '@/v6/content'
import Lab from './Lab'
import s from './learn.module.css'

export const metadata = seo(
  '/learn/',
  'Learn AWS and system design with ' + name,
  'Study AWS with Cloud City, simulate load balancing in SystemCraft and explore visual engineering guides by Pavandeep Kumar.',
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
      <section className={s.aws}>
        <span className={s.eyebrow}><Cloud /> Cloud computing</span>
        <h2>AWS Cloud City</h2>
        <p>Explore 21 places in a virtual city to prepare for the AWS Solutions Architect Associate exam (SAA-C03).</p>
        <div className="cta">
          <Link className="btn" href={cloudCity}>Explore Cloud City <ArrowUpRight /></Link>
          <Link href="/learn/aws/">AWS study guide <ArrowRight /></Link>
        </div>
      </section>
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
