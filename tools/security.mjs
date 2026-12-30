const bytes=s=>new TextEncoder().encode(s)
const hex=buffer=>Array.from(new Uint8Array(buffer),b=>b.toString(16).padStart(2,'0')).join('')
async function x509(){
  await import('reflect-metadata')
  return import('@peculiar/x509')
}
export async function makeKeys(mode){
  const algorithm=mode==='RS256'?{name:'RSASSA-PKCS1-v1_5',modulusLength:3072,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'}:{name:'ECDSA',namedCurve:'P-256'}
  return crypto.subtle.generateKey(algorithm,true,['sign','verify'])
}
export async function sample(slug,mode){
  if(slug==='certificate-inspector'){
    const {X509CertificateGenerator}=await x509()
    const cert=await X509CertificateGenerator.createSelfSigned({
      name:'CN=example.org, O=Local Example',serialNumber:'01',
      notBefore:new Date('2025-01-01T00:00:00Z'),notAfter:new Date('2030-01-01T00:00:00Z'),
      keys:await makeKeys('ES256'),signingAlgorithm:{name:'ECDSA',hash:'SHA-256'}
    },crypto)
    return {input:cert.toString('pem')}
  }
  if(slug==='jwt-verifier'){
    const {SignJWT,exportSPKI}=await import('jose')
    const keys=await makeKeys(mode)
    const token=await new SignJWT({sub:'local-demo'}).setProtectedHeader({alg:mode,typ:'JWT'}).sign(keys.privateKey)
    return {input:token,key:await exportSPKI(keys.publicKey)}
  }
  if(slug==='checksum-verifier'){
    const file=new File(['abc'],'sample.txt',{type:'text/plain'})
    return {file,input:hex(await crypto.subtle.digest(mode,bytes('abc')))}
  }
  if(slug==='hmac-generator')return {input:'what do ya want for nothing?',key:'Jefe'}
  if(slug==='password-strength')return {input:'example123'}
  return {}
}
export async function evaluate({slug,input='',key='',mode,file}){
  if(!crypto.subtle)throw Error('Use a browser with Web Crypto on HTTPS or localhost.')
  if(input.length>100000||key.length>8192)throw Error('Use a smaller sample.')
  switch(slug){
    case 'hmac-generator':{
      if(!key)throw Error('Enter a test key.')
      const secret=await crypto.subtle.importKey('raw',bytes(key),{name:'HMAC',hash:mode},false,['sign'])
      return {output:hex(await crypto.subtle.sign('HMAC',secret,bytes(input)))}
    }
    case 'checksum-verifier':{
      if(!file||file.size>50*1024*1024)throw Error('Choose one file up to 50 MB.')
      const expected=input.trim().toLowerCase()
      const length=mode==='SHA-256'?64:128
      if(!/^[a-f0-9]+$/.test(expected)||expected.length!==length)throw Error('Enter exactly '+length+' hexadecimal characters.')
      const actual=hex(await crypto.subtle.digest(mode,await file.arrayBuffer()))
      const valid=expected===actual
      return {valid,output:(valid?'Checksum matches.':'Checksum mismatch.')+'\n\nComputed '+mode+'\n'+actual}
    }
    case 'password-strength':{
      if(!input||input.length>72)throw Error('Use a sample of 1 to 72 characters.')
      const [{ZxcvbnFactory},{dictionary,adjacencyGraphs}]=await Promise.all([import('@zxcvbn-ts/core'),import('@zxcvbn-ts/language-common')])
      const {score}=new ZxcvbnFactory({dictionary,graphs:adjacencyGraphs}).check(input)
      return {score,output:['Very weak','Weak','Fair','Good','Strong'][score]+' · '+score+' / 4\n\n'+(score<3?'Try a longer, randomly generated password. Avoid names and common sequences.':'Use a unique password for each account and store it in a password manager.')+'\n\nThis estimate cannot detect reuse or a breach.'}
    }
    case 'keypair-generator':{
      const {exportSPKI}=await import('jose')
      const keys=await makeKeys(mode)
      return {output:await exportSPKI(keys.publicKey),privateKey:keys.privateKey}
    }
    case 'certificate-inspector':{
      const {X509Certificate}=await x509()
      try{
        if(!file&&!/^-----BEGIN CERTIFICATE-----[A-Za-z0-9+/=\s]+-----END CERTIFICATE-----$/.test(input.trim()))throw Error()
        if(file&&file.size>100000)throw Error()
        const data=file?await file.arrayBuffer():null
        const cert=new X509Certificate(data?new Uint8Array(data)[0]===48?data:new TextDecoder().decode(data):input.trim())
        const now=Date.now()
        const window=now<+cert.notBefore?'Not yet valid':now>+cert.notAfter?'Expired':'Within date range'
        return {output:['Subject: '+cert.subject,'Issuer: '+cert.issuer,'Serial: '+cert.serialNumber,
          'From: '+cert.notBefore.toISOString(),'Until: '+cert.notAfter.toISOString(),'Time check: '+window,
          'Public key: '+cert.publicKey.algorithm.name,'Signature: '+cert.signatureAlgorithm.name,
          'SHA-256 fingerprint: '+hex(await crypto.subtle.digest('SHA-256',cert.rawData)).match(/../g).join(':'),
          'Trust chain, hostname and revocation were not checked.'].join('\n')}
      }catch{throw Error('Choose a single valid X.509 certificate in PEM or DER format.')}
    }
    case 'jwt-verifier':{
      if(!['RS256','ES256'].includes(mode))throw Error('Choose ES256 or RS256.')
      const {importSPKI,compactVerify}=await import('jose')
      let publicKey
      try{publicKey=await importSPKI(key.trim(),mode)}
      catch{throw Error('Enter the matching SPKI public key starting with BEGIN PUBLIC KEY.')}
      try{
        const {payload,protectedHeader}=await compactVerify(input.trim(),publicKey,{algorithms:[mode]})
        const claims=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(payload))
        if(!claims||typeof claims!=='object'||Array.isArray(claims)||protectedHeader.b64===false)throw Error()
        return {valid:true,output:'Signature verified with the supplied '+mode+' public key.\n\nExpiration, issuer, audience and other claims were not validated.'}
      }catch{return {valid:false,output:'Signature check failed. Check the token, public key and selected algorithm.'}}
    }
    default:throw Error('Unknown security operation.')
  }
}
