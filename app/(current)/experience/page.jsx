import Link from 'next/link'
import { MessagesSquare, ArrowUpRight, CalendarDays, CodeXml, Database, FileText, Layers, MapPin, Rocket, Server, Monitor, Sprout, Boxes, Building2 } from 'lucide-react'
import Frame, { seo } from '@/v6/Frame'
import { name, years, profiles, roles, resume, projects, email } from '@/v6/content'
import { badge, arrow, Artwork } from '@/v6/ui'
import Journey from './Journey'
import styles from './experience.module.css'

export const metadata = seo(
  '/experience/',
  'Forward Deployed Engineer | Experience and résumé | ' + name,
  name + ' has ' + years + '+ years in software development in Ahmedabad. Explore four roles at Devstree, from React intern to software engineer, with projects and skills.',
)

const milestones = {
  'Forward Deployed Engineer': [MessagesSquare, 'Discovery', 'Integrations', 'Production rollouts'],
  'Software Engineer': [Rocket, 'NestJS', 'gRPC', 'AI tool calling'],
  'Full Stack Developer': [Layers, 'Node.js', 'PostgreSQL', 'React'],
  'React Developer': [CodeXml, 'React', 'TypeScript', 'API integration'],
  'React Intern': [Sprout, 'Figma', 'React', 'CSS'],
}

const skills = [
  [Monitor, 'Frontend', 'React, Next.js, TypeScript'],
  [Server, 'Backend', 'Node.js, NestJS, gRPC'],
  [Database, 'Data', 'PostgreSQL, Redis'],
  [Boxes, 'Infrastructure', 'Docker, AWS'],
]

function Milestone({ entry }) {
  const [period, role, description, id] = entry
  const [Icon, ...stack] = milestones[role]
  const project = projects.find(p => p.id === id)
  return (
    <li className={styles.milestone} data-current={entry === roles[0]}>
      <div className={styles.period}>
        <span className={styles.node}><Icon aria-hidden="true"/></span>
        {period}
      </div>
      <div className={styles.job}>
        <div>
          <h3>{role}</h3>
          <p>{description}</p>
          <ul className={styles.stack} aria-label="Role skills">
            {stack.map(tool => <li key={tool}>{tool}</li>)}
          </ul>
        </div>
        {role === 'Forward Deployed Engineer' ? (
          <Link className={styles.project} href="/blog/what-is-a-forward-deployed-engineer/" style={{backgroundColor:'#deeeff'}}>
            <span><small>Role guide</small>FDE explained</span>
            <img className={styles.briefcase} width="105" height="70" loading="lazy" src="/assets/experience.webp" alt=""/>
            <ArrowUpRight aria-hidden="true"/>
          </Link>
        ) : project ? (
          <Link className={styles.project} href={project.path} style={{backgroundColor:project.tint}}>
            <span><small>Case study</small>{project.title}</span>
            <Artwork index={project.index}/>
            <ArrowUpRight aria-hidden="true"/>
          </Link>
        ) : (
          <Link className={styles.project} href="/blog/pavandeep-kumar/#my-first-screens">
            <span><small>My story</small>How I started</span>
            <img width="104" height="84" loading="lazy" src="/assets/developer-blue.webp" alt=""/>
            <ArrowUpRight aria-hidden="true"/>
          </Link>
        )}
      </div>
    </li>
  )
}

export default function Experience() {
  return (
    <Frame metadata={metadata}>
      <div className={styles.career}>
        <section className={styles.hero} aria-labelledby="experience">
          <div className={styles.intro}>
            <div className={styles.location}>
              {badge}
              <span><MapPin aria-hidden="true"/>Ahmedabad, India</span>
            </div>
            <h1 id="experience">Experience<em>.</em></h1>
            <p>I’m a Forward Deployed Engineer (FDE) at DevsTree IT. I work with customers from discovery through rollout.</p>
            <ul className={styles.stats}>
              <li><CalendarDays aria-hidden="true"/><strong>{years}+</strong> years</li>
              <li><Boxes aria-hidden="true"/><strong>15+</strong> projects shipped</li>
              <li><Layers aria-hidden="true"/><strong>{roles.length}</strong> roles</li>
            </ul>
            <div className={styles.actions}>
              <Link className="btn" href={resume} target="_blank" rel="noopener">
                <FileText aria-hidden="true"/>View résumé <ArrowUpRight aria-hidden="true"/>
              </Link>
              <Link className="btn light" href={profiles.LinkedIn}>
                <span className={styles.linkedin} aria-hidden="true">in</span>LinkedIn <ArrowUpRight aria-hidden="true"/>
              </Link>
            </div>
          </div>
          <div className={styles.art} aria-hidden="true">
            <svg viewBox="0 0 500 320"><path d="M5 237C110 292 137 183 77 198S84 309 259 254 368 87 483 62"/></svg>
            <img width="1050" height="700" fetchPriority="high" src="/assets/experience.webp" alt=""/>
          </div>
        </section>
        <Journey company={<><Building2 aria-hidden="true"/> DevsTree IT Services Pvt. Ltd.</>}>
          {roles.map(entry => <Milestone key={entry[1]} entry={entry}/>)}
        </Journey>
        <section className={styles.skills} aria-labelledby="skills">
          <h2 id="skills">Core technologies<em>.</em></h2>
          <ul>
            {skills.map(([Icon, group, list]) => (
              <li key={group}><Icon aria-hidden="true"/><h3>{group}</h3><p>{list}</p></li>
            ))}
          </ul>
        </section>
        <section className={styles.hiring}>
          <div>
            <h2>Open to new roles<em>.</em></h2>
            <p>I’m open to remote, hybrid and on-site work, including relocation. My notice period is negotiable.</p>
          </div>
          <Link className="btn" href={'mailto:' + email}>Let’s talk {arrow}</Link>
        </section>
      </div>
    </Frame>
  )
}
