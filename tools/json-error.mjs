// Some engines report an unexpected token without a location.
// Walk tokens only on syntax failure. An explicit stack bounds call depth.
export function errorOffset(text) {
  const token = /[ \t\r\n]+|"(?:[^"\\\x00-\x1f]|\\(?:["\\/bfnrt]|u[\da-fA-F]{4}))*"|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?|true|false|null|[{}\[\],:]/y
  const stack = ['value']
  while (token.lastIndex < text.length) {
    const offset = token.lastIndex
    const match = token.exec(text)
    if (!match) return offset
    const part = match[0]
    if (/^\s/.test(part)) continue
    const expected = stack.pop()
    if (expected === 'object' && part === '}') continue
    if (expected === 'array' && part === ']') continue
    if (expected === 'object' || expected === 'key') {
      if (part[0] !== '"') return offset
      stack.push('}', 'value', ':')
    } else if (expected === 'array' || expected === 'value') {
      if (expected === 'array') stack.push(']')
      if (part === '{') stack.push('object')
      else if (part === '[') stack.push('array')
      else if (/^[,:\]}]$/.test(part)) return offset
    } else if (part === ',' && expected === '}') stack.push('key')
    else if (part === ',' && expected === ']') stack.push(']', 'value')
    else if (part !== expected) return offset
  }
  return text.length
}
