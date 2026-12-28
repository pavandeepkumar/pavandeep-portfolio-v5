import Link from 'next/link'
import Frame, { seo } from '@/v6/Frame'
import { name, years, profiles, roles, email } from '@/v6/content'
import { badge, out, arrow, cv, Tags } from '@/v6/ui'

export const metadata = seo(
  '/experience/',
  'Experience and résumé | ' + name,
  name +
    ' has ' +
    years +
    '+ years in full stack development. Review work history, technical skills, location and availability.',
)

export default function Experience() {
  return (
    <Frame metadata={metadata}>
      <h1>
        Experience<em>.</em>
      </h1>
      <div className="profile">
        <div>
          {badge}
          <h2>Full Stack Engineer</h2>
          <p>{years}+ years in software development · 15+ projects shipped</p>
          <p>
            Based in Ahmedabad, India. Open to relocation and remote, hybrid or on-site roles. My notice
            period is negotiable.
          </p>
          <div className="cta">
            {cv}
            <Link className="btn" href={'mailto:' + email}>
              Let’s talk {out}
            </Link>
          </div>
        </div>
        <div>
          <h3>Core technologies</h3>
          <Tags
            items={[
              'TypeScript',
              'React',
              'Next.js',
              'Node.js',
              'NestJS',
              'PostgreSQL',
              'Redis',
              'Docker',
              'AWS',
              'gRPC',
              'AI tool calling',
            ]}
          />
          <Link href={profiles.LinkedIn}>LinkedIn {out}</Link>
        </div>
      </div>
      <h2 className="company">Devstree IT Services Pvt. Ltd.</h2>
      {roles.map(([period, role, desc, id, title]) => (
        <div className="role" key={role}>
          <b>{period}</b>
          <div>
            <h3>{role}</h3>
            <p>{desc}</p>
            {id && (
              <Link href={'/projects/' + id + '/'}>
                See {title} {arrow}
              </Link>
            )}
          </div>
        </div>
      ))}
    </Frame>
  )
}
