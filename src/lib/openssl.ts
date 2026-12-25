import { sha256 } from '@noble/hashes/sha2.js'
import { bytesToBase64, randomBytes, toBytes } from './crypto'

const SALTED_MAGIC = 'Salted__'

/** Copies bytes into a plain ArrayBuffer-backed view for Web Crypto. */
function asBuffer(bytes: Uint8Array): Uint8Array<ArrayBuffer> {
  const copy = new Uint8Array(bytes.length)
  copy.set(bytes)
  return copy
}

function concat(...parts: Uint8Array[]): Uint8Array {
  const total = parts.reduce((sum, part) => sum + part.length, 0)
  const out = new Uint8Array(total)
  let offset = 0
  for (const part of parts) {
    out.set(part, offset)
    offset += part.length
  }
  return out
}

/**
 * OpenSSL's EVP_BytesToKey with SHA-256 and one iteration, the default that
 * `openssl enc -aes-256-cbc -md sha256 -salt` uses. The first 32 bytes become
 * the AES-256 key and the next 16 bytes the CBC IV.
 */
export function evpBytesToKey(
  passphrase: string,
  salt: Uint8Array,
  keyLength = 32,
  ivLength = 16,
): { key: Uint8Array<ArrayBuffer>; iv: Uint8Array<ArrayBuffer> } {
  const password = toBytes(passphrase)
  const need = keyLength + ivLength
  const chunks: Uint8Array[] = []
  let previous: Uint8Array = new Uint8Array(0)
  let length = 0
  while (length < need) {
    previous = sha256(concat(previous, password, salt))
    chunks.push(previous)
    length += previous.length
  }
  const material = concat(...chunks).slice(0, need)
  return {
    key: asBuffer(material.slice(0, keyLength)),
    iv: asBuffer(material.slice(keyLength, need)),
  }
}

function startsWithSalted(bytes: Uint8Array): boolean {
  if (bytes.length < SALTED_MAGIC.length) return false
  for (let i = 0; i < SALTED_MAGIC.length; i += 1) {
    if (bytes[i] !== SALTED_MAGIC.charCodeAt(i)) return false
  }
  return true
}

/** Encrypts bytes into the OpenSSL "Salted__" + salt + AES-256-CBC payload. */
export async function opensslEncrypt(passphrase: string, data: Uint8Array): Promise<Uint8Array> {
  const subtle = globalThis.crypto?.subtle
  if (!subtle) throw new Error('Web Crypto is not available. Use a modern browser over HTTPS or localhost.')
  const salt = randomBytes(8)
  const { key, iv } = evpBytesToKey(passphrase, salt)
  const cryptoKey = await subtle.importKey('raw', key, { name: 'AES-CBC' }, false, ['encrypt'])
  const ciphertext = new Uint8Array(
    await subtle.encrypt({ name: 'AES-CBC', iv }, cryptoKey, asBuffer(data)),
  )
  return concat(toBytes(SALTED_MAGIC), salt, ciphertext)
}

/**
 * Decrypts an OpenSSL salted payload. Base64 text produced with `-a` is also
 * accepted, because the tool tries to decode it when the raw bytes do not start
 * with "Salted__".
 */
export async function opensslDecrypt(passphrase: string, payload: Uint8Array): Promise<Uint8Array> {
  const subtle = globalThis.crypto?.subtle
  if (!subtle) throw new Error('Web Crypto is not available. Use a modern browser over HTTPS or localhost.')
  let bytes = payload
  if (!startsWithSalted(bytes)) {
    const text = new TextDecoder().decode(bytes).replace(/\s+/g, '')
    if (!/^[A-Za-z0-9+/=_-]+$/.test(text)) {
      throw new Error('Expected an OpenSSL salted payload (it must start with "Salted__").')
    }
    try {
      const decoded = atob(text.replace(/-/g, '+').replace(/_/g, '/'))
      const raw = new Uint8Array(decoded.length)
      for (let i = 0; i < decoded.length; i += 1) raw[i] = decoded.charCodeAt(i)
      if (startsWithSalted(raw)) bytes = raw
    } catch {
      // Keep the original bytes and let the magic check below report the error.
    }
  }
  if (!startsWithSalted(bytes) || bytes.length < 16 + 16) {
    throw new Error('Expected an OpenSSL salted payload (it must start with "Salted__").')
  }
  const salt = bytes.slice(8, 16)
  const ciphertext = bytes.slice(16)
  const { key, iv } = evpBytesToKey(passphrase, salt)
  const cryptoKey = await subtle.importKey('raw', key, { name: 'AES-CBC' }, false, ['decrypt'])
  const plaintext = await subtle.decrypt({ name: 'AES-CBC', iv }, cryptoKey, asBuffer(ciphertext))
  return new Uint8Array(plaintext)
}

export { bytesToBase64 }
