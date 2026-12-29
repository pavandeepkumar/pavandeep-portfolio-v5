import Frame,{seo} from '@/v6/Frame'
import Link from 'next/link'
export const metadata=seo('/privacy/','Privacy | Pavandeep Kumar','How browser tools handle text, clipboard access, downloaded files and saved display preferences.')
export default function Privacy(){
  return <Frame metadata={metadata}><section className="policy-page">
    <h1>Privacy<em>.</em></h1><h2>Tool inputs</h2>
    <p>These utilities run in your browser. The QR scanner requests camera access only when you choose Use camera. Reset stops the camera. The tools do not send your input or results to a server, save them in local storage or put them in the page URL. Reset clears the current workspace. Your browser, extensions, clipboard manager and downloaded files may retain copies.</p>
    <h2>When you browse</h2>
    <p>Serving a page requires network requests. The hosting provider can process request data such as IP addresses, browser information and URLs. Blog searches use a query string. Avoid entering sensitive information. Theme preferences can be stored locally.</p>
    <h2>External services</h2>
    <p>Linked websites and email services apply their own policies. If you contact me, I receive the information you choose to send. <Link href="/contact/">Contact me about privacy →</Link></p>
  </section></Frame>
}
