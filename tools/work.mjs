import { transform } from './engine.mjs'

export async function processTool({slug,input,mode,limit,options={},engine}) {
  if (!engine) return transform(slug,input,mode,limit)
  if(input.length>limit || Object.values(options).some(value=>value.length>limit))
    throw Error('Use at most '+limit+' characters per field.')
  const module = engine==='conversion'?await import('./conversions.mjs'):engine==='everyday'?await import('./everyday.mjs'):engine==='writing' ? await import('./writing.mjs') : await import('./developer.mjs')
  const result=await module.run(slug,input,mode,options)
  if(result.length>1000000)throw Error('Result too large. Try a smaller sample.')
  return result
}
