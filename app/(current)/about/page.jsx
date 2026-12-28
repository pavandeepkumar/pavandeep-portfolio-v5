import Link from 'next/link'
import Frame,{seo} from '@/v6/Frame'
import {name,bio,years} from '@/v6/content'
import {Crumbs} from '@/tools/Shell'

export const metadata=seo('/about/','About '+name+' | Full Stack Engineer',bio)
export default function About(){
  return <Frame metadata={metadata} type="ProfilePage">
    <Crumbs items={[['About','/about/']]}/>
    <section className="identity-page">
      <div><span className="label">Ahmedabad, India</span>
        <h1>About Pavandeep Kumar<em>.</em></h1>
        <p>I’m a full stack engineer with {years}+ years of experience building React interfaces and Node.js services. I like working on the decisions behind a screen, from who gets the last seat to what happens when a payment notification arrives twice.</p>
        <div className="cta"><Link className="btn" href="/experience/">Work experience →</Link><Link href="/contact/">Get in touch →</Link></div>
      </div>
      <img src="/assets/developer-blue.webp" width="1376" height="1108" alt=""/>
    </section>
    <section className="policy-page"><h2>How I explain my work</h2>
      <p>Start with the <Link href="/projects/mitgo/">ride-sharing walkthrough</Link> to see a booking decision in action. The <Link href="/blog/">engineering blog</Link> explores the implementation trade-offs with educational examples. You can also <Link href="/learn/">experiment with load balancing</Link>.</p>
    </section>
  </Frame>
}
