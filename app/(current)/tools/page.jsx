import Frame, { seo } from '@/v6/Frame'
import { Directory } from '@/tools/Shell'

export const metadata=seo('/tools/','Free developer and text tools | Pavandeep Kumar','Format JSON, generate UUIDs, count words and convert Base64 or URL components locally in your browser.')
export default function Tools(){
  return <Frame metadata={metadata} type="CollectionPage"><Directory/></Frame>
}
