'use client'
import {Globe,ImageIcon} from 'lucide-react'
import {useEffect,useState} from 'react'
export default function WebPreview({social,title,options}){
  const [picture,setPicture]=useState(null)
  const [error,setError]=useState('')
  useEffect(()=>()=>{if(picture)URL.revokeObjectURL(picture)},[picture])
  function select(file){
    setError('')
    setPicture(null)
    if(!file)return
    if(file.size>3000000||!['image/png','image/jpeg','image/webp'].includes(file.type)){
      setError('Choose a PNG, JPEG or WebP up to 3 MB.')
      return
    }
    setPicture(URL.createObjectURL(file))
  }
  return <div className="web-preview">
    {social&&<label>{picture?<img src={picture} alt="Local social preview" onError={()=>{select(null);setError('Invalid image.')}}/>:<ImageIcon/>}
      Choose local preview image
      <input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>select(e.target.files[0])}/>
    </label>}
    {error&&<p role="alert">{error}</p>}
    <small><Globe/>{new URL(options.url).hostname}</small>
    <strong>{title}</strong>
    <p>{options.description}</p>
    <small>{[...title].length} title characters · {[...options.description].length} description characters</small>
  </div>
}
