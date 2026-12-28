import {notFound} from 'next/navigation'
import Frame from '@/v6/Frame'
import {categories,tags,byCategory,byTag,slugify,metadataFor,tagPath,categoryPath} from './data'
import {Rows,Topics,Top} from './Elements'

export function group(kind){
  const category=kind==='category'
  const keys=category?categories:tags
  function resolve(key){
    const label=keys.find(t=>slugify(t)===key)
    if(!label)notFound()
    const posts=category?byCategory(label):byTag(label)
    const path=(category?categoryPath:tagPath)(label)
    const metadata=metadataFor(path,label+(category?' guides':' articles')+' | Pavandeep Kumar','Explore '+label+' through illustrated examples, including '+posts[0].title+'.',category&&posts.filter(p=>!p.draft).length>=2)
    return {label,posts,path,metadata}
  }
  return {
    paths:()=>keys.map(label=>({[kind]:slugify(label)})),
    metadata:async({params})=>resolve((await params)[kind]).metadata,
    Page:async({params})=>{
      const {metadata,label,posts,path}=resolve((await params)[kind])
      return <Frame metadata={metadata} type="CollectionPage">
        <Top crumbs={[[label,path]]}/><h1 className="journal-title">{label}<em>.</em></h1>
        {category&&<Topics active={label}/>}
        <h2 className="tag-title">{posts.length} {posts.length===1?'guide':'guides'}</h2>
        <Rows posts={posts}/>
      </Frame>
    }
  }
}
