import type { ContentSection, FaqItem } from './content-types'
import type { Snippet } from './snippets'

export type LandingPage = {
  /** URL segment at the site root, e.g. "md5-hash-generator". */
  slug: string
  /** Tool embedded at the top of the page. */
  toolSlug: string
  toolName: string
  /** Tool options used on this page. */
  preset?: { algorithm?: string; source?: 'text' | 'file' }
  eyebrow: string
  h1: string
  seoTitle: string
  description: string
  keywords: string[]
  lede: string
  sections: ContentSection[]
  faq: FaqItem[]
  snippets: Snippet
}

export const landingPages: LandingPage[] = [
  {
    slug: 'md5-hash-generator',
    toolSlug: 'hash-generator',
    toolName: 'MD5 Hash Generator',
    preset: { algorithm: 'MD5', source: 'text' },
    eyebrow: 'MD5 tool',
    h1: 'MD5 hash generator',
    seoTitle: 'MD5 Hash Generator: Free Online MD5 Calculator',
    description:
      'Generate an MD5 hash from any text in your browser, compare it with an expected digest and copy the 32-character result. Nothing is uploaded.',
    keywords: [
      'md5 hash generator',
      'md5 generator online',
      'md5 hash calculator',
      'generate md5',
      'md5 checksum',
      'md5 of a string',
      'free md5 tool',
    ],
    lede:
      'Turn any text into its 32-character MD5 digest. The MD5 hash generator runs entirely in your browser, starts on MD5 for you, and lets you check the result against a published value.',
    sections: [
      {
        heading: 'What an MD5 hash is',
        paragraphs: [
          'MD5 (Message-Digest Algorithm 5) reads a message of any length and returns a fixed 128-bit fingerprint, usually written as 32 hexadecimal characters. The same input always produces the same digest, and changing one character changes almost every digit of the output. That makes MD5 convenient for cache keys, file naming, deduplication and quick sanity checks where a short identifier is useful and nobody is trying to forge it.',
          'The algorithm was published in 1992 and has been broken for collision resistance since 2004. Two different inputs can be crafted to produce the same MD5 digest, so a matching hash does not prove that a file came from a trusted source. Use MD5 to compare your own data or to interoperate with an older system; use SHA-256, SHA-3 or bcrypt when security depends on the result.',
        ],
      },
      {
        heading: 'How to generate and check an MD5 hash',
        paragraphs: [
          'Type or paste your text into the tool above. The digest updates as you type and is shown in lowercase hex, with a Base64 view one click away. To verify a value you received from a colleague, a download page or a legacy API, paste it into the expected digest field: the tool strips spaces, ignores letter case and tells you whether the two values match.',
          'MD5 hashes of the same text differ if the bytes differ. On Windows, a newline is two characters (CRLF) where Linux and macOS use one (LF), and a trailing space counts. If two MD5 values disagree, compare the exact byte sequence before you assume the file was altered. Common test vector: the MD5 of the empty string is d41d8cd98f00b204e9800998ecf8427e, and the MD5 of "hello" is 5d41402abc4b2a76b9719d911017c592.',
        ],
      },
      {
        heading: 'When to choose MD5 and when to skip it',
        paragraphs: [
          'Pick MD5 when an upstream system demands a 32-character MD5 field, when you need a compact cache key derived from a URL, or when you are checking whether two of your own files are identical without storing either of them. Skip MD5 for digital signatures, certificates, password storage and integrity checks against an attacker. For those jobs, the same tool offers SHA-256, SHA-384, SHA-512, SHA3-256, SHA3-512 and bcrypt.',
          'Every calculation uses an audited JavaScript implementation running in this tab. The text you paste never reaches a server, so you can hash internal identifiers or legacy configuration safely.',
        ],
      },
    ],
    faq: [
      {
        q: 'How long is an MD5 hash?',
        a: 'An MD5 digest is always 128 bits, shown as 32 hexadecimal characters or 24 Base64 characters. The output length never changes, whatever the size of the input.',
      },
      {
        q: 'Is MD5 still safe to use?',
        a: 'Not for security. MD5 is vulnerable to practical collision attacks, so it must not be used for signatures, certificates or password storage. It is still fine as a checksum, cache key or compatibility value when no attacker is involved.',
      },
      {
        q: 'Why does my MD5 hash not match another tool?',
        a: 'Check for a trailing newline, a trailing space or different line endings, then confirm that both sides hash the same encoding (UTF-8 is standard). One changed byte changes the whole digest.',
      },
      {
        q: 'Can I hash a file with MD5 here?',
        a: 'Yes. Switch the source to File in the hash tool and select the file. It is read locally with the browser File API and never uploaded.',
      },
    ],
    snippets: {
      js: `import { md5 } from '@noble/hashes/legacy.js'   // npm i @noble/hashes
import { bytesToHex } from '@noble/hashes/utils.js'

const digest = bytesToHex(md5(new TextEncoder().encode('hello')))
console.log(digest)   // 5d41402abc4b2a76b9719d911017c592`,
      python: `import hashlib
print(hashlib.md5(b'hello').hexdigest())    # 5d41402abc4b2a76b9719d911017c592
print(hashlib.md5(open('file.bin', 'rb').read()).hexdigest())`,
      cli: `printf 'hello' | md5sum
md5sum file.bin
openssl dgst -md5 file.bin`,
    },
  },
  {
    slug: 'sha-256-file-checksum-verifier',
    toolSlug: 'hash-generator',
    toolName: 'SHA-256 File Checksum Verifier',
    preset: { algorithm: 'SHA-256', source: 'file' },
    eyebrow: 'Checksum verifier',
    h1: 'SHA-256 file checksum verifier',
    seoTitle: 'SHA-256 File Checksum Verifier: Verify Downloads Free',
    description:
      'Verify a SHA-256 checksum of a downloaded file in your browser. Compare the computed digest with a published checksum without uploading the file.',
    keywords: [
      'sha-256 file checksum verifier',
      'sha256 checksum verifier',
      'verify sha256 checksum online',
      'file checksum checker',
      'sha256 file hash',
      'verify download checksum',
      'compare sha256 hash',
    ],
    lede:
      'Check that a download arrived intact. Pick a file, read its SHA-256 digest locally, then paste the checksum the publisher listed. The file never leaves your device.',
    sections: [
      {
        heading: 'Why verify a file checksum',
        paragraphs: [
          'A SHA-256 checksum is a fingerprint of a file. Publishers list one next to installers, ISO images, firmware and release archives so you can confirm that what you downloaded is byte-for-byte what they built. Corruption during transfer is rare but real, and a tampered mirror or a hijacked download link is rarer still; a five-second checksum check catches both before you run anything.',
          'Verification is especially useful for files you would not want to upload to a random website: signed binaries, backup archives, private key bundles and customer exports. This verifier reads the selected file with the browser File API and hashes it in the page, so the bytes stay on your computer.',
        ],
      },
      {
        heading: 'How to verify a SHA-256 checksum',
        paragraphs: [
          'Find the checksum on the page where you downloaded the file. It is a 64-character hexadecimal string, sometimes next to the label SHA-256 or SHA256SUMS. Choose the downloaded file in the tool above and wait for the digest to appear, then paste the published checksum into the expected digest field. Spaces and upper or lower case are ignored, so you can paste the value exactly as it was published.',
          'The tool reports whether the computed digest matches the expected one. If it does, the file is intact. If it does not, download the file again from the original source before you open it, and check that the publisher did not publish a new checksum for an updated build. For files larger than a gigabyte, the browser reads the whole file into memory, so allow the tab a moment to finish.',
        ],
      },
      {
        heading: 'Beyond a simple match',
        paragraphs: [
          'The same page can also produce MD5, SHA-1, SHA-384, SHA-512, SHA3-256 and SHA3-512 digests, and a Base64 view of any of them. Linux and macOS users who prefer a terminal can compare against the output of sha256sum, while Windows users can use Get-FileHash. If you need to sign a checksum list rather than compare one value, the HMAC Generator and the webhook signature verifier cover that next step.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is my file uploaded when I verify its checksum?',
        a: 'No. The browser reads the file locally and computes the SHA-256 digest with the Web Crypto API. No part of the file is sent to a server.',
      },
      {
        q: 'Where do I find the SHA-256 checksum to compare against?',
        a: 'Look on the official download page, in a file named SHA256SUMS or checksums.txt next to the release, or in the release notes. Only trust checksums published by the software author over HTTPS.',
      },
      {
        q: 'Does a matching SHA-256 checksum prove the file is safe?',
        a: 'It proves the file matches the checksum you compared it with. If the publisher is genuine and their site is not compromised, that means the download is intact and untampered.',
      },
      {
        q: 'Why are spaces or upper case in my checksum accepted?',
        a: 'Hex encodings differ in case and grouping, but they represent the same bytes. The verifier removes spaces and compares case-insensitively so formatting never causes a false mismatch.',
      },
    ],
    snippets: {
      js: `import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

const actual = createHash('sha256').update(readFileSync('download.bin')).digest('hex')
const expected = process.argv[2]?.trim().toLowerCase().replace(/\\s+/g, '')
console.log(actual, actual === expected ? 'MATCH' : 'MISMATCH')`,
      python: `import hashlib, sys
actual = hashlib.sha256(open(sys.argv[1], 'rb').read()).hexdigest()
expected = ' '.join(sys.argv[2:]).lower().replace(' ', '')
print(actual, 'MATCH' if actual == expected else 'MISMATCH')`,
      cli: `sha256sum download.bin

# Compare with a published checksum file (sha256sum format: hash  filename)
sha256sum -c download.bin.sha256

# Windows PowerShell
Get-FileHash .\\download.bin -Algorithm SHA256`,
    },
  },
  {
    slug: 'verify-webhook-hmac-signature',
    toolSlug: 'hmac-generator',
    toolName: 'Webhook HMAC Signature Verifier',
    eyebrow: 'Webhook debugging',
    h1: 'Verify a webhook HMAC signature',
    seoTitle: 'Verify Webhook HMAC Signature Online: SHA-256 Checker',
    description:
      'Debug a failing webhook signature: paste the raw request body and shared secret, compute the HMAC-SHA256 signature and compare it with the header the sender sent.',
    keywords: [
      'verify webhook hmac signature',
      'webhook signature verifier',
      'hmac signature checker',
      'stripe webhook signature',
      'github webhook signature',
      'sha256 hmac online',
      'webhook signing secret test',
    ],
    lede:
      'Paste the exact request body, the shared signing secret and the signature from the request header. This page computes HMAC-SHA256 and tells you whether the sender and your endpoint agree.',
    sections: [
      {
        heading: 'What a webhook signature does',
        paragraphs: [
          'Payment providers, code hosts and messaging platforms sign every webhook they send. The sender combines the raw request body with a shared secret using HMAC and puts the result in a header such as Stripe-Signature, X-Hub-Signature-256 or X-Slack-Signature. Your endpoint repeats the calculation and rejects the request if the values differ. That stops anyone who knows your URL from posting fake events, and it proves the body arrived unchanged.',
          'Most signature failures come from one of four causes: the wrong secret, a body that was parsed and re-serialised before hashing, a different timestamp or prefix in the signed string, or a signature encoded in Base64 when you expected hex. The verifier lets you test both encodings and change one input at a time until the values match.',
        ],
      },
      {
        heading: 'How to verify a webhook signature step by step',
        paragraphs: [
          'Copy the raw request body from your endpoint logs. It must be the exact bytes the sender transmitted, including spaces, key order and trailing newlines; a JSON parser that reorders keys changes the signature. Paste it into the message field, enter the signing secret from your provider dashboard, and choose the hash function the provider documents. HMAC-SHA256 is the most common; some older services still use SHA-1.',
          'Paste the signature from the header into the expected signature field. If the header carries a prefix such as sha256= or t=1700000000,v1=, paste only the signature value itself. The tool ignores spaces and letter case and reports a match or mismatch immediately. If the signature is Base64, switch the output encoding and compare the matching form.',
        ],
      },
      {
        heading: 'Common pitfalls with signed webhooks',
        paragraphs: [
          'Stripe signs the string timestamp + "." + payload rather than the payload alone, and the timestamp is part of the header, so an exact reproduction needs the same combination. GitHub sends X-Hub-Signature-256 as sha256=<hex>. Slack includes the version and timestamp in a base string. When a provider uses a timestamp window, an old captured request will keep matching the HMAC forever, so your server should still reject events outside the allowed window.',
          'The secret and the payload stay in your browser while you debug. Never paste a production signing secret into a shared or public machine, and rotate the secret in your provider dashboard if you suspect it leaked.',
        ],
      },
    ],
    faq: [
      {
        q: 'Which hash function do webhooks usually use?',
        a: 'Almost all modern providers use HMAC-SHA256. Stripe, GitHub, Shopify and Slack all sign with SHA-256, while a few legacy integrations still use SHA-1 or SHA-512. Check the provider documentation and pick the same function here.',
      },
      {
        q: 'Why does my HMAC not match even with the right secret?',
        a: 'The signed message is usually not just the JSON body: prefix bytes such as a timestamp or version, re-encoded JSON, or a trailing newline all change the result. Sign the exact raw bytes the sender hashed.',
      },
      {
        q: 'Is my signing secret sent to a server?',
        a: 'No. HMAC is computed inside this page with the Web Crypto API. You can disconnect from the network after the page loads and the verifier keeps working.',
      },
      {
        q: 'Can I verify a Stripe-Signature header directly?',
        a: 'Stripe signs the timestamp, a dot and the payload, not the payload alone. Take the timestamp from the header, build the string timestamp + "." + body, sign that with the webhook secret, and compare with the v1 value.',
      },
    ],
    snippets: {
      js: `import { createHmac, timingSafeEqual } from 'node:crypto'

const rawBody = req.rawBody                 // keep the exact bytes before JSON.parse
const signature = createHmac('sha256', process.env.WEBHOOK_SECRET).update(rawBody).digest('hex')
const expected = Buffer.from(signature, 'hex')
const received = Buffer.from(String(req.headers['x-signature'] ?? '').replace(/^sha256=/, ''), 'hex')
const valid = expected.length === received.length && timingSafeEqual(expected, received)
if (!valid) return res.status(401).end('invalid signature')`,
      python: `# Flask example: verify before parsing JSON
import hmac, hashlib
def verify(raw_body: bytes, header: str, secret: bytes) -> bool:
    expected = hmac.new(secret, raw_body, hashlib.sha256).hexdigest()
    received = header.removeprefix('sha256=')
    return hmac.compare_digest(expected, received)`,
      cli: `# Compute the expected signature for a captured raw body
printf '%s' "$(cat payload.json)" | openssl dgst -sha256 -hmac "$WEBHOOK_SECRET"

# Base64 signature
printf '%s' "$(cat payload.json)" | openssl dgst -sha256 -hmac "$WEBHOOK_SECRET" -binary | base64`,
    },
  },
]

export function getLandingPage(slug: string | undefined): LandingPage | undefined {
  return slug ? landingPages.find((page) => page.slug === slug) : undefined
}

export function landingPagesForTool(toolSlug: string): LandingPage[] {
  return landingPages.filter((page) => page.toolSlug === toolSlug)
}
