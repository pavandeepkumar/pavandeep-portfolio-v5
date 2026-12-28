import {group} from '@/blog/Taxonomy'

const routes=group('category')
export const dynamicParams=false
export function generateStaticParams(){return routes.paths()}
export async function generateMetadata(props){return routes.metadata(props)}
export default routes.Page
