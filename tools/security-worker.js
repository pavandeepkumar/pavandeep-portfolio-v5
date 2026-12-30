import {sample,evaluate} from './security.mjs'
self.onmessage=async({data})=>{
  try{
    const value=data.example?await sample(data.slug,data.mode):await evaluate(data)
    self.postMessage(value)
  }catch(e){
    self.postMessage({error:e.name==='Error'?e.message:'Operation unavailable. Try a supported browser and check the inputs.'})
  }
}
