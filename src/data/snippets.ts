export type Snippet = {
  js: string
  python: string
  cli: string
}

/** JavaScript, Python and command-line examples shown on every tool page. */
export const snippets: Record<string, Snippet> = {
  'hash-generator': {
    js: `import { md5 } from '@noble/hashes/legacy.js'   // npm i @noble/hashes
import { sha3_256 } from '@noble/hashes/sha3.js'
import { bytesToHex } from '@noble/hashes/utils.js'

const data = new TextEncoder().encode('hello')
const digest = await crypto.subtle.digest('SHA-256', data)
const sha256 = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')

console.log({ sha256, md5: bytesToHex(md5(data)), sha3: bytesToHex(sha3_256(data)) })`,
    python: `import bcrypt, hashlib   # pip install bcrypt

data = b'hello'
print(hashlib.sha256(data).hexdigest())
print(hashlib.md5(data).hexdigest())        # legacy only
print(hashlib.sha3_256(data).hexdigest())
print(bcrypt.hashpw(b'secret', bcrypt.gensalt(rounds=12)))`,
    cli: `# SHA-256, MD5 and SHA3-256 of a string
printf 'hello' | sha256sum
printf 'hello' | md5sum
printf 'hello' | openssl dgst -sha3-256

# File checksum, to compare with a published value
sha256sum file.bin

# bcrypt hash (apache2-utils)
htpasswd -nbB user secret`,
  },
  'hash-identifier': {
    js: `// Narrow the algorithm family from length and alphabet
const candidates = (hash) => {
  const h = hash.trim()
  if (/^\\$2[aby]\\$\\d{2}\\$/.test(h)) return ['bcrypt']
  if (/^\\$argon2(id|i|d)\\$/.test(h)) return ['Argon2']
  if (h.startsWith('$pbkdf2-')) return ['PBKDF2']
  if (!/^[0-9a-f]+$/i.test(h)) return ['Not a hex digest']
  return { 32: ['MD5', 'NTLM', 'MD4'], 40: ['SHA-1', 'RIPEMD-160'], 64: ['SHA-256', 'SHA3-256', 'BLAKE2s'], 128: ['SHA-512', 'SHA3-512', 'Whirlpool'] }[h.length] ?? ['Unknown length']
}
console.log(candidates('5d41402abc4b2a76b9719d911017c592'))`,
    python: `import re
def candidates(h):
    h = h.strip()
    if re.match(r'^\\$2[aby]\\$\\d{2}\\$', h): return ['bcrypt']
    if re.match(r'^\\$argon2(id|i|d)\\$', h): return ['Argon2']
    if not re.fullmatch(r'[0-9a-fA-F]+', h): return ['Not a hex digest']
    return {32: ['MD5', 'NTLM'], 40: ['SHA-1'], 64: ['SHA-256', 'SHA3-256'], 128: ['SHA-512', 'SHA3-512']}.get(len(h), ['Unknown length'])
print(candidates('5d41402abc4b2a76b9719d911017c592'))`,
    cli: `# hashID maps a hash to hashcat modes
pip install hashid
hashid '5d41402abc4b2a76b9719d911017c592'

# hash-identifier runs an interactive prompt
hash-identifier`,
  },
  'hmac-generator': {
    js: `import { createHmac, timingSafeEqual } from 'node:crypto'

const secret = process.env.WEBHOOK_SECRET
const body = '{"event":"payment.succeeded","id":"evt_123"}'
const expected = createHmac('sha256', secret).update(body).digest()
console.log(expected.toString('hex'))

// Constant-time comparison against the signature you received
const received = Buffer.from(process.argv[2] ?? '', 'hex')
const valid = expected.length === received.length && timingSafeEqual(expected, received)
console.log('valid:', valid)`,
    python: `import hmac, hashlib
secret = b'whsec_example_shared_secret'
body = b'{"event":"payment.succeeded","id":"evt_123"}'
signature = hmac.new(secret, body, hashlib.sha256).hexdigest()
print(signature)
ok = hmac.compare_digest(signature, 'paste-expected-signature-here')
print('valid' if ok else 'invalid')`,
    cli: `# Hex HMAC-SHA256 of an exact payload
printf '%s' '{"event":"payment.succeeded"}' | openssl dgst -sha256 -hmac 'whsec_example_shared_secret'

# Base64 signature instead of hex
printf '%s' 'payload' | openssl dgst -sha256 -hmac 'secret' -binary | base64`,
  },
  'aes-encryption': {
    js: `import { randomBytes, pbkdf2Sync, createCipheriv } from 'node:crypto'

const salt = randomBytes(16), iv = randomBytes(12)
const key = pbkdf2Sync('correct horse battery staple', salt, 210000, 32, 'sha256')
const cipher = createCipheriv('aes-256-gcm', key, iv)
const ct = Buffer.concat([cipher.update('hello', 'utf8'), cipher.final()])
const tag = cipher.getAuthTag()
// v1.<salt>.<iv>.<ciphertext+tag>: the format this page produces
console.log(['v1', salt.toString('base64'), iv.toString('base64'), Buffer.concat([ct, tag]).toString('base64')].join('.'))`,
    python: `# pip install cryptography
import os, base64
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

salt, iv = os.urandom(16), os.urandom(12)
key = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=210000).derive(b'pass')
ct = AESGCM(key).encrypt(iv, b'hello', None)
print('v1.' + '.'.join(base64.b64encode(p).decode() for p in (salt, iv, ct)))`,
    cli: `# OpenSSL-compatible AES-256-CBC, the same format as the OpenSSL mode here
openssl enc -aes-256-cbc -md sha256 -salt -in plain.txt -out secret.enc
openssl enc -d -aes-256-cbc -md sha256 -in secret.enc -out plain.txt

# Base64 output instead of a binary file
openssl enc -aes-256-cbc -md sha256 -salt -a -in plain.txt`,
  },
  'rsa-key-workbench': {
    js: `import { generateKeyPairSync, publicEncrypt, privateDecrypt, constants } from 'node:crypto'

const { publicKey, privateKey } = generateKeyPairSync('rsa', {
  modulusLength: 2048,
  publicKeyEncoding: { type: 'spki', format: 'pem' },
  privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
})
const pad = constants.RSA_PKCS1_OAEP_PADDING
const ct = publicEncrypt({ key: publicKey, padding: pad }, Buffer.from('short message'))
console.log(privateDecrypt({ key: privateKey, padding: pad }, ct).toString())`,
    python: `# pip install cryptography
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding, rsa

key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
pem = key.private_bytes(serialization.Encoding.PEM, serialization.PrivateFormat.PKCS8, serialization.NoEncryption())
oaep = padding.OAEP(mgf=padding.MGF1(hashes.SHA256()), algorithm=hashes.SHA256(), label=None)
ct = key.public_key().encrypt(b'short message', oaep)
print(key.decrypt(ct, oaep))`,
    cli: `openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out private.pem
openssl pkey -in private.pem -pubout -out public.pem
openssl pkeyutl -encrypt -pubin -inkey public.pem -in msg.txt -out msg.enc \\
  -pkeyopt rsa_padding_mode:oaep -pkeyopt rsa_oaep_md:sha256
openssl pkeyutl -decrypt -inkey private.pem -in msg.enc`,
  },
  'password-generator': {
    js: `import { randomInt, randomBytes } from 'node:crypto'

// Rejection sampling keeps every character equally likely
const alphabet = 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%^&*'
let password = ''
for (let i = 0; i < 24; i += 1) password += alphabet[randomInt(alphabet.length)]
console.log(password)
console.log(randomBytes(24).toString('base64url'))`,
    python: `import secrets, string
alphabet = string.ascii_letters + string.digits + '!@#$%^&*'
print(''.join(secrets.choice(alphabet) for _ in range(24)))
print(secrets.token_urlsafe(24))`,
    cli: `openssl rand -base64 24
openssl rand -hex 16

# Passphrase from five random dictionary words
shuf -n 5 /usr/share/dict/words | tr '\\n' '-'`,
  },
  'checksum-generator': {
    js: `import { crc32 } from 'node:zlib'   // Node 22.2+
import { readFileSync } from 'node:fs'

const crc = crc32(readFileSync('file.bin'))
console.log(crc.toString(16).padStart(8, '0'))   // same CRC-32 as ZIP and PNG`,
    python: `import zlib
data = open('file.bin', 'rb').read()
print(format(zlib.crc32(data) & 0xffffffff, '08x'))    # CRC-32
print(format(zlib.adler32(data) & 0xffffffff, '08x'))  # Adler-32`,
    cli: `# GNU coreutils 9+: CRC-32 without a script
cksum --algorithm=crc32 file.bin

# CRC-32 with Python, works everywhere
python3 -c "import zlib,sys; print('%08x' % (zlib.crc32(open(sys.argv[1],'rb').read()) & 0xffffffff))" file.bin`,
  },
  'key-derivation': {
    js: `import { pbkdf2Sync, hkdfSync } from 'node:crypto'

const salt = Buffer.from('a3f1c2d4e5b6a7c8', 'hex')   // store this with the derived key
const key = pbkdf2Sync('correct horse battery staple', salt, 210000, 32, 'sha256')
console.log(key.toString('hex'))
console.log(Buffer.from(hkdfSync('sha256', key, salt, 'encryptool', 32)).toString('hex'))`,
    python: `import hashlib
key = hashlib.pbkdf2_hmac('sha256', b'correct horse battery staple', bytes.fromhex('a3f1c2d4e5b6a7c8'), 210000, dklen=32)
print(key.hex())

# HKDF expand (pip install cryptography)
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
print(HKDF(algorithm=hashes.SHA256(), length=32, salt=b'salt', info=b'encryptool').derive(key).hex())`,
    cli: `# OpenSSL 3: PBKDF2-HMAC-SHA256, 210,000 iterations, 32-byte key
openssl kdf -keylen 32 -kdfopt digest:SHA256 -kdfopt pass:'correct horse' \\
  -kdfopt salt:0011223344556677 -kdfopt iter:210000 PBKDF2`,
  },
  base64: {
    js: `// Unicode-safe Base64 and Base64URL
const bytes = new TextEncoder().encode('héllo world')
const base64 = Buffer.from(bytes).toString('base64')
const urlSafe = base64.replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '')
console.log(base64, urlSafe)
console.log(Buffer.from(base64, 'base64').toString('utf8'))`,
    python: `import base64
raw = base64.b64encode('héllo world'.encode())
url = base64.urlsafe_b64encode(b'hello\xfb').rstrip(b'=')
print(raw.decode(), url.decode(), base64.b64decode(raw).decode())`,
    cli: `printf 'hello world' | base64            # aGVsbG8gd29ybGQ=
printf 'aGVsbG8gd29ybGQ=' | base64 -d

# URL-safe without padding
printf 'hello' | base64 | tr '+/' '-_' | tr -d '='`,
  },
  'url-encoder': {
    js: `// Component mode: escapes &, = and / as well
encodeURIComponent('a b&c=d/e?f')
// 'a%20b%26c%3Dd%2Fe%3Ff'
decodeURIComponent('a%20b%26c%3Dd%2Fe%3Ff')

// Full-URL mode: keeps the URL structure
encodeURI('https://example.com/a b?x=1&y=2')`,
    python: `from urllib.parse import quote, unquote, urlencode
print(quote('a b&c=d/e?f', safe=''))        # a%20b%26c%3Dd%2Fe%3Ff
print(unquote('a%20b%26c%3Dd%2Fe%3Ff'))     # a b&c=d/e?f
print(urlencode({'q': 'hash generator', 'page': 2}))`,
    cli: `# jq's @uri filter percent-encodes a value
printf '%s' 'a b&c=d/e' | jq -sRr @uri

# Decode with Python
python3 -c "import sys, urllib.parse; print(urllib.parse.unquote(sys.argv[1]))" 'a%20b%26c'`,
  },
  'json-formatter': {
    js: `const raw = '{"b":1,"a":[2,3]}'
const value = JSON.parse(raw)                   // throws with a position on bad JSON
console.log(JSON.stringify(value, null, 2))     // pretty print
console.log(JSON.stringify(value))              // minify

const sortKeys = (v) => Array.isArray(v) ? v.map(sortKeys) : v && typeof v === 'object'
  ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sortKeys(v[k])])) : v
console.log(JSON.stringify(sortKeys(value), null, 2))`,
    python: `import json
value = json.loads('{"b":1,"a":[2,3]}')
print(json.dumps(value, indent=2, sort_keys=True))   # pretty and sorted
print(json.dumps(value, separators=(',', ':')))      # minified`,
    cli: `jq . data.json                  # pretty print
jq -c . data.json               # minify
jq -S . data.json               # sort keys recursively
python3 -m json.tool data.json  # validate and format without jq`,
  },
  'jwt-decoder': {
    js: `const token = 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjMifQ.signature'
const [header, payload, signature] = token.split('.')
const decode = (part) => JSON.parse(Buffer.from(part, 'base64url').toString('utf8'))
console.log(decode(header), decode(payload), signature.length > 0)
// Decoding is not verification: check the signature with the issuer's key.`,
    python: `import base64, json
def decode(part):
    return json.loads(base64.urlsafe_b64decode(part + '=' * (-len(part) % 4)))
header, payload, _ = token.split('.')
print(decode(header), decode(payload))
# Verify with PyJWT: jwt.decode(token, key, algorithms=['HS256'], audience='api')`,
    cli: `# Print the decoded payload of a token stored in a file
cut -d. -f2 token.txt | tr '_-' '/+' | base64 -d 2>/dev/null | jq .

# Verify an HS256 token with PyJWT (pip install pyjwt)
python3 -c "import jwt,sys; print(jwt.decode(sys.argv[1], sys.argv[2], algorithms=['HS256']))" "$TOKEN" "$SECRET"`,
  },
  'ip-calculator': {
    js: `// IPv4 maths with plain 32-bit integers
const toInt = (ip) => ip.split('.').reduce((n, o) => (n << 8) + Number(o), 0) >>> 0
const toIp = (n) => [24, 16, 8, 0].map((s) => (n >>> s) & 255).join('.')
const [base, prefix] = '192.168.10.25/24'.split('/')
const mask = prefix === '0' ? 0 : (0xffffffff << (32 - Number(prefix))) >>> 0
const network = toInt(base) & mask
console.log(toIp(network), toIp(network | ~mask), toIp(mask), 2 ** (32 - Number(prefix)) - 2)`,
    python: `import ipaddress
net = ipaddress.ip_network('192.168.10.25/24', strict=False)
print(net.network_address, net.broadcast_address, net.netmask)
print(net.num_addresses - 2, 'usable hosts:', net[1], 'to', net[-2])
print(list(net.subnets(new_prefix=26)))`,
    cli: `# ipcalc prints network, broadcast, host range and mask
ipcalc 192.168.10.25/24

# sipcalc adds a binary breakdown
sipcalc 192.168.10.25/24`,
  },
  'uuid-generator': {
    js: `// Cryptographically random UUID v4 (Node 19+ and every modern browser)
const ids = Array.from({ length: 5 }, () => crypto.randomUUID())
console.log(ids)
console.log(crypto.randomUUID().toUpperCase().replace(/-/g, ''))`,
    python: `import uuid
print(uuid.uuid4())                                   # version 4, random
print(str(uuid.uuid4()).upper().replace('-', ''))
print(uuid.UUID('12345678-1234-5678-1234-567812345678').version)`,
    cli: `uuidgen
uuidgen | tr '[:upper:]' '[:lower:]'
uuidgen | tr -d '-'          # 32 hex characters
python3 -c "import uuid; [print(uuid.uuid4()) for _ in range(5)]"`,
  },
  'timestamp-converter': {
    js: `const date = new Date(1767225600000)
console.log(date.toISOString())             // 2026-01-01T00:00:00.000Z
console.log(Math.floor(Date.now() / 1000))  // current Unix seconds
console.log(date.toUTCString(), date.toLocaleString())
// Seconds and microseconds: scale to milliseconds first
console.log(new Date(1767225600 * 1000).toISOString())`,
    python: `from datetime import datetime, timezone
ts = 1767225600
print(datetime.fromtimestamp(ts, tz=timezone.utc).isoformat())  # 2026-01-01T00:00:00+00:00
print(datetime.now(timezone.utc).timestamp())
print(int(datetime(2026, 1, 1, tzinfo=timezone.utc).timestamp()))`,
    cli: `date -u -d @1767225600            # GNU date, UTC
date -u +%s                      # current Unix seconds
date -u +%Y-%m-%dT%H:%M:%SZ      # current ISO 8601 time
# macOS: date -u -r 1767225600`,
  },
  'qr-code-generator': {
    js: `// npm i qrcode
import QRCode from 'qrcode'

await QRCode.toFile('qr.png', 'https://encryptool.online', { errorCorrectionLevel: 'M', width: 512 })
console.log(await QRCode.toString('https://encryptool.online', { type: 'svg' }))`,
    python: `# pip install qrcode[pil]
import qrcode
img = qrcode.make('https://encryptool.online', error_correction=qrcode.constants.ERROR_CORRECT_M)
img.save('qr.png')`,
    cli: `# qrencode from the qrencode package
qrencode -o qr.png -l M -s 10 'https://encryptool.online'
qrencode -t SVG -o qr.svg 'https://encryptool.online'`,
  },
  'username-generator': {
    js: `const adjectives = ['swift', 'amber', 'quiet', 'north', 'cipher']
const nouns = ['falcon', 'otter', 'cedar', 'harbor', 'comet']
const pick = (list) => list[crypto.getRandomValues(new Uint32Array(1))[0] % list.length]
const digits = 100 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900)
console.log(pick(adjectives) + '_' + pick(nouns) + digits)`,
    python: `import secrets
adjectives = ['swift', 'amber', 'quiet', 'north', 'cipher']
nouns = ['falcon', 'otter', 'cedar', 'harbor', 'comet']
print(f'{secrets.choice(adjectives)}_{secrets.choice(nouns)}{secrets.randbelow(900) + 100}')`,
    cli: `# Pick one random adjective and noun with shuf
echo "$(shuf -n1 -e swift amber quiet north cipher)_$(shuf -n1 -e falcon otter cedar harbor comet)$((RANDOM % 900 + 100))"`,
  },
}
