import {ImageResponse} from 'next/og'
import {visible} from '@/blog/data'

export const dynamic = 'force-static'
export const dynamicParams = false
export function generateStaticParams(){
  return visible.map(p=>({slug:p.slug}))
}
export async function GET(request,{params}){
  const {slug}=await params
  const post=visible.find(p=>p.slug===slug)
  if(!post)return new Response(null,{status:404})
  return new ImageResponse(<div style={{display:'flex',flexDirection:'column',background:'#10234b',color:'#fff',width:'100%',height:'100%',padding:68,justifyContent:'space-between'}}>
    <div style={{display:'flex',fontSize:32,color:'#9cdfff'}}>PK　 /　 {post.category}</div>
    <div style={{display:'flex',fontWeight:700,fontSize:68,lineHeight:1.1,letterSpacing:-2}}>{post.title}</div>
    <div style={{display:'flex',alignItems:'center',fontSize:27}}>{post.nodes.map((node,i)=><div key={node} style={{display:'flex',borderRadius:20,padding:'18px 26px',marginRight:20,background:i===1?'#2759fb':'#234272'}}>{node}</div>)}</div>
    <div style={{display:'flex',fontSize:25,color:'#ccdbfa'}}>Pavandeep Kumar / pavandeep.in</div>
  </div>,{width:1200,height:630})
}
