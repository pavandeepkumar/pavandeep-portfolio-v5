import Frame, { seo } from '@/v6/Frame'
import { Directory } from '@/tools/Shell'

export const metadata=seo('/tools/','Free PDF, image, data and developer tools | Pavandeep Kumar','Merge PDFs, resize images, convert CSV and JSON, test regex, generate QR codes and use everyday calculators in your browser.')
export default function Tools(){
  return <Frame metadata={metadata} type="CollectionPage"><Directory/></Frame>
}
