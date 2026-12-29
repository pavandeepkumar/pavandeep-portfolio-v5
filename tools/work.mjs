import { transform } from './engine.mjs'

const engines={
  web:()=>import('./web-tools.mjs'),
  conversion:()=>import('./conversions.mjs'),
  everyday:()=>import('./everyday.mjs'),
  writing:()=>import('./writing.mjs'),
  developer:()=>import('./developer.mjs'),
  lab:()=>import('./code-lab.mjs')
}

export async function processTool({slug,input,mode,limit,options={},engine}) {
  if (!engine) return transform(slug,input,mode,limit)
  if(input.length>limit || Object.values(options).some(value=>value.length>limit))
    throw Error('Use at most '+limit+' characters per field.')
  const module=await engines[engine]()
  const result=await module.run(slug,input,mode,options)
  if(result.length>1000000)throw Error('Result too large. Try a smaller sample.')
  return result
}
