function date(s){
  const d=new Date(s+'T00:00:00Z')
  if(!/^\d{4}-\d\d-\d\d$/.test(s)||!Number.isFinite(+d)||d.toISOString().slice(0,10)!==s)
    throw Error('Choose a valid date in YYYY-MM-DD format.')
  return d
}
function elapsed(from,to){
  const start=date(from),end=date(to)
  if(end<start)throw Error('Choose an end date on or after the start.')
  // Anchor to the original day and clamp to the last day of a shorter month.
  function add(n){
    const d=new Date(start)
    d.setUTCMonth(d.getUTCMonth()+n+1,0)
    d.setUTCDate(Math.min(d.getUTCDate(),start.getUTCDate()))
    return d
  }
  let m=(end.getUTCFullYear()-start.getUTCFullYear())*12+end.getUTCMonth()-start.getUTCMonth()
  if(add(m)>end)m--
  return Math.floor(m/12)+' years, '+m%12+' months, '+(end-add(m))/86400000+' days\nElapsed days: '+(end-start)/86400000
}
function number(s,min=-1e12,max=1e12){
  if(!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(s.trim())||Number(s)<min||Number(s)>max)
    throw Error('Enter a number between '+min+' and '+max+' without units.')
  return Number(s)
}
function format(value){
  if(!Number.isFinite(value))throw Error('Result outside the supported range.')
  return String(Number(value.toPrecision(12)))
}
function bill(s,{tip,people}){
  if(!/^\d+(\.\d{1,2})?$/.test(s))throw Error('Use a positive bill amount with up to two decimal places.')
  const cents=Math.round(number(s,0,1e9)*100)
  const extra=Math.round(cents*number(tip,0,100)/100)
  const n=number(people,1,10000)
  if(!Number.isInteger(n))throw Error('Use a whole number of people.')
  const total=cents+extra,rem=total%n,each=Math.floor(total/n)
  const money=v=>(v/100).toFixed(2)
  return 'Tip: '+money(extra)+'\nTotal: '+money(total)+'\n'+(n-rem)+' × '+money(each)+(rem?'\n'+rem+' × '+money(each+1):'')
}
const units={
  Length:{m:1,km:1000,cm:0.01,mm:0.001,ft:0.3048,in:0.0254,mi:1609.344},
  Mass:{kg:1,g:0.001,lb:0.45359237,oz:0.028349523125},
  Volume:{L:1,mL:0.001,'US gal':3.785411784},
  Time:{s:1,min:60,h:3600,day:86400}
}
export function run(slug,input,mode,o){
  switch(slug){
    case 'age-calculator':
    case 'date-difference':return elapsed(input,o.end)
    case 'bill-splitter':return bill(input,o)
    case 'discount-calculator':{
      const price=number(input,0),rate=number(o.rate,0,100)
      const savings=price*rate/100
      return 'Saved: '+savings.toFixed(2)+'\nFinal price: '+(price-savings).toFixed(2)
    }
    case 'percentage-calculator':{
      const a=number(input),b=number(o.value)
      if(mode==='Percent of')return format(a*b/100)
      if(!b)throw Error('Use a nonzero base value.')
      return format((mode==='Percent change'?a-b:a)/b*100)+'%'
    }
    case 'unit-converter':{
      const n=number(input)
      if(mode.includes('°')||mode==='K'){
        const c=mode==='°C'?n:mode==='°F'?(n-32)*5/9:n-273.15
        if(c< -273.15000001)throw Error('Enter a temperature at or above absolute zero.')
        return [format(c)+' °C',format(c*9/5+32)+' °F',format(c+273.15)+' K'].join('\n')
      }
      const [kind,key]=mode.split(': ')
      const factors=units[kind]
      return Object.entries(factors).map(([unit,f])=>format(n*factors[key]/f)+' '+unit).join('\n')
    }
    case 'aspect-ratio':{
      const w=number(input,1,1000000),h=number(o.height,1,1000000)
      if(!Number.isInteger(w)||!Number.isInteger(h))throw Error('Enter whole pixel dimensions.')
      let a=w,b=h
      while(b)[a,b]=[b,a%b]
      return 'Ratio: '+w/a+':'+h/a+(o.width?'\nNew height: '+Math.round(number(o.width,1,1000000)*h/w)+' px':'')
    }
    case 'random-picker':{
      const items=input.split(/\r?\n/).map(line=>line.trim()).filter(Boolean)
      if(!items.length)throw Error('Enter one choice per line.')
      const sample=new Uint32Array(1)
      do{crypto.getRandomValues(sample)}while(sample[0]>=2**32-2**32%items.length)
      return items[sample[0]%items.length]
    }
    case 'time-zone-converter':{
      if(!/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?(Z|[+-]\d\d:\d\d)$/.test(input)||!Number.isFinite(Date.parse(input)))
        throw Error('Supply a timestamp with Z or a numeric offset like 2026-01-01T18:00+05:30.')
      date(input.slice(0,10))
      const when=new Date(input)
      try{return ['UTC',o.zone].map(zone=>zone+' · '+new Intl.DateTimeFormat('en-GB',{dateStyle:'full',timeStyle:'long',timeZone:zone}).format(when)).join('\n')}
      catch{throw Error('Enter a supported time zone such as America/New_York.')}
    }
    default:throw Error('Unknown calculator.')
  }
}
