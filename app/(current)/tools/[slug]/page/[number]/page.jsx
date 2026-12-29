import {directoryPages} from '@/tools/registry'
export {default,generateMetadata} from '@/tools/PagedDirectory'
export const dynamicParams=false
export function generateStaticParams(){
  return directoryPages.filter(p=>p.category).map(({category,number})=>({slug:category,number}))
}
