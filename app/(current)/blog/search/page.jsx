import Frame from '@/v6/Frame'
import {Top} from '@/blog/Elements'
import {visible,metadataFor} from '@/blog/data'
import Search from '@/blog/Search'

export const metadata=metadataFor('/blog/search/','Search engineering articles | Pavandeep Kumar','Find technical guides by project, programming language, topic or tool.',false)
export default function SearchPage(){
  const entries=visible.map(({title,href,category,description,tags,keyword,project,draft})=>({title,href,category,description,draft,text:[title,category,description,...tags,keyword,project].join(' ').toLowerCase()}))
  return <Frame metadata={metadata}><Top crumbs={[[ 'Search','/blog/search/' ]]}/><h1 className="journal-title">Search guides<em>.</em></h1><Search entries={entries}/></Frame>
}
