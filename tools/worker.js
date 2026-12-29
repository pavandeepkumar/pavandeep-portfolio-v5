import { processTool } from './work.mjs'

self.onmessage = async ({data}) => {
  try {
    self.postMessage({output:await processTool(data)})
  } catch (error) {
    self.postMessage({error:error.message})
  }
}
