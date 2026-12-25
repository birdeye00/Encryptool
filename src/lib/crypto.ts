const textEncoder = new TextEncoder()
const textDecoder = new TextDecoder()

export function toBytes(text: string): Uint8Array<ArrayBuffer> {
  const encoded = textEncoder.encode(text)
  const copy = new Uint8Array(encoded.byteLength)
  copy.set(encoded)
  return copy
}

export function fromBytes(bytes: Uint8Array): string {
  return textDecoder.decode(bytes)
}

export function bytesToHex(bytes: Uint8Array): string {
  let out = ''
  for (const byte of bytes) {
    out += byte.toString(16).padStart(2, '0')
  }
  return out
}

export function hexToBytes(hex: string): Uint8Array<ArrayBuffer> {
  const clean = hex.replace(/[^0-9a-fA-F]/g, '')
  if (clean.length === 0) throw new Error('Enter a hexadecimal value.')
  if (clean.length % 2 !== 0) throw new Error('Hex input must contain an even number of digits.')
  const out = new Uint8Array(clean.length / 2)
  for (let i = 0; i < out.length; i += 1) {
    out[i] = Number.parseInt(clean.slice(i * 2, i * 2 + 2), 16)
  }
  return out
}

export function bytesToBase64(bytes: Uint8Array): string {
  let binary = ''
  const chunkSize = 0x8000
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize))
  }
  return btoa(binary)
}

export function base64ToBytes(input: string): Uint8Array<ArrayBuffer> {
  const clean = input.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/')
  const remainder = clean.length % 4
  const padded = remainder === 0 ? clean : clean + '='.repeat(4 - remainder)
  let binary: string
  try {
    binary = atob(padded)
  } catch {
    throw new Error('That is not valid Base64 input.')
  }
  const out = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i += 1) {
    out[i] = binary.charCodeAt(i)
  }
  return out
}

export function encodeBase64(text: string, urlSafe = false): string {
  let output = bytesToBase64(toBytes(text))
  if (urlSafe) {
    output = output.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  }
  return output
}

export function decodeBase64(input: string): string {
  return fromBytes(base64ToBytes(input))
}

export function getSubtle(): SubtleCrypto {
  const subtle = globalThis.crypto?.subtle
  if (!subtle) {
    throw new Error('Web Crypto is not available. Use a modern browser over HTTPS or localhost.')
  }
  return subtle
}

export function randomBytes(length: number): Uint8Array<ArrayBuffer> {
  const bytes = new Uint8Array(length)
  crypto.getRandomValues(bytes)
  return bytes
}

export function randomInt(max: number): number {
  if (max <= 0) throw new Error('randomInt requires a positive bound.')
  const limit = Math.floor(0x100000000 / max) * max
  const buffer = new Uint32Array(1)
  let value = 0
  do {
    crypto.getRandomValues(buffer)
    value = buffer[0]
  } while (value >= limit)
  return value % max
}

export function pick<T>(items: readonly T[]): T {
  return items[randomInt(items.length)]
}

export async function digest(algorithm: string, data: BufferSource): Promise<Uint8Array<ArrayBuffer>> {
  const result = await getSubtle().digest(algorithm, data)
  return new Uint8Array(result)
}

export function readFileAsBytes(file: File): Promise<Uint8Array<ArrayBuffer>> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(new Uint8Array(reader.result as ArrayBuffer))
    reader.onerror = () => reject(reader.error ?? new Error('The file could not be read.'))
    reader.readAsArrayBuffer(file)
  })
}

export function formatBytes(value: number): string {
  if (value < 1024) return `${value} B`
  if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} KB`
  return `${(value / (1024 * 1024)).toFixed(2)} MB`
}

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256)
  for (let n = 0; n < 256; n += 1) {
    let c = n
    for (let k = 0; k < 8; k += 1) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    }
    table[n] = c >>> 0
  }
  return table
})()

export function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff
  for (const byte of bytes) {
    crc = CRC32_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8)
  }
  return (crc ^ 0xffffffff) >>> 0
}

export function crc16(bytes: Uint8Array): number {
  let crc = 0xffff
  for (const byte of bytes) {
    crc ^= byte << 8
    for (let i = 0; i < 8; i += 1) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff
    }
  }
  return crc & 0xffff
}

export function adler32(bytes: Uint8Array): number {
  let a = 1
  let b = 0
  for (const byte of bytes) {
    a = (a + byte) % 65521
    b = (b + a) % 65521
  }
  return ((b << 16) | a) >>> 0
}

export function pemToBytes(pem: string): Uint8Array<ArrayBuffer> {
  const body = pem
    .replace(/-----BEGIN [^-]+-----/g, '')
    .replace(/-----END [^-]+-----/g, '')
    .replace(/\s+/g, '')
  if (!body) throw new Error('That does not look like a PEM encoded key.')
  return base64ToBytes(body)
}

export function bytesToPem(bytes: Uint8Array, label: string): string {
  const base64 = bytesToBase64(bytes).replace(/(.{64})/g, '$1\n').trim()
  return `-----BEGIN ${label}-----\n${base64}\n-----END ${label}-----`
}

export function entropyBits(length: number, poolSize: number): number {
  if (poolSize <= 1) return 0
  return Math.round(length * Math.log2(poolSize))
}
