import {secureTools} from './secure-list'
import {studio} from './studio-list'
import {lab} from './lab-list'
import {paperTools} from './paper-list'
import {webTools} from './web-list'
import {finance} from './finance-list'
import {conversions} from './conversion-list'
import {media} from './media'
import {daily} from './daily'
import {first} from './first'
export const groups = {
  security:{title:'Security tools',description:'Check file digests, inspect certificates and work with disposable test credentials on your device.'},
  business:{title:'Business tools',description:'Create printable documents and track invoices, expenses and hours on your device.'},
  web:{title:'Web and SEO',description:'Preview link cards and prepare metadata, sitemaps, crawler rules and campaign URLs.'},
  finance:{title:'India finance',description:'Estimate GST, EMI, savings, salary and tax using your own assumptions in Indian rupees.'},
  data:{title:'Data tools',description:'Inspect CSV records and convert between JSON, YAML, XML and spreadsheet formats.'},
  pdf:{title:'PDF tools',description:'Arrange pages, split documents, annotate copies and convert between PDFs and pictures.'},
  images:{title:'Image tools',description:'Crop, convert, resize and prepare static images in your browser.'},
  everyday:{title:'Everyday tools',description:'Calculate percentages, compare dates, convert units and create or read QR codes.'},
  developer: { title:'Developer tools', description:'Inspect JSON, prepare URL components, convert UTF-8 text and generate test identifiers.' },
  text: { title:'Text tools', description:'Measure drafts, check character counts and estimate reading time before publishing.' }
}
export type Slug = string
export type Tool = {
  engine?: "writing"|"developer"|"qr"|"everyday"|"media"|"conversion"|"money"|"web"|"paper"|"lab"|"studio"|"secure"
  inputType?:string
  fields?: {key:string,label:string,type?:string,initial?:string,sample?:string,multiline?:boolean}[]
  initial?:string
  numeric?:number[]
  label?:string
  secret?:boolean
  slug: Slug
  name: string
  category: keyof typeof groups
  status: 'published'|'draft'
  processingMode: 'browser'
  description: string
  example: string
  limit: number
  modes: string[]
  related: Slug[]
  article: string
  steps: string[]
  explanation: string
  question: string
  answer: string
  publishedAt?: string
  updatedAt?: string
}

const common = { status:'published', processingMode:'browser', category:'developer' } as const
const entries: Tool[] = [
  {...common,category:'everyday',slug:'qr-generator',engine:'qr',name:'QR code generator',
    description:'Turn text or a URL into a QR code and save a PNG or scalable SVG for printing.',
    example:'https://pavandeep.in/',modes:['Generate'],limit:1000,related:['qr-scanner','url-encoder'],article:'',
    steps:['Enter a short link with https:// or a plain message.','Generate the preview and scan it to check the destination.','Download PNG for a screen or SVG for print.'],
    explanation:'The code contains the exact text entered. A four-module white border helps readers detect the edges. The sample stores the portfolio homepage address.',
    question:'Can I change a printed code?',answer:'The encoded text is fixed. To change where a link leads later, use an address you control and update its destination.'},
  {...common,category:'everyday',slug:'qr-scanner',engine:'qr',name:'QR scanner',
    description:'Read a QR code from a picture or a camera frame and inspect its text without opening links.',
    example:'https://pavandeep.in/',modes:['Scan'],limit:8388608,related:['qr-generator','url-encoder'],article:'',
    steps:['Drop a picture or choose Use camera and grant permission.','Fit one whole code inside the frame and choose Scan frame.','Inspect the result before copying any address.'],
    explanation:'The example creates a code locally and reads the portfolio URL back from its pixels. Images are sampled at up to 1,800 pixels on the longest side. Crop busy backgrounds before scanning.',
    question:'Can I scan without camera access?',answer:'Yes. Choose a screenshot or photo. The scanner reads one QR code and displays its text without visiting its destination.'},
  { ...common, slug:'json-formatter', name:'JSON formatter & validator',
    description:'Check JSON syntax, find errors and format or minify a response without rounding large numbers.',
    example:'{"order":9007199254740993,"items":[{"name":"Tea","quantity":2}]}',
    limit:100000, modes:['Format','Minify','Validate'],related:['base64','url-encoder'],article:'nodejs-large-json-streams',
    steps:['Paste one JSON value, such as an order response.','Choose Format for indentation, Minify to remove whitespace or Validate to check syntax.','Run the check and use the line and column to correct malformed input.'],
    explanation:'Format and Minify change whitespace outside strings. The order number in the example exceeds JavaScript’s safe integer range. The output preserves its original digits, key order and escape sequences.',
    question:'Will this validate my API schema?',answer:'It checks JSON syntax only. Duplicate keys may be accepted. Comments, trailing commas and multiple top-level values are invalid. Formatting is limited to 100 nesting levels and 1 million output characters.' },
  { ...common, slug:'base64',name:'Base64 encoder & decoder',
    description:'Convert Unicode text to standard Base64 and decode it back to readable UTF-8.',
    example:'Hello, અમદાવાદ!',limit:100000,modes:['Encode','Decode'],related:['url-encoder','json-formatter'],article:'stream-ai-responses-sse',
    steps:['Enter plain text or a standard Base64 string.','Choose Encode for plain text or Decode for a Base64 message.','Run the conversion and copy the output into your test fixture.'],
    explanation:'The encoder converts text to UTF-8 bytes first. For example, the three letters cat become Y2F0. Decoding rejects invalid UTF-8 rather than replacing damaged bytes.',
    question:'Does encoding protect a secret?',answer:'No. Anyone can reverse Base64. Use only sample data. This converter expects standard padded Base64 and handles text, not binary files or Base64URL.' },
  { ...common,slug:'uuid-generator',name:'UUID v4 generator',
    description:'Create random version 4 UUIDs for test records, request IDs and sample events.',
    example:'3',limit:100,modes:['Lowercase','Uppercase'],related:['json-formatter','url-encoder'],article:'idempotent-nestjs-webhooks',
    steps:['Enter a batch size from 1 to 100.','Select a letter case and generate the identifiers.','Copy the list or download one UUID per line.'],
    explanation:'Each identifier contains 32 hexadecimal digits grouped with hyphens. A batch of three is useful for a sample order, payment and event. The browser generates fresh values each time using crypto.randomUUID.',
    question:'Should a retry use a new UUID?',answer:'When simulating an idempotent request, keep its original ID for the same operation. A new ID represents a different operation. This generator requires HTTPS or localhost and does not reserve IDs in a database.' },
  { ...common,slug:'url-encoder',name:'URL encoder & decoder',
    description:'Percent-encode one query value or path segment and decode escaped characters back to text.',
    example:'tea & coffee + milk',limit:100000,modes:['Encode','Decode'],related:['base64','word-counter'],article:'grpc-vs-rest-microservices',
    steps:['Enter a single value like tea & coffee.','Choose Encode to escape delimiters or Decode to restore the value.','Run the conversion and paste only the result into the appropriate URL component.'],
    explanation:'A space becomes %20 and an ampersand becomes %26. The tool uses encodeURIComponent, so an entire URL will also have its colon and slashes escaped. It never visits the address.',
    question:'Why does a plus sign stay a plus when decoding?',answer:'This tool decodes URI components. The rule that turns a plus into a space belongs to form encoding. A literal plus encodes as %2B.' },
  { ...common,slug:'word-counter',category:'text',name:'Word & character counter',
    description:'Count words, visible characters and lines in a draft, with a reading time estimate.',
    example:'Small steps make complex systems easier to understand.',limit:20000,modes:['Count'],related:['url-encoder','base64'],article:'persistent-react-forms',
    steps:['Paste a paragraph or use the sample sentence.','Select Count to measure the draft.','Compare the totals after editing or download the summary.'],
    explanation:'The sample contains eight words. Word boundaries use the browser’s English word segmenter. Character totals include spaces and count combined emoji as single graphemes. Line breaks create new lines.',
    question:'How is reading time calculated?',answer:'The estimate divides words by 200 and rounds up to whole minutes. Technical prose and code can take longer. Browser segmentation and other editors may count punctuation or compound words differently.' }
]
export const tools = [...entries,...first,...daily,...media,...conversions,...finance,...webTools,...paperTools,...lab,...studio,...secureTools].filter(t=>t.status==='published')
export const toolPath=(t:Tool)=>'/tools/'+t.slug+'/'
export const groupPath=(key:string)=>'/tools/'+key+'/'
export const pageSize=12
export const directoryPages=['',...Object.keys(groups)].flatMap(category=>{
  const list=tools.filter(t=>!category||t.category===category)
  const base=category?groupPath(category):'/tools/'
  return Array.from({length:Math.ceil(list.length/pageSize)-1},(_,i)=>({category,number:String(i+2),path:base+'page/'+(i+2)+'/'}))
})
export const toolRoutes=['/tools/',...Object.keys(groups).filter(key=>tools.some(t=>t.category===key)).map(groupPath),...tools.map(toolPath),...directoryPages.map(p=>p.path)]
if(new Set(toolRoutes).size!==toolRoutes.length || tools.some(t=>t.related.some(id=>!tools.some(x=>x.slug===id)))) throw Error('Invalid tool registry')
