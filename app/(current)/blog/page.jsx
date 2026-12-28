import Frame from '@/v6/Frame'
import Link from 'next/link'
import { visible, published, metadataFor } from '@/blog/data'
import { Top, Feature, Topics, Rows } from '@/blog/Elements'

export const metadata=metadataFor('/blog/','Engineering blog | Pavandeep Kumar','Explore software engineering through illustrated guides, interactive architecture diagrams and practical code examples.',published.length>0)
export default function Blog(){
  return <Frame metadata={metadata} type="CollectionPage">
    <Top/>
    <h1 className="journal-title">Engineering blog<em>.</em></h1>
    {visible.length?<><Feature post={visible[0]}/>
      <div className="library-title"><h2>All guides</h2><span>{visible.length} articles</span></div>
      <Topics/><Rows posts={visible}/>
    </>:<section className="library-empty"><h2>Guides in review</h2><p>Explore my project walkthroughs while I prepare the first articles.</p><Link href="/projects/">View projects →</Link></section>}
  </Frame>
}
