import {notFound} from 'next/navigation'
import Frame,{seo} from '@/v6/Frame'
import {Directory} from './Shell'
import {directoryPages,groups} from './registry'

async function resolvePage(params){
  const {slug='',number}=await params
  const page=directoryPages.find(p=>p.category===slug&&p.number===number)
  if(!page)notFound()
  const group=groups[slug]
  const label=group?.title||'Free online tools'
  const metadata=seo(page.path,label+' · Page '+number+' | Pavandeep Kumar',
    'Browse page '+number+' of '+label.toLowerCase()+'. '+(group?.description||'Find browser tools for documents, images, code, finance and everyday tasks.'))
  return {metadata,page}
}
export async function generateMetadata({params}){
  return (await resolvePage(params)).metadata
}
export default async function PagedDirectory({params}){
  const {metadata,page}=await resolvePage(params)
  return <Frame metadata={metadata} type="CollectionPage"><Directory category={page.category} page={Number(page.number)}/></Frame>
}
