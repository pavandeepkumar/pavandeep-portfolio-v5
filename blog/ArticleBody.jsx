import { Relationships, PaymentSequence } from './Diagrams'
import { evaluate } from '@mdx-js/mdx'
import * as runtime from 'react/jsx-runtime'
import Link from 'next/link'
import hljs from 'highlight.js/lib/core'
import sql from 'highlight.js/lib/languages/sql'
import ts from 'highlight.js/lib/languages/typescript'
import python from 'highlight.js/lib/languages/python'
import nginx from 'highlight.js/lib/languages/nginx'
import docker from 'highlight.js/lib/languages/dockerfile'
import proto from 'highlight.js/lib/languages/protobuf'
import {slugify} from './data'
import {CopyCode,Experiment} from './Interactive'

for(const [lang,grammar] of Object.entries({sql,ts,js:ts,tsx:ts,python,nginx,dockerfile:docker,protobuf:proto})) hljs.registerLanguage(lang,grammar)

function Code({children}){
  const lang=children.props.className?.replace('language-','')||'text'
  const value=String(children.props.children).trimEnd()
  const highlighted=hljs.getLanguage(lang)&&hljs.highlight(value,{language:lang}).value
  return <div className="snippet">
    <div><span>{lang}</span><CopyCode value={value}/></div>
    <pre tabIndex={0} aria-label={lang+' code sample'}>{highlighted?<code dangerouslySetInnerHTML={{__html:highlighted}}/>:<code>{value}</code>}</pre>
  </div>
}

export default async function ArticleBody({post,source}){
  // Only local, reviewed repository files are evaluated. No URL or form data is compiled.
  const {default:Content}=await evaluate(source,{...runtime,development:false})
  return <Content components={{
    h2:({children})=><h2 id={slugify(children)}>{children}</h2>,
    a:Link,pre:Code,Relationships,PaymentSequence,
    Experiment:()=> <Experiment key={post.slug} demo={post.demo} nodes={post.nodes} kind={post.slug}/>
  }}/>
}
