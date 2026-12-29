import type {Tool} from './registry'
const common={engine:'paper',category:'business',status:'published',processingMode:'browser',limit:50000,article:''} as const
const currencies=['INR','USD','EUR','GBP']
const field=(key:string,label:string,sample:string,type='text')=>({key,label,sample,type:type==='area'?undefined:type,multiline:type==='area'})
const area=(key:string,label:string,sample:string)=>field(key,label,sample,'area')
const footer=area('footer','Closing notes (optional)','Thank you for your time.')
const invoiceFields=[
  field('issue','Issue date','2026-06-01','date'),field('due','Due date or quote expiry (optional)','2026-06-30','date'),
  area('sender','From','Studio North\nAhmedabad'),area('client','Client','River Books\nSurat'),
  area('items','Description, quantity, rate per unit','Design review,2,2500\nDocumentation,1,1500'),
  field('tax','Tax rate (%)','0','number'),footer
]
export const paperTools:Tool[]=[
  {...common,slug:'invoice-generator',name:'Invoice generator and manager',description:'Prepare a printable invoice, calculate line totals and optionally save drafts and payment status on this device.',
    label:'Invoice number',example:'INV-010',fields:invoiceFields,modes:currencies,related:['quotation-generator','expense-tracker'],
    steps:['Enter an identifier, dates and both parties.','Add a row per item with quantity and price. Choose the currency and applicable rate.','Check totals before printing or deliberately saving a local copy.'],
    explanation:'Two design reviews at 2,500 and documentation at 1,500 total 6,500 before tax. Each line rounds to two decimals, then one rate applies to the subtotal. This general template makes no claim of statutory invoice compliance.',
    question:'Where do saved invoices go?',answer:'Save stores an unencrypted copy in this browser profile. Use only on a trusted device. Reset clears the form. Delete removes the saved record. Clearing site data removes every local invoice.'},
  {...common,slug:'quotation-generator',name:'Quotation generator',description:'Prepare a dated quote with an expiry date, itemized quantities, rates, estimated tax and terms.',
    label:'Quote reference',example:'Q-028',fields:invoiceFields,modes:currencies,related:['invoice-generator','document-template'],
    steps:['Identify the quote and both parties.','List the scope in priced rows and put terms in closing notes.','Select a currency and review the estimated total before printing.'],
    explanation:'The preview separates the subtotal from tax and uses the second date as the validity deadline. Quote descriptions with commas need double quotes.',
    question:'Does the quote record acceptance?',answer:'No. Keep a separate record of the agreed scope and acceptance before invoicing.'},
  {...common,slug:'timesheet',name:'Timesheet and work hours calculator',description:'Total shifts, subtract unpaid breaks and estimate gross pay at a flat hourly rate.',
    label:'Name or project',example:'Support shifts',fields:[area('items','Date, start, end, break in minutes','2026-06-01,09:00,17:30,30\n2026-06-02,22:00,02:00,15'),field('hourly','Hourly rate (optional)','500','number')],modes:currencies,related:['invoice-generator','expense-tracker'],
    steps:['Use YYYY-MM-DD and 24-hour start and end times.','Include a whole number of break minutes for each row.','Choose the currency and review total time and optional pay.'],
    explanation:'An earlier end time counts as the next day. Equal times count as zero. The sample combines 8 hours with 3 hours 45 minutes. Calculations use clock times and ignore daylight saving changes.',
    question:'Is overtime included?',answer:'Every minute uses the same hourly rate. Overtime, premiums, deductions and payroll rules are excluded.'},
  {...common,slug:'expense-tracker',name:'CSV expense tracker',description:'Load or paste a CSV ledger and compare category totals in one currency.',
    label:'Report name',example:'June expenses',fields:[area('items','Date, category, detail, amount','date,category,detail,amount\n2026-06-01,Travel,Train,350\n2026-06-02,Food,Lunch,160\n2026-06-04,Travel,Taxi,180')],modes:currencies,related:['csv-viewer','timesheet'],
    steps:['Enter a report title and choose a currency.','Load a UTF-8 CSV or paste rows matching the sample header.','Review category totals and export the table.'],
    explanation:'The sample combines two Travel entries into 530 and adds 160 for Food. Category labels are case sensitive. Use positive amounts with at most two decimal places.',
    question:'Can I mix currencies?',answer:'Use one currency per report. Choosing a currency changes display formatting and does not convert exchange rates.'},
  {...common,slug:'meeting-agenda',name:'Meeting agenda planner',description:'Assign owners and time boxes to topics and calculate the start of every agenda item.',
    label:'Meeting title',example:'Release planning',fields:[field('subtitle','Date and location','Tuesday · Room 2'),field('start','Start time','09:30','time'),area('items','Topic, owner, minutes','Open questions,Mira,10\nRelease risks,Dev,15\nDecisions,Team,5'),area('footer','Next steps','Confirm the release owner.')],modes:['Create agenda'],related:['printable-notes','printable-checklist'],
    steps:['Enter a meeting title and start time.','Add topics in order with owners and positive whole minutes.','Review the timeline and print the agenda.'],
    explanation:'The sample gives the first owner ten minutes. The next item starts at 09:40. Only meetings ending by midnight are supported.',
    question:'How do I schedule a break?',answer:'Include a break row with an owner such as Everyone and the number of minutes to reserve.'},
  {...common,slug:'printable-notes',name:'Printable notes',description:'Turn a heading, subtitle and text into a clean page for printing or saving as a PDF.',
    label:'Title',example:'Workshop notes',fields:[field('subtitle','Subtitle','Research session'),area('body','Notes','Main question\nHow can we simplify onboarding?\n\nNext step\nTest the first screen with a new user.'),footer],modes:['Preview notes'],related:['meeting-agenda','document-template'],
    steps:['Give the page a title.','Add plain text, using blank lines to separate ideas.','Preview and open the print dialog.'],
    explanation:'Line breaks and spacing appear in the preview. The print layout hides navigation, inputs and other portfolio content.',
    question:'Can I save a PDF?',answer:'Choose Save as PDF in a browser print dialog that offers it. Use print settings to change margins and paper size.'},
  {...common,slug:'resume-builder',name:'Résumé builder',description:'Create a clean single-column résumé with a profile, employment history, skills and education.',
    label:'Full name',example:'Sample Candidate',fields:[field('subtitle','Role and contact details','Product designer · designer@example.org'),area('body','Profile','Designer focused on accessible public services.'),area('experience','Experience','Example Studio · Product designer\nLed usability tests and redesigned navigation.'),area('skills','Skills','User research, prototyping, accessibility'),area('education','Education','Design degree · Example University')],modes:['Preview résumé'],related:['document-template','printable-notes'],
    steps:['Add your name and professional contact details.','Enter experience in reverse chronological order. Leave unused sections empty.','Review the document and print or download its text.'],
    explanation:'All content comes from your entries. Blank sections are omitted and the single-column layout keeps a predictable reading order.',
    question:'Is my résumé saved automatically?',answer:'No. Save your own copy before resetting or leaving the page.'},
  {...common,slug:'document-template',name:'Document template editor',description:'Write a reusable text template, fill named placeholders and print a personalized document.',
    label:'Document title',example:'Welcome to {{project}}',fields:[area('body','Template body','Hello {{name}},\n\nOur first session for {{project}} starts at {{time}}.'),area('items','One key=value per line','name=Asha\nproject=River\ntime=09:30')],modes:['Fill template'],related:['quotation-generator','printable-notes'],
    steps:['Surround names with double braces in the title or body.','Add each replacement on a separate line using key=value.','Preview the document and change values for the next copy.'],
    explanation:'The example uses three fields for a welcome message. Placeholder names use letters, digits, hyphens or underscores. Values are inserted once as plain text.',
    question:'Can a template run scripts?',answer:'No. There is no expression evaluation. A missing key produces an error before the document is generated.'},
  {...common,category:'everyday',slug:'printable-checklist',name:'Printable checklist',description:'Create a checklist from one task per line, mark progress and print the current state.',
    label:'Checklist title',example:'Before a trip',fields:[area('items','One task per line','Confirm train tickets\nPack charger\nDownload offline map')],modes:['Build checklist'],related:['calendar-generator','printable-notes'],
    steps:['Give your list a title.','Add tasks in the order you want to complete them.','Build the list, tick completed tasks and print.'],
    explanation:'Blank rows are ignored. Repeated tasks have independent checkboxes. Editing inputs resets the preview and progress.',
    question:'Can I print an empty checklist?',answer:'Generate the list and print it before marking any boxes to leave space for handwritten ticks.'},
  {...common,category:'everyday',slug:'calendar-generator',name:'Monthly calendar generator',description:'Print a month with a Monday or Sunday start, optional notes and space for planning.',
    label:'Calendar title',example:'Studio calendar',fields:[field('month','Month','2028-02','month'),area('footer','Notes','Schedule the monthly review.')],modes:['Monday first','Sunday first'],related:['printable-checklist','date-difference'],
    steps:['Enter a title and choose a month.','Pick the first weekday and add notes.','Generate and print the calendar.'],
    explanation:'The example uses February 2028 with 29 days. Dates are calculated in UTC to keep weekday positions stable across time zones.',
    question:'Are local holidays included?',answer:'No regional holidays are inserted. Use the notes area for closures and special dates.'}
]
