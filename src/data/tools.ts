import type { IconName } from '../components/Icon'
import type { CategoryId } from './categories'

export type Tool = {
  slug: string
  name: string
  description: string
  category: CategoryId
  icon: IconName
  /** Date this tool page was last checked and updated. */
  reviewed: string
  keywords: string[]
  features: string[]
  about: string[]
}

export const tools: Tool[] = [
  // Cryptography & Security
  {
    slug: 'hash-generator',
    reviewed: '2026-12-25',
    name: 'Hash Generator',
    description: 'Create SHA-256, SHA-512, SHA-3, MD5, SHA-1 and bcrypt digests from text or files.',
    category: 'cryptography',
    icon: 'hash',
    keywords: ['sha256', 'sha512', 'sha3', 'md5', 'bcrypt', 'sha1', 'digest', 'checksum', 'file hash'],
    features: [
      'Hashes text or an entire file without uploading it',
      'Supports SHA-2, SHA-3, MD5, SHA-1 and bcrypt with 8 to 12 rounds',
      'Hex and Base64 output with one-click copy',
      'Compare a computed digest against an expected value',
    ],
    about: [
      'A cryptographic hash turns any input into a fixed-length fingerprint. Change a single character and the digest changes completely, which makes hashes useful for verifying downloads, detecting corruption and comparing large files without storing them.',
      'This tool uses the Web Crypto API plus audited JavaScript implementations in your browser. Files are read locally with the File API and never leave your device. MD5 and SHA-1 are included for legacy compatibility only; prefer SHA-256, SHA-3 or bcrypt for anything security related.',
    ],
  },
  {
    slug: 'hash-identifier',
    reviewed: '2026-11-19',
    name: 'Hash Identifier',
    description: 'Identify likely hash algorithms from a digest length and character set.',
    category: 'cryptography',
    icon: 'fingerprint',
    keywords: ['hash identifier', 'identify hash', 'md5', 'bcrypt', 'argon2', 'sha512'],
    features: [
      'Recognises common hex, Base64 and modular crypt formats',
      'Explains why each candidate matched',
      'Covers MD5, SHA family, bcrypt, Argon2 and more',
      'Works entirely offline in the browser',
    ],
    about: [
      'Hash identification is pattern matching, not proof. The length and alphabet of a digest narrow down the algorithm family: 32 hexadecimal characters suggest MD5, 64 suggest SHA-256, and prefixes such as $2b$ or $argon2id$ reveal password hashing schemes directly.',
      'Treat the results as candidates. A salted or truncated digest can match several formats, and only the system that produced the hash can confirm the algorithm with certainty.',
    ],
  },
  {
    slug: 'hmac-generator',
    reviewed: '2026-11-20',
    name: 'HMAC Generator',
    description: 'Sign messages with HMAC-SHA and verify signatures against a shared secret.',
    category: 'cryptography',
    icon: 'key',
    keywords: ['hmac', 'message authentication', 'signature', 'sha256 hmac', 'webhook signing'],
    features: [
      'HMAC with SHA-1, SHA-256, SHA-384 and SHA-512',
      'Hex or Base64 signature output',
      'Constant-time style comparison to verify a signature',
      'Useful for testing webhook signing schemes',
    ],
    about: [
      'HMAC combines a message with a secret key and a hash function to produce a signature that proves both integrity and authenticity. It is the mechanism behind signed webhooks, API request signing and session cookies in many frameworks.',
      'Both sides must use the same secret, hash function and message bytes. The verifier here compares your stored signature with the computed one and reports whether they match, which is handy when debugging a failing webhook signature.',
    ],
  },
  {
    slug: 'aes-encryption',
    reviewed: '2026-11-21',
    name: 'AES Encryption',
    description: 'Encrypt and decrypt text or files with AES-256-GCM, or use the OpenSSL-compatible AES-256-CBC format.',
    category: 'cryptography',
    icon: 'lock',
    keywords: ['aes', 'aes-256', 'gcm', 'cbc', 'openssl compatible', 'encrypt text', 'encrypt file', 'decrypt', 'pbkdf2'],
    features: [
      'AES-256-GCM with authenticated encryption',
      'OpenSSL-compatible AES-256-CBC (Salted__, SHA-256 KDF)',
      'Text mode and file mode with download',
      'PBKDF2 key derivation with a random salt and IV for every message',
    ],
    about: [
      'AES-GCM is an authenticated cipher: it encrypts your text and also detects tampering. A wrong passphrase or altered ciphertext fails to decrypt instead of returning garbage, which is exactly the behaviour you want.',
      'The passphrase is stretched into a 256-bit key with PBKDF2-SHA256 and a random salt, then a fresh 96-bit IV is generated for each message. The output packs the version, salt, IV and ciphertext together so it can be decrypted later in this tool. The OpenSSL-compatible mode instead writes the standard Salted__ header and AES-256-CBC ciphertext that openssl enc -aes-256-cbc -md sha256 -salt reads and writes, for both text and files.',
    ],
  },
  {
    slug: 'rsa-key-workbench',
    reviewed: '2026-11-22',
    name: 'RSA & ECC Key Workbench',
    description: 'Generate RSA or ECDSA key pairs, export PEM keys and encrypt with RSA-OAEP.',
    category: 'cryptography',
    icon: 'shield',
    keywords: ['rsa', 'ecdsa', 'pem', 'key pair', 'rsa-oaep', 'public key', 'private key'],
    features: [
      'RSA-OAEP 2048, 3072 and 4096-bit keys',
      'ECDSA P-256 and P-384 key pairs',
      'PEM export in SPKI and PKCS#8 formats',
      'Encrypt and decrypt short messages with RSA-OAEP',
    ],
    about: [
      'Public-key cryptography splits a key into a public half you can share and a private half you keep. RSA is still the most common choice for interoperability, while ECDSA offers equivalent security with much smaller keys.',
      'Keys are generated by the browser Web Crypto API and exist only in this page until you export them. Copy the PEM blocks into your application or test fixtures, and remember that anyone holding the private key can decrypt anything encrypted to the public key.',
    ],
  },
  {
    slug: 'password-generator',
    reviewed: '2026-11-23',
    name: 'Password Generator',
    description: 'Generate strong random passwords with an entropy score and strength rating.',
    category: 'cryptography',
    icon: 'dice',
    keywords: ['password generator', 'strong password', 'random password', 'entropy', 'passphrase'],
    features: [
      'Lengths from 8 to 128 characters',
      'Uppercase, lowercase, digits and symbols',
      'Optional exclusion of ambiguous characters',
      'Live entropy estimate and strength rating',
    ],
    about: [
      'A good password is long and unpredictable. This generator uses crypto.getRandomValues, the browser cryptographically secure random number generator, so every character is drawn from a uniform distribution rather than Math.random.',
      'The entropy estimate assumes the password was generated randomly. A 20-character password using the full character set carries over 120 bits of entropy, which is far beyond what offline cracking can reach with current hardware.',
    ],
  },
  {
    slug: 'checksum-generator',
    reviewed: '2026-11-24',
    name: 'Checksum Generator',
    description: 'Compute CRC-32, CRC-16 and Adler-32 checksums to verify data integrity.',
    category: 'cryptography',
    icon: 'calculator',
    keywords: ['crc32', 'crc16', 'adler32', 'checksum', 'integrity', 'zip'],
    features: [
      'CRC-32, CRC-16/CCITT-FALSE and Adler-32',
      'Text or file input',
      'Decimal and hexadecimal output',
      'Matches the checksums used by ZIP and PNG formats',
    ],
    about: [
      'Checksums detect accidental corruption, not deliberate tampering. CRC-32 is the classic choice for file archives and network frames, CRC-16 appears in many serial protocols, and Adler-32 is used inside zlib streams.',
      'If you need to prove that data was not modified by an attacker, use a cryptographic hash or an HMAC instead. Checksums are fast and excellent at catching bit flips, but they are not designed to resist forgery.',
    ],
  },
  {
    slug: 'key-derivation',
    reviewed: '2026-11-25',
    name: 'Key Derivation Workbench',
    description: 'Derive keys from a passphrase with PBKDF2 or HKDF and inspect the raw output.',
    category: 'cryptography',
    icon: 'layers',
    keywords: ['pbkdf2', 'hkdf', 'kdf', 'derive key', 'salt', 'iterations'],
    features: [
      'PBKDF2 with SHA-1, SHA-256 and SHA-512',
      'HKDF extract-and-expand mode',
      'Configurable salt, iterations and output length',
      'Hex and Base64 output',
    ],
    about: [
      'Key derivation functions turn a weak, human-memorable secret into a strong cryptographic key. PBKDF2 deliberately slows each guess with many iterations, while HKDF expands existing high-entropy key material into several independent keys.',
      'Use a unique random salt per password and store it alongside the derived value. Iteration counts above 200,000 are a reasonable baseline for PBKDF2-SHA256 in 2026; raise them as hardware gets faster.',
    ],
  },

  // Encoding & Data
  {
    slug: 'base64',
    reviewed: '2026-12-25',
    name: 'Base64 Encoder & Decoder',
    description: 'Encode and decode Base64 and Base64URL with full Unicode support.',
    category: 'encoding',
    icon: 'code',
    keywords: ['base64', 'base64url', 'encode', 'decode', 'data uri'],
    features: [
      'Standard Base64 and URL-safe Base64URL',
      'Correct UTF-8 handling for emoji and accents',
      'Instant conversion as you type',
      'Handles data URI payloads and line breaks',
    ],
    about: [
      'Base64 represents binary data using 64 printable ASCII characters so it can travel through text-only channels such as JSON, email headers and data URIs. It increases size by roughly 33 percent but never changes the underlying bytes.',
      'This tool encodes and decodes UTF-8 text correctly, so accented characters and emoji survive the round trip. Switch to Base64URL when the output needs to appear in a URL or filename, where + and / are problematic.',
    ],
  },
  {
    slug: 'url-encoder',
    reviewed: '2026-11-27',
    name: 'URL Encoder & Decoder',
    description: 'Percent-encode and decode URLs, query strings and path segments.',
    category: 'encoding',
    icon: 'link',
    keywords: ['url encode', 'percent encoding', 'query string', 'decode url', 'encodeuricomponent'],
    features: [
      'Component mode and full-URL mode',
      'Plus-to-space handling for form data',
      'Decodes malformed input safely',
      'Works with Unicode and reserved characters',
    ],
    about: [
      'URLs may only contain a limited set of characters, so everything else is percent-encoded as UTF-8 bytes. Component mode encodes reserved characters such as & and = so a value can be embedded safely in a query string; full-URL mode preserves the structure of a complete URL.',
      'Use component mode for individual parameter values. Use full-URL mode when you have an entire address and only want to escape spaces and non-ASCII characters without destroying the query separators.',
    ],
  },
  {
    slug: 'json-formatter',
    reviewed: '2026-11-28',
    name: 'JSON Formatter & Validator',
    description: 'Format, minify and validate JSON with precise error locations.',
    category: 'encoding',
    icon: 'braces',
    keywords: ['json formatter', 'json validator', 'pretty print', 'minify json', 'json lint'],
    features: [
      'Pretty-print with two, four or tab indentation',
      'Minify to the smallest valid JSON',
      'Optional recursive key sorting',
      'Error messages with line and column numbers',
    ],
    about: [
      'JSON is unforgiving: one trailing comma or mismatched brace invalidates the whole document. The validator parses your input with the native JSON parser and translates failures into a line and column so you can jump straight to the problem.',
      'Formatting normalises indentation without changing meaning, which makes diffs readable. Minifying strips insignificant whitespace for payloads you plan to send over the network.',
    ],
  },
  {
    slug: 'jwt-decoder',
    reviewed: '2026-12-25',
    name: 'JWT Decoder',
    description: 'Decode JWT headers and payloads and inspect claims, expiry and algorithm.',
    category: 'encoding',
    icon: 'file',
    keywords: ['jwt', 'json web token', 'decode jwt', 'claims', 'expiry', 'bearer token'],
    features: [
      'Decodes header, payload and signature segments',
      'Human-readable issued-at and expiry times',
      'Flags expired tokens and insecure algorithms',
      'Never transmits the token anywhere',
    ],
    about: [
      'A JSON Web Token is three Base64URL segments separated by dots: a header describing the algorithm, a payload of claims and a signature. Decoding is not verification, so this tool shows you what a token claims without vouching for who issued it.',
      'Tokens often contain personal data and are effectively bearer credentials. Because decoding happens locally, you can inspect a production token without pasting it into a third-party service.',
    ],
  },

  // Networking & Identifiers
  {
    slug: 'ip-calculator',
    reviewed: '2026-11-30',
    name: 'IP Subnet Calculator',
    description: 'Calculate IPv4 network, broadcast, mask and usable host range from CIDR.',
    category: 'networking',
    icon: 'globe',
    keywords: ['subnet calculator', 'cidr', 'ipv4', 'netmask', 'broadcast', 'usable hosts'],
    features: [
      'Network and broadcast address calculation',
      'Dotted mask, wildcard mask and prefix length',
      'First and last usable host detection',
      'Binary view of the address and mask',
    ],
    about: [
      'CIDR notation such as 192.168.10.0/24 describes a network by its base address and the number of leading bits that identify the network. The remaining bits address individual hosts, minus the network and broadcast addresses that cannot be assigned.',
      'Use the host range and usable count to plan address allocations or diagnose a routing problem. /31 and /32 prefixes are handled specially because point-to-point links and single hosts do not reserve the usual two addresses.',
    ],
  },
  {
    slug: 'uuid-generator',
    reviewed: '2026-12-01',
    name: 'UUID Generator',
    description: 'Generate cryptographically random UUID v4 identifiers in bulk and validate them.',
    category: 'networking',
    icon: 'fingerprint',
    keywords: ['uuid', 'guid', 'uuid v4', 'generate uuid', 'unique id'],
    features: [
      'Bulk generation of up to 100 UUIDs',
      'Uppercase and hyphen-free options',
      'Braced and quoted output formats',
      'Validator for existing UUID values',
    ],
    about: [
      'A UUID version 4 is a 128-bit identifier built from random bytes. Collisions are statistically impossible at any realistic scale, which makes v4 identifiers safe to generate independently on different machines without coordination.',
      'The generator uses crypto.randomUUID or crypto.getRandomValues and sets the version and variant bits correctly. Keep the hyphens unless a system explicitly requires them, since most databases and APIs expect the canonical format.',
    ],
  },
  {
    slug: 'timestamp-converter',
    reviewed: '2026-12-02',
    name: 'Timestamp Converter',
    description: 'Convert Unix timestamps to ISO, UTC and local dates, and back again.',
    category: 'networking',
    icon: 'clock',
    keywords: ['unix timestamp', 'epoch', 'date converter', 'iso 8601', 'utc'],
    features: [
      'Seconds, milliseconds and microseconds input',
      'Live current timestamp with one-click copy',
      'ISO 8601, UTC and local time output',
      'Relative time such as "3 hours ago"',
    ],
    about: [
      'Unix time counts seconds since 1 January 1970 UTC, which makes it unambiguous across time zones. Databases and APIs usually store seconds, while JavaScript uses milliseconds, so a factor-of-1000 mistake is the most common timestamp bug.',
      'This converter guesses the unit from the magnitude, but you can pin it explicitly. The local output uses your browser time zone so you can compare a server timestamp with the clock on your own machine.',
    ],
  },

  // Generators & Productivity
  {
    slug: 'qr-code-generator',
    reviewed: '2026-11-16',
    name: 'QR Code Generator',
    description: 'Create downloadable, high-resolution QR codes for links or plain text.',
    category: 'generators',
    icon: 'qr',
    keywords: ['qr code', 'qr generator', 'download qr', 'url qr code'],
    features: [
      'Adjustable size and quiet-zone margin',
      'Error correction levels L, M, Q and H',
      'PNG and SVG download',
      'Sensible presets for URLs and short text',
    ],
    about: [
      'QR codes store text or a URL in a two-dimensional pattern that phones can scan from a camera. Higher error correction levels survive damage and poor lighting but make the pattern denser.',
      'The image is generated locally in an offscreen canvas, so the content you encode is never sent to a server. Download a PNG for print or an SVG when you need crisp scaling at any size.',
    ],
  },
  {
    slug: 'username-generator',
    reviewed: '2026-11-17',
    name: 'Username Generator',
    description: 'Generate readable usernames with configurable styles, separators and length.',
    category: 'generators',
    icon: 'user',
    keywords: ['username generator', 'handle generator', 'nickname', 'gamer tag'],
    features: [
      'Camel, snake, kebab and dot styles',
      'Optional digits or leetspeak suffix',
      'Adjustable length limits',
      'Bulk generation with copy-all',
    ],
    about: [
      'A good username is memorable, easy to type and unlikely to be taken. This generator combines an adjective with a noun and optionally a number, producing options that stay readable instead of turning into random characters.',
      'Check the availability of any handle on the platform you plan to use. Generated names are not reserved, and many short combinations are already registered.',
    ],
  },
]

export const totalTools = tools.length

export function getToolsByCategory(category: string | undefined): Tool[] {
  return tools.filter((tool) => tool.category === category)
}

export function getTool(category: string | undefined, slug: string | undefined): Tool | undefined {
  return tools.find((tool) => tool.category === category && tool.slug === slug)
}

export function toolPath(tool: Tool): string {
  return `/tools/${tool.category}/${tool.slug}`
}
