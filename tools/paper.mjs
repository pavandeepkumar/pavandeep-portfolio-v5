import Papa from 'papaparse'
function amount(value,max=10000000){
  if(!/^\d+(?:\.\d{1,2})?$/.test(value)||Number(value)>max)throw Error('Use positive amounts up to '+max+' with at most two decimals.')
  return Math.round(Number(value)*100)
}
function date(value){
  const d=new Date(value+'T00:00:00Z')
  if(!/^[1-9]\d{3}-\d\d-\d\d$/.test(value)||!Number.isFinite(+d)||d.toISOString().slice(0,10)!==value)
    throw Error('Use valid dates in YYYY-MM-DD format.')
  return value
}
function time(value){
  if(!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value))throw Error('Enter times as HH:MM on a 24-hour clock.')
  return Number(value.slice(0,2))*60+Number(value.slice(3))
}
const duration=n=>Math.floor(n/60)+'h '+String(n%60).padStart(2,'0')+'m'
function rows(data,length,header){
  const result=Papa.parse(data,{delimiter:',',skipEmptyLines:'greedy'})
  const entries=result.data.map(row=>row.map(v=>v.trim()))
  if(header&&entries[0]?.join(',').toLowerCase()===header)entries.shift()
  if(result.errors.length||!entries.length||entries.length>500||entries.some(row=>row.length!==length||row.some(v=>!v)))
    throw Error('Use 1–500 rows of '+length+' nonempty columns. Quote text containing commas.')
  return entries
}
export function compose(slug,values,mode){
  const v=Object.fromEntries(Object.entries(values).map(([k,t])=>[k,t.trim()]))
  if(Object.values(v).some(t=>t.length>50000))throw Error('Each field can contain up to 50,000 characters.')
  if(!v.title)throw Error('Enter the first field to give the document a name.')
  const currency=new Intl.NumberFormat('en-IN',{style:'currency',currency:['INR','USD','EUR','GBP'].includes(mode)?mode:'INR'})
  const money=n=>currency.format(n/100)
  const doc={title:v.title,subtitle:v.subtitle,footer:v.footer,sections:[]}
  if(['invoice-generator','quotation-generator'].includes(slug)){
    const quote=slug==='quotation-generator'
    if(!v.sender||!v.client)throw Error('Enter both the sender and the client.')
    doc.title=(quote?'Quotation ':'Invoice ')+v.title
    doc.subtitle='Issued '+date(v.issue)+(v.due?(quote?' · Valid until ':' · Due ')+date(v.due):'')
    if(v.due&&v.due<v.issue)throw Error('The end date must follow or match the issue date.')
    doc.sections=[['From',v.sender],['To',v.client]]
    doc.columns=['Item','Qty','Rate','Amount']
    let total=0
    doc.rows=rows(v.items,3).map(([item,q,price])=>{
      const quantity=amount(q,10000),rate=amount(price)
      if(!quantity)throw Error('Quantities must be greater than zero.')
      const charge=Math.round(quantity*rate/100)
      total+=charge
      if(total>1e12)throw Error('Document total exceeds 10 billion.')
      return [item,q,money(rate),money(charge)]
    })
    const percent=amount(v.tax||'0',100)
    const tax=Math.round(total*percent/10000)
    doc.summary=[['Subtotal',money(total)],['Tax ('+percent/100+'%)',money(tax)],[quote?'Estimated total':'Total',money(total+tax)]]
    doc.status=quote?'Quote':v.status
  }else if(slug==='timesheet'){
    let total=0
    doc.columns=['Date','Start','End','Break','Hours']
    doc.rows=rows(v.items,4,'date,start,end,break').map(([day,start,end,rest])=>{
      const elapsed=time(end)-time(start)
      const span=elapsed<0?elapsed+1440:elapsed
      if(!/^\d+$/.test(rest)||+rest>span)throw Error('Breaks must be whole minutes within each shift.')
      const worked=span-Number(rest)
      total+=worked
      return [date(day),start,end,rest+'m',duration(worked)]
    })
    doc.summary=[['Total time',duration(total)],['Decimal hours',(total/60).toFixed(2)]]
    if(v.hourly)doc.summary.push(['Gross pay',money(Math.round(amount(v.hourly)*total/60))])
  }else if(slug==='expense-tracker'){
    const totals=new Map()
    let total=0
    doc.columns=['Date','Category','Detail','Amount']
    doc.csv=[]
    doc.rows=rows(v.items,4,'date,category,detail,amount').map(([day,category,detail,value])=>{
      const n=amount(value)
      total+=n
      doc.csv.push([day,category,detail,value])
      totals.set(category,(totals.get(category)||0)+n)
      return [date(day),category,detail,money(n)]
    })
    doc.summary=[...[...totals].map(([key,n])=>[key,money(n)]),['Total expenses',money(total)]]
  }else if(slug==='meeting-agenda'){
    let minutes=time(v.start)
    const initial=minutes
    doc.columns=['Start','Topic','Owner','Minutes']
    doc.rows=rows(v.items,3).map(([topic,owner,length])=>{
      if(!/^\d+$/.test(length)||+length<1||minutes+Number(length)>1440)throw Error('Enter positive whole minutes and finish by midnight.')
      const start=String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0')
      minutes+=Number(length)
      return [start,topic,owner,length]
    })
    doc.summary=[['Duration',duration(minutes-initial)]]
  }else if(slug==='calendar-generator'){
    date(v.month+'-01')
    const [year,month]=v.month.split('-').map(Number)
    const start=new Date(Date.UTC(year,month-1,1))
    doc.subtitle=start.toLocaleString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'})
    doc.columns=['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
    const monday=mode==='Monday first'?1:0
    if(monday)doc.columns.push(doc.columns.shift())
    const first=(start.getUTCDay()-monday+7)%7
    const days=new Date(Date.UTC(year,month,0)).getUTCDate()
    doc.rows=Array.from({length:Math.ceil((first+days)/7)},(_,r)=>Array.from({length:7},(_,c)=>{
      const n=r*7+c-first+1
      return n>0&&n<=days?String(n):''
    }))
  }else if(slug==='printable-checklist'){
    doc.tasks=v.items.split(/\r?\n/).map(t=>t.trim()).filter(Boolean)
    if(!doc.tasks.length)throw Error('Enter at least one task.')
  }else if(slug==='document-template'){
    if(!v.body)throw Error('Enter template text.')
    const fields=new Map()
    for(const line of v.items.split(/\r?\n/).filter(Boolean)){
      const i=line.indexOf('=')
      if(i<1||!/^[\w-]+$/.test(line.slice(0,i).trim()))throw Error('Use one key=value pair per line.')
      fields.set(line.slice(0,i).trim(),line.slice(i+1).trim())
    }
    const fill=text=>(text||'').replace(/\{\{([\w-]+)\}\}/g,(_,key)=>{
      if(!fields.has(key))throw Error('Missing value for '+key+'.')
      return fields.get(key)
    })
    if((v.body.match(/\{\{/g)||[]).length>250||v.items.length>5000)throw Error('Use up to 250 placeholders and 5,000 substitution characters.')
    doc.title=fill(v.title);doc.sections=[['',fill(v.body)]]
  }else if(slug==='resume-builder'){
    doc.sections=[['Profile',v.body],['Experience',v.experience],['Skills',v.skills],['Education',v.education]].filter(row=>row[1])
    if(!doc.sections.length)throw Error('Add at least one résumé section.')
  }else if(slug==='printable-notes'){
    if(!v.body)throw Error('Enter note text.')
    doc.sections=[['',v.body]]
  }else throw Error('Unknown template.')
  return doc
}
export function documentText(doc,checked=new Set()){
  return [doc.title,doc.status,doc.subtitle,...doc.sections.flat(),...(doc.tasks||[]).map((t,i)=>(checked.has(i)?'☑ ':'☐ ')+t),
    doc.columns?.join('\t'),...(doc.rows||[]).map(row=>row.join('\t')),...(doc.summary||[]).map(row=>row.join(' — ')),doc.footer].filter(Boolean).join('\n')
}
export function exportTable(doc){
  return Papa.unparse([doc.columns,...(doc.csv||doc.rows)],{quotes:true,escapeFormulae:/^[\t\r\n]|^\s*[=+\-@＝＋－＠]/u})
}
