const round=n=>Math.round(n*100)/100
function number(value,label,max,min=0,places=2){
  const n=Number(value)
  if(!/^-?\d+(?:\.\d+)?$/.test(String(value))||n<min||n>max||(String(value).split('.')[1]?.length??0)>places)
    throw Error(label+' must be '+min+' to '+max+' with '+(places?'up to '+places+' decimal places.':'no decimals.'))
  return n
}
function result(title,value,parts,extra=[],schedule){
  if(![value,...parts.map(p=>p[1]),...extra.map(p=>p[1])].every(n=>Number.isFinite(n)&&Math.abs(n)<1e13))
    throw Error('Use smaller values or a shorter term to keep the estimate within display limits.')
  return {title,value,parts,extra,schedule}
}
function loan(amount,rate,n){
  const r=rate/1200
  const emi=r===0?amount/n:amount*r/-Math.expm1(-n*Math.log1p(r))
  let balance=amount
  const schedule=[['Month','Opening INR','Payment INR','Interest INR','Principal INR','Closing INR']]
  for(let month=1;month<=n;month++){
    const interest=balance*r
    const principal=month===n?balance:Math.min(balance,Math.max(0,emi-interest))
    const closing=balance-principal
    schedule.push([month,...[balance,principal+interest,interest,principal,closing].map(n=>n.toFixed(2))])
    balance=closing
  }
  return result('Monthly EMI',emi,[['Principal',amount],['Total interest',Math.max(0,emi*n-amount)]],[['Total repayment',emi*n]],schedule)
}
function tax(income){
  // AY 2026-27, resident individual, ordinary slab-rate income only.
  let slab=0
  for(const [i,pct] of [0,5,10,15,20,25,30].entries()){
    const amount=Math.max(0,Math.min(i===6?Infinity:400000,income-i*400000))
    slab+=amount*pct/100
  }
  const rebate=income<=1200000?Math.min(60000,slab):Math.max(0,slab-(income-1200000))
  const net=slab-rebate
  return result('Estimated tax including cess',net*1.04,[['Tax after relief',net],['Health and education cess',net*.04]],[['Slab tax',slab],[income<=1200000?'Section 87A rebate':'Marginal relief',rebate]])
}
export function calculate(slug,values,mode){
  const a=number(values.amount,'Amount',slug==='income-tax'?5000000:1e10,slug==='income-tax'?0:.01)
  if(slug==='income-tax')return tax(a)
  if(slug==='salary-breakup'){
    const fixed=number(values.basic,'Basic share',100)
    const hra=number(values.hra,'Housing share',100)
    const cut=number(values.cut,'Monthly deductions',a/12)
    if(fixed+hra>100)throw Error('Basic and housing shares cannot exceed 100% together.')
    return result('Monthly take-home estimate',a/12-cut,[['Basic',a*fixed/1200],['Housing',a*hra/1200],['Other pay',a*(100-fixed-hra)/1200]],[['Gross per month',a/12],['Monthly deductions',cut]])
  }
  const rate=number(values.rate,'Rate',100,slug==='sip-calculator'?-99:0,4)
  if(slug==='gst-calculator'){
    const inclusive=mode.startsWith('Inclusive')
    const gst=round(a*rate/(inclusive?100+rate:100))
    const base=inclusive?round(a-gst):a
    const half=round(gst/2)
    const parts=mode.endsWith('IGST')?[['IGST',gst]]:[['CGST',half],['SGST',round(gst-half)]]
    return result('Price including GST',round(base+gst),[['Taxable value',base],...parts],[['Combined GST',gst]])
  }
  const months=number(values.months,'Months',600,1,0)
  const years=months/12
  if(slug==='emi-calculator')return loan(a,rate,months)
  if(slug==='inflation-calculator'){
    const factor=(1+rate/100)**years
    return result('Future cost',a*factor,[['Current cost',a],['Increase',a*(factor-1)]],[['Purchasing power of same cash',a/factor]])
  }
  const recurring=['sip-calculator','rd-calculator'].includes(slug)
  const frequency=slug==='sip-calculator'?12:mode.includes('quarterly')?4:mode.includes('annually')?1:12
  const monthlyLog=Math.log1p(rate/(100*frequency))*frequency/12
  const paid=recurring?a*months:a
  const growth=monthlyLog?Math.expm1(months*monthlyLog)/Math.expm1(monthlyLog):months
  const total=recurring?a*growth*(mode.startsWith('Beginning')?Math.exp(monthlyLog):1)
    :mode==='Simple interest'?a*(1+rate*years/100):a*Math.exp(monthlyLog*months)
  return result('Projected value',total,[['Deposits',paid],[total<paid?'Projected loss':'Growth',total-paid]])
}
export const formatINR=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2})
export function summary({title,value,parts,extra}){
  return [[title,value],...parts,...extra].map(([label,amount])=>label+' — '+formatINR.format(amount)).join('\n')
}
