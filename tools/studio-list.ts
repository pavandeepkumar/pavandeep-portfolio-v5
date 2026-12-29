import type {Tool} from './registry'
const common={engine:'studio',category:'developer',status:'published',processingMode:'browser',limit:20000,article:''} as const
export const studio:Tool[]=[
  {...common,category:'data',slug:'dataset-explorer',name:'Large CSV dataset explorer',description:'Explore CSV files up to 25 MB in local chunks. Search rows, page through matches and inspect numeric summaries.',
    example:'name,region,orders\nAsha,West,18\nSam,North,35\nMira,West,24',modes:['Explore CSV'],related:['csv-viewer','csv-to-json'],
    steps:['Choose a UTF-8 CSV with one header row.','Optionally enter a text filter and an exact numeric column name.','Explore the first page, then move through matching rows or change your filter.'],
    explanation:'A worker scans the file on each request and returns at most 50 rows. Numeric summaries include all matching rows with a valid decimal in the chosen column. A blank column disables the summary.',
    question:'What are the limits?',answer:'Use up to 100 columns and 25 MB per file. Values are displayed as text. Numeric summaries use floating-point arithmetic and are approximate.'},
  {...common,slug:'er-diagram',name:'ER diagram editor',description:'Describe database tables and foreign keys, then edit and download a relationship diagram as SVG.',
    example:'customers: id, name\norders: id, customer_id, total\nitems: id, order_id, title\norders.customer_id -> customers.id\nitems.order_id -> orders.id',modes:['Draw diagram'],related:['sql-formatter','sql-to-json'],
    steps:['Write each table followed by a colon and comma-separated columns.','Add a separate child.field -> parent.field line for each reference.','Draw the diagram, edit the text to revise it and export the SVG.'],
    explanation:'The sample connects orders to customers and line items to orders. Each arrow points to the referenced column. Identifiers use letters, numbers and underscores.',
    question:'Does this modify my database?',answer:'Only the diagram source is read. No connections are opened and no SQL is executed.'},
  {...common,slug:'code-playground',name:'Sandboxed code playground',description:'Try HTML and CSS in a restricted preview or run a JavaScript snippet in an isolated console worker.',
    example:'<style>h1{color:#2357d8;font-family:system-ui}</style>\n<h1>Hello, browser.</h1>\n<p>Edit the text and run again.</p>',modes:['HTML and CSS','JavaScript console'],related:['html-formatter','js-formatter'],
    steps:['Select markup preview or JavaScript console.','Load the matching example or enter a short local experiment.','Run the snippet and inspect the preview or console output.'],
    explanation:'HTML preview disables scripts and external resources. The separate JavaScript worker runs inside a sandboxed frame and stops after two seconds. Use console.log to display values.',
    question:'Can I load dependencies?',answer:'External imports and network requests are disabled. Use small snippets you trust and keep credentials out of the editor.'},
  {...common,category:'everyday',slug:'countdown',name:'Countdown timer',description:'Set a duration in hours, minutes and seconds and pause or resume the remaining time.',
    example:'00:05:00',modes:['Start countdown'],related:['date-difference','time-zone-converter'],
    steps:['Enter a duration in HH:MM:SS.','Start the timer, then pause or resume as needed.','Keep the tab open until the visual completion message appears.'],
    explanation:'The sample counts down five minutes. Remaining time is computed from a deadline to limit drift when the browser slows background tabs.',
    question:'Will it notify me after closing the tab?',answer:'No. It runs only in this page and does not request notification permission or save a timer.'},
  {...common,category:'text',slug:'text-to-speech',name:'Text to speech',description:'Listen to a draft with an installed device voice, choose a reading speed and stop playback at any time.',
    example:'Welcome to the reading room. Listen for long sentences and repeated words.',modes:['Read aloud'],related:['word-counter','printable-notes'],
    steps:['Paste up to 2,000 characters.','Choose a voice marked local by the browser and set a speed.','Start reading and use Stop to end playback.'],
    explanation:'The page lists only voices identified by the browser as local services. Voice selection and pronunciation depend on the device.',
    question:'Why are there no voices?',answer:'Some devices or browsers have no local speech voices available. Install an operating system voice or try another supported browser.'}
]
