import type { Tool } from './registry'

type Entry = Pick<Tool,'slug'|'name'|'description'|'example'|'modes'|'related'|'steps'|'explanation'|'question'|'answer'>
  & Partial<Pick<Tool,'fields'|'label'|'initial'|'numeric'|'secret'|'limit'>>

const developer:Entry[]=[
  {slug:'timestamp-converter',name:'Unix timestamp converter',description:'Convert epoch seconds, milliseconds or a timestamp with a time zone into UTC and Unix time.',
    example:'1704067200',modes:['Seconds to UTC','Milliseconds to UTC','ISO to Unix'],related:['json-formatter','text-diff'],
    steps:['Enter 1704067200 or load the sample.','Choose the input unit. For ISO, include a zone such as Z or +05:30.','Convert and check that the UTC year looks right.'],
    explanation:'The example is midnight UTC on January 1, 2024. Epoch time starts on January 1, 1970. Negative inputs describe earlier instants.',
    question:'Why does my date appear in 1970?',answer:'A seconds value interpreted as milliseconds is a thousand times too small. Change the input unit and convert again.'},
  {slug:'regex-tester',name:'Regex tester',description:'Test JavaScript regular expressions against sample text and inspect match positions, captured values and named groups.',
    example:'Order #812 and order #902',modes:['Find matches'],related:['find-replace','text-diff'],limit:30000,
    fields:[{key:'pattern',label:'Pattern without slashes',sample:'order #(?<id>\\d+)'},{key:'flags',label:'Flags',initial:'gi'}],
    steps:['Paste the text to search.','Enter a pattern and optional flags. The sample captures a numeric order ID.','Find matches and inspect each zero-based index.'],
    explanation:'The g flag lists all matches and i ignores case. Captures are numbered from one. Indexes count UTF-16 units. Results stop at 500 matches and the worker times out after five seconds.',
    question:'Why is a capture null?',answer:'An optional group that did not participate appears as null in the captures array. A group matching an empty string returns an empty string.'},
  {slug:'text-diff',name:'Text diff',description:'Compare two versions of a draft or configuration and see added, removed and unchanged lines.',
    example:'port=3000\ncache=off',label:'Original',fields:[{key:'after',label:'New version',multiline:true,sample:'port=3000\ncache=on'}],
    modes:['Compare lines'],related:['duplicate-lines','whitespace-cleaner'],
    steps:['Paste the original version.','Paste the revised text in New version.','Compare lines and check the minus and plus markers.'],
    explanation:'A minus marks a deletion. A plus marks an addition. Unchanged lines have a space prefix. Changing cache from off to on produces one removal and one addition.',
    question:'Are spaces ignored?',answer:'Spaces and tabs count, including trailing spaces. Windows and Unix line breaks are treated alike. Very large line comparisons must be split into sections.'},
  {slug:'password-generator',name:'Password generator',description:'Generate a random password with your own length and character set using browser randomness.',
    example:'24',initial:'24',label:'Length',numeric:[12,256],secret:true,
    fields:[{key:'alphabet',label:'Allowed characters',initial:'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*_-+='}],
    modes:['Generate password'],related:['uuid-generator','sha-hash'],
    steps:['Choose a length from 12 to 256.','Edit the allowed characters if the destination restricts symbols.','Generate a password, save it in your password manager and reset the workspace.'],
    explanation:'The generator draws random bytes locally and discards values outside a multiple of the alphabet size. Duplicate characters are removed first. Clipboard copies remain outside this page.',
    question:'Will every symbol appear?',answer:'Each position is selected independently. A specific character or character class may be absent. Generate again if a site requires a particular mix.'},
  {slug:'sha-hash',name:'SHA-256 and SHA-512 hash generator',description:'Calculate a hexadecimal SHA-256 or SHA-512 digest of UTF-8 text using Web Crypto.',
    example:'abc',modes:['SHA-256','SHA-512'],related:['base64','text-diff'],limit:100000,
    steps:['Enter the exact text, including any intended newlines.','Choose SHA-256 or SHA-512.','Compute and compare the complete hexadecimal string.'],
    explanation:'The SHA-256 digest of abc begins with ba7816bf. SHA-256 returns 64 hexadecimal characters and SHA-512 returns 128. The input is the text area value encoded as UTF-8.',
    question:'Why does my digest differ from a file checksum?',answer:'A text area can normalize line endings. A file may also include a byte order mark or a final newline. Use a file checksum for byte comparisons.'}
]
const writing:Entry[]=[
  {slug:'case-converter',name:'Case converter',description:'Change a heading or paragraph to uppercase, lowercase or capitalized words.',
    example:'a QUICK guide to APIs',modes:['Uppercase','Lowercase','Capitalize words'],related:['slug-generator','word-counter'],
    steps:['Load the mixed-case example.','Choose the capitalization style.','Review acronyms before copying.'],
    explanation:'Capitalize words lowercases the text first and capitalizes letters after spaces and hyphens. APIs therefore becomes Apis.',
    question:'Does this apply a publication style guide?',answer:'No. It applies Unicode case rules without special handling for names or minor words.'},
  {slug:'duplicate-lines',name:'Remove duplicate lines',description:'Keep the first occurrence of each line in a pasted list, with optional case folding.',
    example:'Tea\nCoffee\ntea\nTea',modes:['Exact match','Ignore case'],related:['text-sorter','whitespace-cleaner'],
    steps:['Enter one item per line.','Choose whether case matters.','Check the first spelling retained for each item.'],
    explanation:'The sample keeps Tea, Coffee and tea in exact mode. Ignoring case leaves Tea and Coffee in their original order.',
    question:'Why do two similar rows remain?',answer:'Spaces and tabs are significant. Clean the whitespace first if indentation is accidental.'},
  {slug:'whitespace-cleaner',name:'Whitespace cleaner',description:'Trim line edges, collapse spacing, remove blank rows or turn a paragraph into one line.',
    example:'  Blue   sky\n\n  Green   hills ',modes:['Clean each line','Remove blank lines','Single line'],related:['duplicate-lines','text-diff'],
    steps:['Paste text with irregular spacing.','Choose whether to preserve line breaks.','Review indentation before reusing the result.'],
    explanation:'Clean each line trims edges and replaces runs of spaces or tabs with one space. Single line also folds line breaks into spaces.',
    question:'Can I keep indentation?',answer:'Remove blank lines keeps the remaining rows intact. Avoid other modes for indentation-sensitive code.'},
  {slug:'text-sorter',name:'Text sorter',description:'Order a list alphabetically, in reverse or by embedded numbers using English collation.',
    example:'file10\nfile2\nfile1',modes:['Natural order','Ascending','Descending'],related:['duplicate-lines','text-diff'],
    steps:['Paste a list of names or file labels.','Choose natural order for numbered labels.','Sort and inspect the first and last rows.'],
    explanation:'Natural order puts file2 before file10. Alphabetical order compares the digits as text. Repeated items remain in the output.',
    question:'What happens to blank lines?',answer:'Empty lines sort as empty strings. Remove blank lines first to exclude them.'},
  {slug:'slug-generator',name:'URL slug generator',description:'Turn a page title into a lowercase, hyphenated URL segment while keeping Unicode letters and numbers.',
    example:'  React & Node.js in 2026! ',modes:['Create slug'],related:['url-encoder','case-converter'],
    steps:['Enter the page title.','Create a slug and check word boundaries.','Check for existing routes before publishing.'],
    explanation:'The sample becomes react-node-js-in-2026. Punctuation and spaces form a single separator. Compatibility normalization runs before case conversion.',
    question:'Does it transliterate names?',answer:'Letters stay in their original script. Use URL encoding separately if your destination requires escaped characters.'},
  {slug:'find-replace',name:'Find and replace',description:'Replace a literal phrase once or throughout a draft without interpreting special regex characters.',
    example:'Release v1.0 replaces v1.0 beta.',fields:[{key:'find',label:'Find',sample:'v1.0'},{key:'replacement',label:'Replace with',sample:'v2.0'}],
    modes:['Replace all','Replace first'],related:['regex-tester','text-diff'],
    steps:['Enter the draft.','Set the exact search phrase and its replacement.','Choose the first occurrence or all occurrences and review the result.'],
    explanation:'The sample changes both version labels in Replace all mode. Matching is case sensitive and replacements do not overlap.',
    question:'How do I delete a phrase?',answer:'Leave Replace with empty. Dollar signs and punctuation in a replacement are treated literally.'}
]

export const first:Tool[]=[...developer,...writing].map(entry=>{
  const text=writing.includes(entry)
  return {status:'published',processingMode:'browser',category:text?'text':'developer',
    engine:text?'writing':'developer',article:text?'persistent-react-forms':'nodejs-large-json-streams',limit:50000,...entry}
})
