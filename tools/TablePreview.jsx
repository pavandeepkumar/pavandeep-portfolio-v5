'use client'
import {useState} from 'react'

export default function TablePreview({output}){
  const [search,setSearch]=useState('')
  const [header,...rows]=JSON.parse(output)
  const matches=rows.filter(row=>row.some(value=>value.toLowerCase().includes(search.toLowerCase())))
  return <div>
    <label>Filter rows<input type="search" value={search} onChange={e=>setSearch(e.target.value)}/></label>
    <small>Showing {Math.min(matches.length,100)} of {matches.length} matching rows</small>
    <div tabIndex={0} role="region" aria-label="CSV preview" style={{maxHeight:320,overflow:'auto'}}>
      <table><thead><tr>{header.map((v,i)=><th key={i}>{v}</th>)}</tr></thead>
        <tbody>{matches.slice(0,100).map((row,i)=><tr key={i}>{row.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody>
      </table>
    </div>
  </div>
}
