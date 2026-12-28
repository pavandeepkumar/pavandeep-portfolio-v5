import Frame, { seo } from '@/v6/Frame'
import { name, craft, profiles, person } from '@/v6/content'
import { out } from '@/v6/ui'
import Lab from './Lab'

export const metadata = seo(
  '/learn/',
  'Learn system design with ' + name,
  'Explore SystemCraft simulations and Easy Explain Tech videos by Pavandeep Kumar. Try a load balancing exercise in your browser.',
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
      <h1>
        Learn with me<em>.</em>
      </h1>
      <Lab />
      <div className="story">
        <h2>Easy Explain Tech</h2>
        <div>
          <p>I explain how technology works in short videos. Follow along on YouTube or Instagram.</p>
          <div className="cta">
            <a href={profiles.YouTube}>YouTube {out}</a>
            <a href={profiles.Instagram}>Instagram {out}</a>
          </div>
        </div>
      </div>
    </Frame>
  )
}
