import Link from 'next/link'
import Frame, { seo } from '@/v6/Frame'
import { name, bio, years, projects, craft, cloudCity, profiles } from '@/v6/content'
import { Artwork, Illustration, arrow, out, badge } from '@/v6/ui'
import { CopyEmail, ReviewButton, SkySwitch } from '@/v6/Controls'
import { riverfront } from '@/v6/riverfront.mjs'
import { examples } from '@/v6/examples.mjs'
import { marks } from '@/v6/marks'
import { scenes } from '@/v6/scenes'
import Demo from '@/v6/Demo'

export const metadata = seo('/', name + ' | Full Stack Software Engineer', bio)

export default function Home() {
  return (
    <Frame metadata={metadata} type="ProfilePage">
      <section className="hero">
        <div className="river" aria-hidden="true" dangerouslySetInnerHTML={{ __html: riverfront }} />
        <div className="intro">
          <div className="availability">
            {badge}
            <span>Ahmedabad, India</span>
            <SkySwitch />
          </div>
          <h1>
            Pavandeep Kumar
            <br />
            <em>Full Stack Engineer.</em>
          </h1>
          <p>I build web apps and the systems behind them, from ride matching to AI trip planning.</p>
          <div className="cta">
            <Link className="btn" href="/projects/">
              View projects {arrow}
            </Link>
            <Link className="btn" href={cloudCity}>Learn AWS {out}</Link>
            <ReviewButton />
            <CopyEmail />
          </div>
        </div>
        <img width="1376" height="1108" src="/assets/developer-blue.webp" alt="" fetchPriority="high" />
      </section>
      <section className="highlights" aria-label="Career highlights">
        <Link className="milestone" href="/experience/">
          <Illustration index={9} />
          <span>
            <strong>{years}+ years</strong>of experience
          </span>
          {out}
        </Link>
        <Link className="milestone" href="/projects/">
          <Illustration index={24} />
          <span>
            <strong>15+ projects</strong>shipped
          </span>
          {out}
        </Link>
        <div className="stations" role="group" aria-label="Browse projects by technology">
          {Object.entries(marks).map(([tech, mark]) => (
            <Link
              key={tech}
              href={'/projects/?q=' + encodeURIComponent(tech)}
              aria-label={'View ' + tech + ' projects'}
            >
              <svg viewBox="0 0 32 32" aria-hidden="true" dangerouslySetInnerHTML={{ __html: mark }} />
              {tech}
            </Link>
          ))}
        </div>
      </section>
      <section className="selected" id="selected" aria-labelledby="selected-title">
        <div className="heading">
          <h2 id="selected-title">
            Selected projects<em>.</em>
          </h2>
          <Link href="/projects/">
            All {projects.length} projects {arrow}
          </Link>
        </div>
        <div className="demo-grid">
          {projects
            .filter((p) => scenes[p.id])
            .map(({ id, index, path, summary, title, field, tint }) => (
              <Demo key={id} {...{ id, path, summary, title, field, tint }} example={examples[id]}>
                <span aria-hidden="true">
                  <span className="scene-art" dangerouslySetInnerHTML={{ __html: scenes[id] }} />
                  <Artwork index={index} />
                </span>
              </Demo>
            ))}
        </div>
      </section>
      <section className="study" id="learn" aria-labelledby="study-title">
        <div className="heading">
          <h2 id="study-title">
            Learn with me<em>.</em>
          </h2>
          <Link href="/learn/">Open the lab {arrow}</Link>
        </div>
        <div className="lessons">
          <article className="systems">
            <span className="lesson-art" aria-hidden="true"></span>
            <div className="label">Interactive lessons</div>
            <h3>SystemCraft</h3>
            <p>Send a burst of traffic, stop a server and watch the load shift.</p>
            <div>
              <Link href="/learn/">Try the simulator {arrow}</Link>
              <Link href={craft}>SystemCraft {out}</Link>
            </div>
          </article>
          <article className="videos">
            <span className="lesson-art" aria-hidden="true"></span>
            <div className="label">Short videos</div>
            <h3>Easy Explain Tech</h3>
            <p>See how everyday technology works in short, visual explanations.</p>
            <div>
              <Link href={profiles.YouTube}>YouTube {out}</Link>
              <Link href={profiles.Instagram}>Instagram {out}</Link>
            </div>
          </article>
        </div>
      </section>
      <Link className="teaser" href="/blog/">Engineering blog <b>Explore visual guides</b> {arrow}</Link>
    </Frame>
  )
}
