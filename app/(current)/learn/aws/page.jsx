import Link from 'next/link'
import Frame, { seo } from '@/v6/Frame'
import { cloudCity } from '@/v6/content'
import { out } from '@/v6/ui'
import s from '../learn.module.css'

export const metadata = seo(
  '/learn/aws/',
  'AWS Solutions Architect Associate study guide (SAA-C03)',
  'Learn AWS with a visual city map, three architecture practice questions and a mock exam. Review IAM roles, EC2 and S3 with a photo-sharing app.',
)

const questions = [
  [
    'How can an EC2 instance read private photos without storing access keys?',
    'Attach an IAM role to the instance through an instance profile. Give the role s3:GetObject permission only for the photo prefix it needs. The application can use temporary credentials from the role.',
  ],
  [
    'Where should the app store photos so a replacement server can still find them?',
    'Keep the originals in Amazon S3 and store each object key with the photo record. A new EC2 instance can retrieve the same objects without copying files from the old server.',
  ],
  [
    'How can the app keep serving photos if one Availability Zone goes offline?',
    'Run EC2 instances in at least two Availability Zones behind an Application Load Balancer. Health checks let it route requests to healthy instances. The remaining zone needs enough capacity, and shared dependencies such as the database must also survive the outage.',
  ],
]

export default function LearnAWS() {
  const entity = {
    '@type': 'LearningResource',
    name: metadata.title,
    learningResourceType: 'Study guide',
    about: 'AWS Solutions Architect Associate (SAA-C03)',
  }
  return (
    <Frame metadata={metadata} entity={entity}>
      <div className={s.guide}>
        <Link href="/learn/">← All learning resources</Link>
        <h1>AWS Solutions Architect Associate study guide</h1>
        <p>Start with AWS Cloud City. Its 21 locations turn SAA-C03 topics into places you can revisit from memory. At the rental garage, for example, think of EC2 instances as machines you rent to run your code.</p>
        <div className="cta">
          <Link className="btn" href={cloudCity}>Start learning AWS {out}</Link>
          <Link href={cloudCity + '#/mock'}>Take a mock exam {out}</Link>
        </div>
        <section>
          <h2>Design a photo-sharing app</h2>
          <p>Imagine a user opening a private photo. Trace the request from the browser to the server and then to storage. Try answering each question before revealing the explanation.</p>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
        <section>
          <h2>Review your mock exam</h2>
          <p>For each missed question, write down the requirement you overlooked. Was it access, durability or availability? Revisit the matching city location, close the map and explain why your new choice satisfies that requirement.</p>
        </section>
      </div>
    </Frame>
  )
}
