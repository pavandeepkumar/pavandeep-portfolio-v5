import Link from 'next/link'
import { ArrowUpRight, BriefcaseBusiness, CodeXml, Mail, MapPin, MessageSquareText, Send } from 'lucide-react'
import Frame, { seo } from '@/v6/Frame'
import { email, name, profiles } from '@/v6/content'
import { CopyEmail } from '@/v6/Controls'
import { badge, cv, out } from '@/v6/ui'
import { Crumbs } from '@/tools/Shell'
import s from './contact.module.css'

export const metadata = seo(
  '/contact/',
  'Contact Pavandeep Kumar | Full Stack Engineer',
  'Email Pavandeep Kumar in Ahmedabad about engineering roles, project collaboration or feedback on a developer tool.',
)

const topics = [
  {
    icon: BriefcaseBusiness,
    label: 'Hiring',
    description: 'Tell me about the role, team and location.',
    subject: 'Engineering opportunity',
    body: 'Role and team\n\nLocation or remote setup\n\nWhat we’re building',
  },
  {
    icon: CodeXml,
    label: 'Project idea',
    description: 'Share your idea and where you need help.',
    subject: 'Project collaboration',
    body: 'What I’m building\n\nWho it’s for\n\nWhere I could use help',
  },
  {
    icon: MessageSquareText,
    label: 'Tool feedback',
    description: 'Include the tool, browser and an example without private data.',
    subject: 'Portfolio tool feedback',
    body: 'Tool and browser\n\nSteps to reproduce (please omit private data)\n\nExpected and actual result',
  },
]

export default function Contact() {
  return (
    <div className={s.sky}>
      <Frame metadata={metadata} type="ContactPage">
        <Crumbs items={[[ 'Contact', '/contact/' ]]}/>
        <section className={s.postcard} id="reach-me" aria-labelledby="contact-title">
          <div className={s.message}>
            {badge}
            <h1 id="contact-title">Let’s talk<em>.</em></h1>
            <p>I’m Pavandeep, a full stack engineer. Have a role in mind, a project to build or a question about my work?</p>
            <Link className={s.email} href={'mailto:' + email}><Mail/>{email}</Link>
            <div className={s.actions}>
              <Link className="btn" href={'mailto:' + email}><Send/>Send email</Link>
              <CopyEmail/>
            </div>
            <div className={s.profiles}>
              <Link href={profiles.LinkedIn} rel="me">LinkedIn {out}</Link>
              <Link href={profiles.GitHub} rel="me">GitHub {out}</Link>
              {cv}
            </div>
          </div>
          <div className={s.picture}>
            <img className={s.stamp} src="/assets/postage.svg" width="200" height="140" alt=""/>
            <img className={s.portrait} src="/assets/developer-blue.webp" width="1376" height="1108"
              alt="" fetchPriority="high"/>
            <div className={s.signature}>
              <strong>{name}</strong><span><MapPin/> Ahmedabad, India</span>
            </div>
          </div>
        </section>
        <section className={s.topics} aria-labelledby="topics-title">
          <h2 id="topics-title">Start with a topic<em>.</em></h2>
          <p>Choose one to open a draft in your email app.</p>
          <div className={s.cards}>
            {topics.map(({icon: Icon,label,description,subject,body})=>(
              <Link key={label} href={'mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent('Hi Pavandeep,\n\n'+body+'\n')}>
                <span className={s.symbol}><Icon/></span>
                <span><strong>{label}</strong><span>{description}</span></span>
                <ArrowUpRight/>
              </Link>
            ))}
          </div>
        </section>
      </Frame>
    </div>
  )
}
