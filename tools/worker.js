import { transform } from './engine.mjs'

self.onmessage = ({data}) => {
  try {
    self.postMessage({output:transform(data.slug,data.input,data.mode,data.limit)})
  } catch (error) {
    self.postMessage({error:error.message})
  }
}
