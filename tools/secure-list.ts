import type {Tool} from './registry'
const common={engine:'secure',category:'security',status:'published',processingMode:'browser',limit:100000,article:'',example:'Local fixture',secret:true} as const
const hashes=['SHA-256','SHA-512']
const keys=['ES256','RS256']
export const secureTools:Tool[]=[
  {...common,slug:'hmac-generator',name:'HMAC generator',description:'Compute a SHA-256 or SHA-512 message authentication code from a UTF-8 test key and message.',
    label:'Message',modes:hashes,related:['sha-hash','hex-converter'],
    steps:['Enter the exact message, including any line breaks.','Supply a disposable test key as text.','Choose the hash and compare the full hexadecimal output.'],
    explanation:'The example uses the RFC 4231 test message with key Jefe. The SHA-256 result starts with 5bdcc146. Both fields use UTF-8 encoding and the text area normalizes line breaks.',
    question:'Is a hex-looking key decoded?',answer:'No. A key such as 4142 is interpreted as four characters. Do not enter production secrets.'},
  {...common,slug:'password-strength',name:'Password strength estimator',description:'Evaluate a sample password for common words and predictable patterns with a local strength meter.',
    label:'Disposable sample only',modes:['Estimate strength'],related:['password-generator','word-counter'],
    steps:['Choose a fictional sample of up to 72 characters.','Run the estimator to see its rating.','Compare longer alternatives without entering your actual passwords.'],
    explanation:'The zxcvbn estimator checks patterns and a local common-word dictionary. The meter runs from zero to four. A high score cannot establish that a password is private or unique.',
    question:'Does it check leaked passwords?',answer:'No breach service is queried. This estimate is limited to patterns recognized on this device.'},
  {...common,slug:'checksum-verifier',name:'File checksum verifier',description:'Compare a local file with an expected SHA-256 or SHA-512 checksum without uploading the file.',
    label:'Expected hexadecimal checksum',modes:hashes,related:['sha-hash','hex-converter'],
    steps:['Select a file up to 50 MB.','Choose the algorithm and paste the expected digest from a trusted source.','Compare the result and review the full computed checksum.'],
    explanation:'The sample contains exactly the three bytes for abc. The tool hashes raw file bytes including any trailing newlines. Uppercase and lowercase hexadecimal digits are accepted.',
    question:'Does a match prove a download is safe?',answer:'A match only confirms agreement with the supplied checksum. The trustworthiness of that checksum matters.'},
  {...common,slug:'certificate-inspector',name:'X.509 certificate inspector',description:'Read the subject, issuer, dates, public key algorithm and SHA-256 fingerprint of a certificate.',
    label:'PEM certificate',modes:['Inspect certificate'],related:['jwt-verifier','checksum-verifier'],
    steps:['Paste a single public PEM certificate or choose a PEM or DER file.','Check the issuer and validity window against the device clock.','Compare its fingerprint with an independently trusted value.'],
    explanation:'The example is a temporary self-signed certificate for example.org created locally. No host is contacted. The date check alone cannot establish trust.',
    question:'Can this validate a TLS website?',answer:'No. The inspector does not verify server ownership, hostname, certificate chain or revocation. Never supply a private key.'},
  {...common,slug:'jwt-verifier',name:'JWT signature verifier',description:'Check an ES256 or RS256 token signature against a public key you supply locally.',
    label:'JWT in compact form',modes:keys,related:['jwt-decoder','keypair-generator'],
    steps:['Choose the expected signing algorithm independently of the token.','Paste a test JWT and a trusted SPKI public key in PEM format.','Run the signature check and read the scope of the result.'],
    explanation:'The example creates a fresh test token and public key in the browser. Verification accepts only the selected algorithm. Remote key URLs are never fetched.',
    question:'Can I use a positive result as an authorization decision?',answer:'No. This checks only the signature and payload shape. Expiration, issuer, audience, application policy and key provenance require separate validation.'},
  {...common,slug:'keypair-generator',name:'Local signing key pair generator',description:'Create a disposable ECDSA P-256 or RSA 3072 signing key pair for local development.',
    modes:keys,related:['jwt-verifier','certificate-inspector'],
    steps:['Choose ES256 for P-256 or RS256 for RSA 3072.','Generate a fresh test pair and copy the public SPKI key.','Only export the unencrypted PKCS#8 private key if your test requires it.'],
    explanation:'Web Crypto generates a new pair on every run. Only the public key is shown. Reset discards the page reference to the private key. Existing downloads remain on your device.',
    question:'Is this suitable for production keys?',answer:'Use a managed key store for production. The optional private-key export is unencrypted. Anyone with that file can use the key.'}
]
