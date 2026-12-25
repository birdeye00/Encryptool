import type { IconName } from '../components/Icon'
import type { ContentSection, FaqItem } from './content-types'

export type CategoryId = 'cryptography' | 'encoding' | 'networking' | 'generators'

export type Category = {
  id: CategoryId
  name: string
  shortName: string
  icon: IconName
  description: string
  metaDescription: string
  intro: string
  /** Long-form copy shown below the tool grid (300 to 600 words with the FAQ). */
  sections: ContentSection[]
  faq: FaqItem[]
}

export const categories: Category[] = [
  {
    id: 'cryptography',
    name: 'Cryptography & Security',
    shortName: 'Cryptography',
    icon: 'shield-check',
    description: 'Hashing, encryption, key derivation and password security.',
    metaDescription:
      'Free client-side cryptography tools: hash generators, AES encryption, HMAC signing, RSA and ECDSA keys, cryptographic password generation and key derivation.',
    intro:
      'Cryptography is the core of Encryptool. These eight tools cover the everyday security work developers actually do: producing message digests, signing and verifying data with HMAC, encrypting text with AES-256-GCM, generating real RSA and ECDSA key pairs, deriving keys from passphrases and creating high-entropy passwords. Every operation uses the browser Web Crypto API, so keys and plaintext never touch a server.',
    sections: [
      {
        heading: 'Free cryptography tools that never send your data',
        paragraphs: [
          'The cryptography category collects the operations developers and sysadmins reach for most often: producing digests, signing messages, encrypting text, generating key pairs, deriving keys from passphrases and creating random passwords. Each one runs in the browser tab through the Web Crypto API or an audited JavaScript implementation, so a private key, a production secret or a customer record never travels over the network.',
          'That matters because the usual alternative is pasting sensitive input into a website you do not control. With Encryptool the page can be loaded once, used offline and inspected in the browser developer tools. There is no account, no upload endpoint and no server-side log of what you typed.',
        ],
      },
      {
        heading: 'Which cryptography tool to use for which job',
        paragraphs: [
          'Hashing is one-way and is the right choice for integrity checks: SHA-256 or SHA-3 for files and API payloads, MD5 or SHA-1 only where a legacy system demands them, and bcrypt when you need to store a password. HMAC adds a shared secret to a hash, which is how webhooks and signed API requests prove that both the sender and the message are genuine. If you need readable text back, use AES encryption instead; AES-256-GCM detects tampering, while the OpenSSL-compatible mode decrypts files produced by the openssl command line.',
          'For key material, RSA and ECDSA key pairs can be generated and exported as PEM in SPKI or PKCS#8 form. PBKDF2 and HKDF turn a passphrase or existing key material into a fixed-length key, and the password generator measures entropy so you can see how strong the result really is.',
        ],
      },
      {
        heading: 'Working safely with keys and passphrases',
        paragraphs: [
          'Copy keys straight into your own secret store, avoid pasting production secrets into shared screens, and treat any passphrase typed into a browser as something that has been on that machine. Because Encryptool keeps no state, closing the tab clears the inputs; nothing survives a reload unless you saved it yourself.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is it safe to enter real secrets into these cryptography tools?',
        a: 'For ordinary work, yes: everything runs locally and no input is sent to a server. On a shared or managed computer, still clear the page after use, and follow your organisation rules for private keys and production secrets.',
      },
      {
        q: 'Do these cryptography tools work offline?',
        a: 'Once the page has loaded, every tool runs without a network connection because all processing happens in your browser. Leave the tab open on an isolated machine and it keeps working.',
      },
      {
        q: 'Which hash or cipher should I choose in 2026?',
        a: 'Use SHA-256, SHA-384, SHA-512 or SHA-3 for integrity, bcrypt or Argon2 for passwords, and AES-256-GCM for encryption. MD5 and SHA-1 remain available for compatibility checks only, because they are not collision resistant.',
      },
      {
        q: 'Can I decrypt a file produced by OpenSSL in the AES tool?',
        a: 'Yes. Choose the OpenSSL-compatible format, enter the same passphrase, and drop in the file produced by openssl enc -aes-256-cbc -md sha256 -salt. The output is the original file bytes.',
      },
    ],
  },
  {
    id: 'encoding',
    name: 'Encoding & Data',
    shortName: 'Encoding',
    icon: 'braces',
    description: 'Base64, URL encoding, JSON formatting and JWT inspection.',
    metaDescription:
      'Encode and decode Base64 and Base64URL, percent-encode URLs, format and validate JSON, and inspect JWT headers and claims with free browser-based tools.',
    intro:
      'Encoding is not encryption, but it is where most debugging sessions begin. These four tools convert data between the formats you meet every day: Base64 and Base64URL strings, percent-encoded URLs, formatted or minified JSON and decoded JWT payloads. Everything runs locally, which matters when the payload contains a token or a customer record.',
    sections: [
      {
        heading: 'Encoding tools for the formats you debug every day',
        paragraphs: [
          'Encoding changes how data is written so it can travel through systems that only accept certain characters. It is not encryption: anyone can reverse Base64, percent-encoding or a JWT payload. This category collects the four conversions developers meet most often, and each runs locally in the browser so tokens, payloads and customer records stay on your machine.',
          'The tools sit side by side for a reason. A failing API call often needs several at once: decode a JWT to read its claims, Base64-decode a value inside it, percent-decode a callback URL, then pretty-print the JSON body that came back. Switching tools here is faster than remembering flags for four different command-line utilities, and the page keeps working offline once loaded.',
        ],
      },
      {
        heading: 'Base64 and Base64URL',
        paragraphs: [
          'Base64 represents raw bytes with 64 printable characters, adding about 33 percent overhead. Standard Base64 uses plus and slash, which are awkward inside URLs, so Base64URL swaps them for hyphen and underscore and usually drops padding. The Base64 tool handles both, keeps UTF-8 text such as emoji and accents intact, and accepts line breaks in pasted input. Use it for data URIs, email attachments, HTTP Basic credentials and opaque tokens, never for hiding data.',
        ],
      },
      {
        heading: 'URLs, JSON and JWTs',
        paragraphs: [
          'URL encoding turns reserved characters into percent-escaped UTF-8 bytes. Use component mode for a single query value and full-URL mode when you want to keep separators intact. The JSON formatter validates with the native parser and reports the exact line and column of a syntax error, then pretty-prints, minifies or sorts keys. The JWT decoder splits a token into header, payload and signature, shows readable issued-at and expiry times and flags expired tokens. Remember that decoding is not verification: only the issuer key can prove who signed a token.',
          'Because every conversion happens in memory, you can inspect a production token or a customer payload without pasting it into a third-party service. Results disappear as soon as you close the tab.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is Base64 the same as encryption?',
        a: 'No. Base64 is reversible by anyone in one step and provides no secrecy. Use AES encryption or TLS when data must stay confidential; use Base64 only to move bytes safely through text channels.',
      },
      {
        q: 'Why does Base64URL drop the equals signs?',
        a: 'The equals signs only pad the output to a multiple of four characters. In URLs and filenames that padding is often unwanted or escaped, so Base64URL omits it and the decoder restores it when needed.',
      },
      {
        q: 'Does decoding a JWT verify it?',
        a: 'No. Decoding only reads the header and claims, which anyone can do. Verify the signature with the issuer secret or public key before you trust the token contents.',
      },
      {
        q: 'Is my token or JSON sent to a server?',
        a: 'No. Every encoding and decoding step runs in your browser, so tokens, payloads and personal data never leave your device.',
      },
    ],
  },
  {
    id: 'networking',
    name: 'Networking & Identifiers',
    shortName: 'Networking',
    icon: 'globe',
    description: 'Subnet math, UUID generation and Unix timestamp conversion.',
    metaDescription:
      'Calculate IPv4 subnets and usable host ranges from CIDR notation, generate UUID v4 identifiers in bulk and convert Unix timestamps to ISO, UTC and local time.',
    intro:
      'Infrastructure work is full of small conversions that are easy to get wrong. These three tools calculate IPv4 network boundaries and host ranges from CIDR blocks, generate cryptographically random UUID v4 identifiers, and translate Unix timestamps in seconds, milliseconds or microseconds into readable dates.',
    sections: [
      {
        heading: 'Networking tools for addresses, identifiers and time',
        paragraphs: [
          'Three conversions cause a surprising number of incidents: a mis-sized subnet, a duplicated identifier and a timestamp read in the wrong unit. These tools handle each one in the browser, with no upload and no account, so you can check an allocation or a log line from any machine.',
          'The IP Subnet Calculator turns CIDR notation such as 192.168.10.0/24 into a network address, broadcast address, dotted mask, wildcard mask and usable host range, and shows the address and mask in binary so prefix boundaries are easy to check. The /31 and /32 prefixes are handled correctly for point-to-point links and single hosts.',
        ],
      },
      {
        heading: 'UUID v4 identifiers',
        paragraphs: [
          'UUID version 4 is a 128-bit random identifier. The UUID Generator produces up to 100 at once from crypto.randomUUID or crypto.getRandomValues, with optional upper case, braced output and removal of hyphens, plus a validator for existing values. Random identifiers need no coordination between machines, which is why v4 is the default choice for primary keys, idempotency keys and correlation IDs.',
        ],
      },
      {
        heading: 'Unix timestamps in the right unit',
        paragraphs: [
          'Unix time counts seconds since 1 January 1970 UTC. APIs and databases usually store seconds, while JavaScript uses milliseconds and some logging systems use microseconds, so a factor-of-1000 mistake is the classic bug. The Timestamp Converter accepts all three units, guesses the unit from the magnitude while letting you pin it, and shows ISO 8601, UTC, local time and relative time such as three hours ago.',
          'Because local output uses your browser time zone, you can compare a server timestamp directly with the clock on your own machine. The live current timestamp gives you a value to copy into a query or log line without opening a console.',
        ],
      },
    ],
    faq: [
      {
        q: 'What does the /24 in 192.168.10.0/24 mean?',
        a: 'The number after the slash is the number of leading bits that identify the network. A /24 fixes the first three octets, leaving 256 addresses: one network address, one broadcast address and 254 usable hosts.',
      },
      {
        q: 'Are UUID v4 values safe to generate without a central server?',
        a: 'Yes. Version 4 UUIDs contain 122 random bits, so the chance of a collision at realistic scale is negligible. Independent machines can generate them without coordination.',
      },
      {
        q: 'How do I convert Unix seconds to milliseconds?',
        a: 'Multiply seconds by 1000, or divide milliseconds by 1000 for seconds. Divide microseconds by 1,000,000. The converter does this for you and shows the exact date so you can confirm the unit.',
      },
      {
        q: 'Do these networking tools work offline?',
        a: 'Yes. Subnet maths, UUID generation and timestamp conversion all run as JavaScript in the page once it has loaded.',
      },
    ],
  },
  {
    id: 'generators',
    name: 'Generators & Productivity',
    shortName: 'Generators',
    icon: 'sparkles',
    description: 'QR codes and readable usernames, generated on demand.',
    metaDescription:
      'Generate downloadable QR codes for links and text, and create readable usernames with configurable styles, separators and length limits.',
    intro:
      'Two small utilities that save a lot of time. The QR code generator produces crisp, downloadable images for URLs or plain text, while the username generator builds readable handles in several styles and lengths. Both are generated on your device and are free to use without an account.',
    sections: [
      {
        heading: 'Small generators that save time',
        paragraphs: [
          'Two utilities that come up when you need a link or an account name in a hurry. Both run entirely on your device, give you output you can copy or download immediately, and need no sign-up.',
          'The QR Code Generator turns a URL, a short message or a Wi-Fi string into a scannable image with adjustable size, quiet-zone margin and error correction levels L, M, Q and H. Higher error correction survives damage and poor lighting but makes the pattern denser. Export a PNG for print or an SVG that scales crisply to any size. The image is drawn on an offscreen canvas in your browser, so the text you encode is never sent to a server.',
        ],
      },
      {
        heading: 'Readable usernames',
        paragraphs: [
          'The Username Generator combines an adjective and a noun and adds optional digits or a leetspeak suffix, with camelCase, snake_case, kebab-case and dotted styles, length limits and bulk copy. The goal is a handle that is easy to read aloud and easy to type, not a random string. Generated names are not reserved, so check availability on the platform you plan to use before you commit to one.',
        ],
      },
      {
        heading: 'Choosing error correction for QR codes',
        paragraphs: [
          'Level L recovers about 7 percent of damaged codewords, M about 15 percent, Q about 25 percent and H about 30 percent. Use M for screens and clean print, and Q or H for stickers, labels and anything that may get scratched. Keep the quiet zone at least four modules wide, and test the code with two different phones before you print a large batch.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I use the QR code generator for commercial print?',
        a: 'Yes. Download an SVG for crisp scaling at any size, or a high-resolution PNG for ordinary print. The codes are generated locally and carry no watermark.',
      },
      {
        q: 'What size QR code should I print?',
        a: 'A common rule is one tenth of the expected scan distance: a code scanned from 30 cm should be at least 3 cm wide, including the quiet zone. Test the printed code with several phones.',
      },
      {
        q: 'Are generated usernames guaranteed to be available?',
        a: 'No. The generator only makes suggestions. Check the handle on the platform you plan to use, because short and popular combinations are often already taken.',
      },
      {
        q: 'Is the text I encode into a QR code uploaded?',
        a: 'No. The QR code is drawn in your browser and never leaves your device, so you can encode internal links or private text safely.',
      },
    ],
  },
]

export function getCategory(id: string | undefined): Category | undefined {
  return categories.find((category) => category.id === id)
}

/** Long-form copy for the /tools hub page. */
export const toolsHub: { sections: ContentSection[]; faq: FaqItem[] } = {
  sections: [
    {
      heading: 'Every Encryptool tool in one directory',
      paragraphs: [
        'Encryptool is a free collection of 17 browser-based developer tools across four areas: cryptography and security, encoding and data, networking and identifiers, and generators. This page lists every tool in one place with a short description, a live filter and category buttons. Nothing is hidden behind a sign-up, a paywall or a usage counter.',
      ],
    },
    {
      heading: 'How to choose the right tool',
      paragraphs: [
        'Start from the job you need to do. Need a fingerprint of text or a file? Use the Hash Generator, which covers SHA-2, SHA-3, MD5 and bcrypt. Need to recover the original text? Use AES Encryption or the RSA and ECC Key Workbench. Signing a webhook or API request? HMAC Generator computes and verifies HMAC signatures. Working with text formats? Base64, URL Encoder, JSON Formatter and JWT Decoder cover the usual conversions. Network addresses, unique IDs and timestamps have their own calculators in the networking group, and QR codes and usernames live under generators.',
      ],
    },
    {
      heading: 'Private by design, free to use',
      paragraphs: [
        'Every tool processes its input with JavaScript inside your browser tab. Cryptographic operations use the Web Crypto API or an audited pure-JavaScript library, files are read with the File API, and nothing you type, paste or open is uploaded. There are no accounts and no server-side storage of your input. Results stay in memory only, so closing the tab clears everything.',
        'The directory covers both everyday debugging and occasional security tasks. Each tool page includes a plain explanation, an FAQ, example code for JavaScript, Python and the command line, and links to related guides so you can confirm the expected behaviour before you rely on it.',
      ],
    },
  ],
  faq: [
    {
      q: 'Are all 17 tools free to use?',
      a: 'Yes. Every tool is free, needs no account and has no usage limit. The site is supported by unobtrusive display advertising, and analytics only counts page views, never tool input.',
    },
    {
      q: 'Do the tools work offline?',
      a: 'Once a page has loaded, its tool runs without a network connection because all processing happens in the browser. Leave the tab open on an isolated machine and it keeps working.',
    },
    {
      q: 'Can I use the output commercially?',
      a: 'Yes. Hashes, ciphertext, keys, UUIDs and other output generated here are yours to use in any project. Check the licence of any third-party system whose format you are matching.',
    },
    {
      q: 'Why are MD5 and SHA-1 labelled legacy?',
      a: 'Both are broken for collision resistance: attackers can craft different inputs with the same digest. They stay available for compatibility with old systems, but new work should use SHA-256, SHA-3, bcrypt or AES-256-GCM.',
    },
    {
      q: 'Is my input stored or sent anywhere?',
      a: 'No. Input is processed in memory in your browser and disappears when you close or reload the tab. The only analytics event recorded is a page view, and tool input is never part of it.',
    },
  ],
}
