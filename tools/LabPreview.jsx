export default function LabPreview({slug,input,output}){
  if(slug==='markdown-preview')return <iframe title="Markdown preview" sandbox="" className="lab-frame"
    srcDoc={'<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'"><style>body{font:16px/1.6 system-ui;color:#152748;margin:16px;overflow-wrap:anywhere}pre{white-space:pre-wrap}code{background:#edf2ff}</style>'+output}/>
  if(slug==='css-minifier')return <p>{input.length} → {output.length} characters</p>
  if(slug==='color-converter')return <div className="lab-paint" style={{backgroundColor:output.split('\n')[0]}}/>
  if(slug==='gradient-generator')return <div className="lab-paint" style={{background:output.slice(12,-1)}}/>
  if(slug==='shadow-generator')return <div className="lab-paint"><div style={{boxShadow:output.slice(12,-1)}}>Sample card</div></div>
  return null
}
