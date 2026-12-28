import Link from 'next/link'
import Frame,{seo} from '@/v6/Frame'
export const metadata=seo('/terms/','Tool usage and limitations | Pavandeep Kumar','Practical limitations of browser-based developer utilities and educational engineering examples.')
export default function Terms(){
  return <Frame metadata={metadata}><section className="policy-page">
    <h1>Tool usage<em>.</em></h1>
    <p>Use these free tools with material you have permission to process. Keep an original copy and check results before using them in production. Input limits and browser support vary by tool.</p>
    <h2>Examples and results</h2>
    <p>Article snippets and demonstrations illustrate specific concepts. Validate them against your requirements. Syntax checks do not establish that data is accurate or safe. Generated identifiers are not passwords.</p>
    <p>For corrections, <Link href="/contact/">contact me</Link> with a reproducible example. Review <Link href="/privacy/">how the tools handle data</Link>.</p>
  </section></Frame>
}
