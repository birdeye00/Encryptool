import type { ToolContent } from '../content-types'

export const cryptographyContent: Record<string, ToolContent> = {
  'hash-generator': {
    seoTitle: 'Hash Generator: SHA-256, SHA-3, MD5 & bcrypt Online',
    metaDescription:
      'Generate SHA-256, SHA-512, SHA-3, MD5, SHA-1 and bcrypt hashes from text or a file in your browser. Compare a digest, then copy hex or Base64 output instantly.',
    keywords: [
      'sha256 generator',
      'hash generator online',
      'sha512 hash generator',
      'sha1 hash',
      'md5 generator',
      'sha3 256 hash',
      'bcrypt hash generator',
      'file hash checker',
      'sha256 online',
      'text hash generator',
      'sha256 checksum',
      'hash two strings',
      'free hash tool',
    ],
    sections: [
      {
        heading: 'What developers use a SHA-256 hash for',
        paragraphs: [
          'A SHA-256 digest is the standard way to prove that some bytes have not changed. Package registries publish hashes for every download, container images are addressed by digest, and CI pipelines compare hashes before deploying to catch files that were edited after a review. Because the output is always 256 bits no matter how large the input is, a hash is also a compact cache key or deduplication identifier for content that would otherwise be expensive to compare byte by byte.',
          'Hash Generator runs the same SHA-2 family your production stack uses, through the browser Web Crypto API, and adds SHA-3, MD5 and bcrypt for compatibility and password work. Paste a string or drop in a file and you get the digest immediately, in lowercase hex or Base64, ready to compare against a published value or paste into a manifest.',
        ],
      },
      {
        heading: 'Hashing a file without uploading it',
        paragraphs: [
          'The file input reads the selected file with the File API and passes its bytes to crypto.subtle.digest locally. Nothing is transferred, which is the point: the files people most often need to verify are exactly the ones they should not hand to an unknown server, such as signed binaries, database dumps, private keys or customer exports.',
          'For very large files the browser still has to read the whole file to produce a single digest, so the tab will use memory proportional to the file size. If a multi-gigabyte archive feels slow, hash it on the command line with sha256sum and use this page to confirm the value or to hash smaller companions such as checksum manifests.',
        ],
      },
      {
        heading: 'MD5, SHA-3 and bcrypt in the same tool',
        paragraphs: [
          'SHA-2 covers most integrity work, but some jobs call for a different algorithm. MD5 produces a 32-character digest that legacy APIs, cache keys and older build systems still expect. SHA3-256 and SHA3-512 use the newer Keccak sponge construction and give a different security margin from SHA-2. bcrypt is built for passwords: it adds a random salt and a configurable cost, so each hash is slow to compute and different even for identical passwords.',
          'MD5 and SHA-1 are labelled legacy because collisions can be crafted for them, so treat their output as a checksum or compatibility value rather than proof of authenticity. A bcrypt hash is not hexadecimal: it starts with $2b$, carries the cost and salt, and changes on every run, so the tool shows it as-is and only compares expected digests for fixed-length hashes. MD5, SHA-3 and bcrypt are computed by audited JavaScript implementations inside the page, still without uploading anything.',
        ],
      },
      {
        heading: 'Reading hex and Base64 digests',
        paragraphs: [
          'Both encodings represent identical bytes. A SHA-256 digest is 32 bytes, which is 64 hexadecimal characters or 44 Base64 characters with one padding character. Tools differ in casing, whitespace grouping and trailing padding, so compare digests case-insensitively and strip spaces before you conclude that two values are different.',
          'A single changed byte produces a completely different digest, which is why hashes detect accidental corruption so reliably. It also means you cannot tell how different two inputs were from their hashes; only equality is meaningful.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is a SHA-256 hash the same as encryption?',
        a: 'No. Hashing is one-way: there is no key and no way to recover the original input from the digest. Encryption is reversible with the right key. Use hashing for integrity and verification, and AES or RSA when you need to get the data back.',
      },
      {
        q: 'Which hash should I choose in 2026?',
        a: 'Use SHA-256, SHA-384, SHA-512 or SHA-3 for integrity checks, and bcrypt for storing passwords. MD5 and SHA-1 are kept for legacy compatibility only and should never be used for new signatures, certificates or password storage.',
      },
      {
        q: 'Can this tool hash an entire file?',
        a: 'Yes. The file is read locally in your browser and hashed with the Web Crypto and JavaScript implementations. It is never uploaded, so private archives and binaries stay on your device.',
      },
      {
        q: 'Does this hash generator support bcrypt?',
        a: 'Yes. Choose bcrypt as the algorithm and pick a cost from 8 to 12 rounds. Each run uses a fresh random salt and produces a $2b$ hash. Because of the salt you verify passwords with bcrypt.compare in your backend, not by comparing two bcrypt strings.',
      },
      {
        q: 'Why does the same text produce a different hash in another tool?',
        a: 'The usual causes are a hidden trailing space or newline, a different text encoding such as UTF-16, or a different algorithm selected. Compare the exact byte sequence and confirm both sides are using SHA-256.',
      },
    ],
    guide: {
      slug: 'sha-256-vs-sha-1',
      title: 'SHA-256 vs SHA-1: which hash should you use?',
      seoTitle: 'SHA-256 vs SHA-1: Which Hash Should You Use?',
      description:
        'A practical comparison of SHA-1 and SHA-256: digest size, collision resistance, where SHA-1 still appears, and how to migrate without breaking stored data.',
      keywords: [
        'sha256 vs sha1',
        'sha1 collision',
        'sha256 security',
        'hash algorithm comparison',
        'migrate from sha1',
      ],
      datePublished: '2026-11-18',
      dateModified: '2026-12-24',
      readMinutes: 8,
      intro:
        'SHA-1 and SHA-256 belong to the same family of hash functions, but they are separated by two decades of cryptanalysis. Choosing between them is not a matter of taste: one is broken for collision resistance, and the other is still a safe general-purpose default in 2026.',
      sections: [
        {
          heading: 'The difference that matters: collisions',
          paragraphs: [
            'A hash function has two jobs. Preimage resistance stops someone from finding an input that matches a given digest, and collision resistance stops someone from finding two different inputs with the same digest. SHA-1 still resists preimages reasonably well, but collisions are practical: the SHAttered attack produced two different PDFs with an identical SHA-1 digest in 2017, and chosen-prefix collisions have since become cheaper still.',
            'That single weakness is enough to disqualify SHA-1 wherever a hash stands in for identity or integrity against a motivated attacker. Signed certificates, software updates, Git object IDs and document fingerprints all depend on the assumption that two different inputs cannot share a digest. SHA-256 has no known practical collision and a much larger security margin.',
          ],
          table: {
            caption: 'Common hash functions compared in 2026',
            columns: ['Algorithm', 'Digest size', 'Collision status', 'Use it for'],
            rows: [
              ['MD5', '128 bits (32 hex)', 'Broken; collisions computed in seconds', 'Legacy checksums only'],
              ['SHA-1', '160 bits (40 hex)', 'Broken; collision and chosen-prefix attacks demonstrated', 'Compatibility with legacy systems only'],
              ['SHA-256', '256 bits (64 hex)', 'No practical collision known', 'Default for integrity and signatures'],
              ['SHA-512', '512 bits (128 hex)', 'No practical collision known', 'Internal integrity checks on 64-bit systems'],
              ['SHA3-256', '256 bits (64 hex)', 'No practical collision known', 'Algorithm diversity or standards that require it'],
            ],
          },
        },
        {
          heading: 'Where you will still meet SHA-1',
          paragraphs: [
            'Lots of installed software predates the migration. Older TLS stacks may negotiate SHA-1 certificate signatures, legacy APIs sign requests with HMAC-SHA1, and some hardware tokens, smart cards and enterprise SSO products were never updated. Git still uses SHA-1 object IDs in most repositories, though SHA-256 repositories exist and interoperability is improving.',
            'The practical rule is that SHA-1 is acceptable only when you are receiving data from a system you do not control and you have no way to change it. Even then, treat the hash as a compatibility field rather than a security control, and prefer SHA-256 on any side you own.',
          ],
          example: {
            title: 'Worked example: one input, two digests',
            code: {
              label: 'Node.js',
              text: `const crypto = require('node:crypto')

const input = 'hello'
console.log(crypto.createHash('sha1').update(input).digest('hex'))
console.log(crypto.createHash('sha256').update(input).digest('hex'))`,
            },
            steps: [
              'Hash the exact bytes of the word hello, with no trailing newline or space.',
              'SHA-1 returns a 40-character digest and SHA-256 returns a 64-character digest. Both are shown in the result below.',
              'For a file, run sha256sum report.pdf and compare the output with the published checksum. Strip spaces and ignore letter case before you compare.',
            ],
            result:
              'SHA-1("hello") = aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d. SHA-256("hello") = 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824. Changing one byte of the input changes every character of both digests.',
          },
        },
        {
          heading: 'Migrating a stored hash to SHA-256',
          paragraphs: [
            'Hashes stored for verification, such as file fingerprints in a database, cannot simply be re-hashed into SHA-256 because the original input is usually gone. The clean approach is to add a version or algorithm column alongside the digest, write SHA-256 for new records, and keep validating old rows with their original algorithm until they age out.',
            'If the hashes protect something security critical, such as password storage, do not migrate by hashing the old hash with a new function alone. Let users sign in once with the legacy scheme, then re-derive a proper password hash such as Argon2id or PBKDF2 with a fresh salt and retire the old value immediately after a successful login.',
          ],
        },
        {
          heading: 'What about SHA-512 and SHA-3?',
          paragraphs: [
            'SHA-512 is as safe as SHA-256 and is often faster on 64-bit hardware, but it produces a longer digest that not every downstream system accepts. SHA-3 uses a different internal construction called Keccak, which matters mainly when you want algorithm diversity or when a standard explicitly requires it.',
            'For new work, SHA-256 is the interoperable default, SHA-512 is a fine alternative for internal integrity checks, and SHA-1 belongs only in the compatibility layer. If you also need to authenticate a message with a shared secret, use HMAC rather than concatenating a key and a hash by hand.',
          ],
        },
      ],
      takeaway:
        'Use SHA-256 for new integrity work, keep SHA-1 only where a legacy system forces it, and migrate stored digests with an algorithm version column rather than by re-hashing the old value.',
      sources: [
        {
          label: 'FIPS 180-4, Secure Hash Standard',
          url: 'https://csrc.nist.gov/pubs/fips/180-4/upd1/final',
          note: 'Defines SHA-1, SHA-224, SHA-256, SHA-384 and SHA-512.',
        },
        {
          label: 'NIST SP 800-131A Rev. 2, Transitioning the Use of Cryptographic Algorithms and Key Lengths',
          url: 'https://csrc.nist.gov/pubs/sp/800/131/a/r2/final',
          note: 'Disallows SHA-1 for digital signature generation and gives the transition dates.',
        },
        {
          label: 'The first collision for full SHA-1 (IACR ePrint 2017/190)',
          url: 'https://eprint.iacr.org/2017/190',
          note: 'Stevens, Bursztein, Karpman, Albertini and Markov on the SHAttered SHA-1 collision, 2017.',
        },
        {
          label: 'FIPS 202, SHA-3 Standard',
          url: 'https://csrc.nist.gov/pubs/fips/202/final',
          note: 'Defines the Keccak-based SHA-3 family.',
        },
      ],
      relatedGuides: ['hmac-vs-plain-hash', 'crc32-vs-sha256', 'aes-256-gcm-explained'],
    },
  },

  'hash-identifier': {
    seoTitle: 'Hash Identifier: Recognise MD5, SHA-256 & bcrypt',
    metaDescription:
      'Paste a hash and identify the likely algorithm from its length, character set and prefix. Recognises MD5, SHA-2, SHA-3, bcrypt, Argon2 and common token formats.',
    keywords: [
      'hash identifier',
      'identify hash type',
      'what hash is this',
      'md5 or sha256',
      'bcrypt hash identifier',
      'argon2 hash format',
      'hash detector',
      'recognise hash algorithm',
    ],
    sections: [
      {
        heading: 'Why hash length gives the answer away',
        paragraphs: [
          'Most hash formats are fixed by their algorithm. MD5 produces 128 bits, which is 32 hexadecimal characters; SHA-1 produces 40; SHA-256 produces 64; SHA-512 produces 128. Base64 variants are shorter because each character carries six bits instead of four, which is why a SHA-256 digest appears as 44 characters rather than 64.',
          'Length narrows the field, and the alphabet narrows it further. Hexadecimal digests only use 0-9 and a-f, Base64 mixes cases and adds + and /, and modular crypt formats begin with a structured prefix such as $2b$ or $argon2id$ that names the algorithm outright. The identifier explains each candidate rather than returning a single guess.',
        ],
      },
      {
        heading: 'Prefixes that name the algorithm',
        paragraphs: [
          'Password hashes are self-describing. A value starting with $2a$, $2b$ or $2y$ is bcrypt, and the following number is the cost factor. $argon2i$, $argon2d$ and $argon2id$ introduce Argon2 parameters, while $pbkdf2-sha256$ names its function and iteration count. Unix crypt(3) hashes are shorter and less structured, so they are harder to pin down.',
          'Recognising the prefix matters for migration. If you find $2b$12$ values in a users table, the cost is 12 rounds and the migration path is bcrypt to Argon2id. If you find bare 32-character hex strings, the values could be MD5, or they could be something truncated, which is a very different problem.',
        ],
      },
      {
        heading: 'When identification is genuinely uncertain',
        paragraphs: [
          'A salted hash cannot be recognised from the digest alone, because the algorithm may be standard while the salt changes the output completely. Some systems truncate digests to save space, and others wrap them in a custom token format with a checksum. In those cases the identifier reports every plausible candidate and you confirm against the source code or documentation.',
          'Identification is not cracking and not proof. It tells you what the value most likely is, which is enough to decide how to verify it or how to migrate away from it safely.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can this tool crack or reverse a hash?',
        a: 'No. It compares patterns to suggest algorithms. Reversing a cryptographic hash is not feasible by design, and the only realistic attack against a weak hash is guessing candidate inputs offline, which this page does not attempt.',
      },
      {
        q: 'Why does my bcrypt hash look different on every signup?',
        a: 'bcrypt embeds a random salt in the output, so the same password produces a different string each time. That is correct behaviour; verification re-reads the salt from the stored value.',
      },
      {
        q: 'Is a 64-character hex string always SHA-256?',
        a: 'Almost always, but SHA-3-256, BLAKE2b and truncated SHA-512 can also produce 64 hex characters. Check which algorithms the system actually uses before treating the guess as fact.',
      },
      {
        q: 'Does the tool send my hash anywhere?',
        a: 'No. Matching happens in the page with plain JavaScript, so even a production password hash never leaves your browser.',
      },
    ],
    guide: {
      slug: 'identify-an-unknown-hash',
      title: 'How to identify an unknown hash type',
      seoTitle: 'How to Identify an Unknown Hash Type (2026 Guide)',
      description:
        'A step-by-step method for identifying hashes by length, alphabet and prefix, with the common formats you will meet in databases, logs and APIs.',
      keywords: [
        'identify hash',
        'hash length chart',
        'modular crypt format',
        'unknown hash type',
        'hash prefix reference',
      ],
      datePublished: '2026-11-19',
      dateModified: '2026-12-24',
      readMinutes: 7,
      intro:
        'You have a string that looks like a hash and no documentation to go with it. With three observations (length, alphabet and prefix), you can usually narrow it to one or two algorithms in under a minute, and you can tell whether the value is a plain digest or a password hash.',
      sections: [
        {
          heading: 'Step one: count the characters',
          paragraphs: [
            'Strip whitespace and any surrounding quotes first. A 32-character lowercase hex string points at MD5 or a truncated stronger hash. Forty characters is SHA-1. Fifty-six is SHA-224, sixty-four is SHA-256, ninety-six is SHA-384 and one hundred and twenty-eight is SHA-512. If the string contains uppercase letters, plus signs or slashes, it is probably Base64 rather than hex, and the digest will be shorter in characters than its hex equivalent.',
            'Hashes in Base64 are common in APIs and tokens: a SHA-256 digest is 44 characters there, usually ending in a single equals sign. A 24-character string with a trailing equals sign is a strong hint of 16 raw bytes, which is MD5 in Base64.',
          ],
          table: {
            caption: 'Identify a hash from its length, alphabet and prefix',
            columns: ['Length or prefix', 'Character set', 'Likely algorithm'],
            rows: [
              ['32 hex characters', '0-9 and a-f', 'MD5 (or a truncated stronger hash)'],
              ['40 hex characters', '0-9 and a-f', 'SHA-1'],
              ['64 hex characters', '0-9 and a-f', 'SHA-256, SHA3-256 or BLAKE2b'],
              ['96 hex characters', '0-9 and a-f', 'SHA-384'],
              ['128 hex characters', '0-9 and a-f', 'SHA-512'],
              ['44 characters ending in =', 'letters, digits, + and /', 'Base64-encoded SHA-256'],
              ['Starts with $2a$, $2b$ or $2y$', 'ASCII, 60 characters total', 'bcrypt (cost follows the prefix)'],
              ['Starts with $argon2id$', 'ASCII with parameters', 'Argon2id'],
              ['Starts with pbkdf2_sha256$', 'Django format', 'PBKDF2-HMAC-SHA256'],
            ],
          },
        },
        {
          heading: 'Step two: read the prefix',
          paragraphs: [
            'A leading dollar sign means a modular crypt hash, and the tag after it names the algorithm. $2a$, $2b$ and $2y$ mean bcrypt, followed by the cost and a 22-character salt. $1$ is the old MD5-crypt, $5$ is SHA-256-crypt and $6$ is SHA-512-crypt. $argon2id$ and $argon2i$ carry version, memory, iteration and parallelism parameters, which is why they are long and comma-separated.',
            'Other ecosystems have their own envelopes. Django stores pbkdf2_sha256$iterations$salt$hash, PHP password_hash mirrors the modular format, and many frameworks prefix an identifier such as sha256: so an algorithm can be rotated later. Always read the prefix before counting characters.',
          ],
        },
        {
          heading: 'Step three: look at context',
          paragraphs: [
            'The same 32 hexadecimal characters could be an MD5 digest, a truncated SHA-256, a random identifier or a checksum. Context resolves the ambiguity: a hash stored next to a user row is a password hash, a hash in a download manifest is integrity data, and a hash inside a JWT is a signature segment that is Base64URL encoded rather than raw.',
            'If the value is fixed-length and appears in a database column named password, assume it is a password hash and treat it as sensitive. If it appears in a lockfile or a package metadata file, it is almost certainly an integrity digest for a tarball.',
          ],
          example: {
            title: 'Worked example: three hashes of the same word',
            prompt: 'The word hello, hashed three ways. Only the length and alphabet differ.',
            code: {
              label: 'Node.js',
              text: `const crypto = require('node:crypto')

for (const algorithm of ['md5', 'sha1', 'sha256']) {
  const digest = crypto.createHash(algorithm).update('hello').digest('hex')
  console.log(algorithm, digest.length, digest)
}`,
            },
            steps: [
              'MD5 returns 32 hex characters: 5d41402abc4b2a76b9719d911017c592.',
              'SHA-1 returns 40 hex characters: aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d.',
              'SHA-256 returns 64 hex characters: 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824. In Base64 the same digest is LPJNul+wow4m6DsqxbninhsWHlwfp0JecwQzYpOLmCQ=, which is 44 characters ending in an equals sign.',
              'Confirm the guess by hashing hello with the suspected algorithm. Only a matching value, prefix or source code proves the format.',
            ],
            result:
              'Length gives the family and alphabet gives the encoding. A prefix such as $2b$ or $argon2id$ names the password algorithm before you count anything.',
          },
        },
        {
          heading: 'Confirm before you rely on it',
          paragraphs: [
            'Pattern matching produces candidates, not proof. Confirm by hashing a known input with the suspected algorithm and comparing the exact bytes, remembering that salts and encodings will change the output. If a known password does not reproduce a known hash, the algorithm guess is wrong or the value is salted.',
            'Once confirmed, record the algorithm and parameters next to the data. Undocumented hashes are a recurring operational problem, and a one-line comment in the schema saves the next person the same investigation.',
          ],
        },
      ],
      takeaway:
        'Count characters, read the prefix, then use context to confirm. Length gives the family, a dollar-sign prefix names the password algorithm, and only a test against a known input proves the guess.',
      sources: [
        {
          label: 'FIPS 180-4, Secure Hash Standard',
          url: 'https://csrc.nist.gov/pubs/fips/180-4/upd1/final',
          note: 'Fixed output sizes for SHA-1, SHA-224, SHA-256, SHA-384 and SHA-512.',
        },
        {
          label: 'FIPS 202, SHA-3 Standard',
          url: 'https://csrc.nist.gov/pubs/fips/202/final',
          note: 'Defines SHA-3, which shares the 256-bit and 512-bit output lengths of SHA-2.',
        },
        {
          label: 'RFC 9106, Argon2 Memory-Hard Function for Password Hashing and Proof-of-Work Applications',
          url: 'https://www.rfc-editor.org/rfc/rfc9106',
          note: 'Defines Argon2 and the $argon2id$ encoded string format.',
        },
        {
          label: 'OWASP Password Storage Cheat Sheet',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html',
          note: 'Recognising bcrypt, Argon2id and PBKDF2 password hashes and their parameters.',
        },
      ],
      relatedGuides: ['password-hashing-guide', 'sha-256-vs-sha-1', 'hmac-vs-plain-hash'],
    },
  },

  'hmac-generator': {
    seoTitle: 'HMAC Generator: Sign & Verify Webhooks Online',
    metaDescription:
      'Create HMAC-SHA1, SHA-256, SHA-384 or SHA-512 signatures from a message and secret key, then verify a signature you received. Runs fully offline in your browser.',
    keywords: [
      'hmac generator',
      'hmac sha256',
      'webhook signature verification',
      'message authentication code',
      'stripe webhook signature',
      'api request signing',
      'hmac online tool',
      'verify hmac',
    ],
    sections: [
      {
        heading: 'What HMAC actually proves',
        paragraphs: [
          'HMAC combines a message with a secret key through a hash function, producing a signature that anyone holding the key can reproduce. Unlike a plain hash, an attacker who can modify a message cannot update the signature without the key, which is what makes HMAC suitable for signed webhooks, API request authentication and tamper-evident cookies.',
          'The construction hashes the key in two different ways and mixes the results, so it stays secure even with hash functions that have weaknesses as plain collision-resistant hashes. That is why HMAC-MD5 survived long after MD5 itself was abandoned, although new systems should use SHA-256.',
        ],
      },
      {
        heading: 'Debugging a failing webhook signature',
        paragraphs: [
          'Signature mismatches almost always come down to the exact bytes being signed. Providers sign the raw request body, not the parsed JSON, so re-serialising the payload changes whitespace and key order and invalidates the signature. Capture the body as a string, sign those bytes, and compare with a constant-time check.',
          'Other common causes are signing the wrong string, such as the timestamp header alone instead of timestamp plus body, using the wrong encoding for the secret, or verifying after a framework middleware has already consumed and transformed the body. If the provider includes a timestamp in the signed string, enforce a small clock-skew window so old requests cannot be replayed.',
        ],
      },
      {
        heading: 'Hex or Base64, and key handling',
        paragraphs: [
          'Providers disagree on output format. Stripe sends a hex signature inside a header with a version prefix, GitHub uses a sha256= prefix with hex, and several services send Base64. Compute the digest in the format the provider documents, and compare case-insensitively for hex.',
          'Treat the signing secret like a password: keep it server-side, rotate it if it leaks, and never embed it in front-end code. This page computes signatures locally, so a test secret pasted here is not transmitted, but production secrets should still be handled in your own environment.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is HMAC the same as a digital signature?',
        a: 'No. HMAC is symmetric: the same secret both signs and verifies, so both parties must hold it. Digital signatures use a private key to sign and a public key to verify, which avoids sharing a secret with every verifier.',
      },
      {
        q: 'Why does my HMAC differ from the provider example?',
        a: 'Check the message bytes, the key encoding and the output encoding. A trailing newline, a minified versus pretty-printed body, or a secret pasted with quotes will all change the result.',
      },
      {
        q: 'Should I use HMAC-SHA1?',
        a: 'Only for compatibility with a system that requires it. HMAC-SHA256 is the default choice for new webhooks and API signing, and HMAC-SHA512 is a fine alternative.',
      },
      {
        q: 'Does this tool store my secret?',
        a: 'No. The key stays in the page and is used through the Web Crypto API. Closing the tab discards it, and nothing is logged or sent to a server.',
      },
    ],
    guide: {
      slug: 'hmac-vs-plain-hash',
      title: 'HMAC vs a plain hash: when a secret changes everything',
      seoTitle: 'HMAC vs Plain Hash: When You Need a Secret Key',
      description:
        'Why HMAC exists, how it differs from SHA-256 alone, and how to verify webhook signatures without the classic timing and encoding mistakes.',
      keywords: [
        'hmac vs hash',
        'webhook signature verification',
        'hmac sha256 example',
        'message authentication code',
        'timing safe comparison',
      ],
      datePublished: '2026-11-20',
      dateModified: '2026-12-24',
      readMinutes: 8,
      intro:
        'A SHA-256 digest tells you that data has not changed since someone else hashed it. It does not tell you who that someone was. HMAC closes that gap by mixing a secret key into the hash, so only a party holding the key can produce a valid signature.',
      sections: [
        {
          heading: 'The problem with hash(message + secret)',
          paragraphs: [
            'Appending a secret to a message and hashing the result feels equivalent to HMAC, and for a quick internal check it often is. The weakness appears with Merkle-Damgard hash functions such as MD5 and SHA-1, where an attacker who sees one message and its digest can extend the message and compute a valid digest for the longer version without knowing the secret. This is the length-extension attack.',
            'HMAC avoids the problem by hashing the key into an inner and an outer pad, so an extended message does not produce a predictable digest. It also accepts keys of any length and derives a fixed-size block, which makes it simple to implement correctly in every language.',
          ],
          table: {
            caption: 'A plain hash and an HMAC answer different questions',
            columns: ['Question', 'SHA-256 alone', 'HMAC-SHA256'],
            rows: [
              ['Did the bytes change?', 'Yes', 'Yes'],
              ['Who produced the bytes?', 'Unknown; anyone can compute a digest', 'Only a holder of the shared secret'],
              ['Stops an attacker changing the message?', 'No; the attacker recomputes the digest', 'Yes; the signature needs the secret'],
              ['Resists length extension?', 'No, with Merkle-Damgard hashes', 'Yes; inner and outer key pads'],
              ['Key needed to verify?', 'None', 'The shared secret'],
              ['Output size', '32 bytes (64 hex)', '32 bytes (64 hex)'],
            ],
          },
        },
        {
          heading: 'Verifying a webhook the right way',
          paragraphs: [
            'Signature checks fail for boring, repeatable reasons. The number one cause is re-encoding the body: if your framework parses JSON and you sign the re-serialised object, key order and spacing change the bytes. Read the raw body, sign exactly those bytes, and only then parse the JSON.',
            'The second cause is comparison. A naive string equality leaks timing information and, more practically, hides whitespace and case differences. Decode both signatures to bytes and compare in constant time, and reject requests whose signed timestamp is older than a few minutes to limit replay.',
          ],
          example: {
            title: 'Worked example: sign a raw webhook body',
            prompt:
              'A payment provider sends this exact body and signs it with the test secret whsec_test_secret:',
            code: {
              label: 'Node.js',
              text: `const crypto = require('node:crypto')

const secret = 'whsec_test_secret'
const rawBody = '{"id":"evt_1","type":"payment.succeeded","amount":4200}'
const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex')
console.log(expected)`,
            },
            steps: [
              'Keep the body as the raw bytes you received. Do not parse and re-serialise the JSON first.',
              'Compute HMAC-SHA256 over those bytes with the shared secret and encode the result as lowercase hex.',
              'Compare the result with the signature header using a constant-time function such as timingSafeEqual in Node.js. Reject the request if the length or any byte differs.',
              'Only after the check passes, parse the JSON. If the provider signs a timestamp, reject signatures older than five minutes.',
            ],
            result:
              'The signature is 3f23109405bafe1d2a9841361893aa80c4171cae26fefeaf4004f049d5f37488. Re-serialising the same JSON with a space after the colon gives a different signature, because the bytes are different.',
          },
        },
        {
          heading: 'Choosing an algorithm and key size',
          paragraphs: [
            'HMAC-SHA256 is the default for new integrations. SHA-512 is equally safe and sometimes faster on 64-bit CPUs, while SHA-1 survives only for compatibility with older providers. The hash output length sets the signature length, so a SHA-256 HMAC is 32 bytes, or 64 hex characters.',
            'Generate the secret with a cryptographic random source, not a passphrase. Thirty-two random bytes encoded as hex is a good baseline, and rotate the secret on a schedule with an overlap window so in-flight requests signed with the old key are still accepted.',
          ],
        },
      ],
      takeaway:
        'Use HMAC whenever the receiver must know the message came from someone holding a shared secret. Sign raw bytes, compare in constant time, and prefer HMAC-SHA256 for anything new.',
      sources: [
        {
          label: 'RFC 2104, HMAC: Keyed-Hashing for Message Authentication',
          url: 'https://www.rfc-editor.org/rfc/rfc2104',
          note: 'Defines the HMAC construction, its key padding and its security argument.',
        },
        {
          label: 'FIPS 198-1, The Keyed-Hash Message Authentication Code (HMAC)',
          url: 'https://csrc.nist.gov/pubs/fips/198-1/final',
          note: 'The NIST standard version of HMAC.',
        },
        {
          label: 'NIST SP 800-107 Rev. 1, Recommendation for Applications Using Approved Hash Algorithms',
          url: 'https://csrc.nist.gov/pubs/sp/800/107/r1/final',
          note: 'Recommendations for HMAC applications and key lengths.',
        },
        {
          label: 'OWASP Secrets Management Cheat Sheet',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html',
          note: 'How to store, rotate and handle shared secrets.',
        },
      ],
      relatedGuides: ['sha-256-vs-sha-1', 'jwt-structure-and-verification', 'aes-256-gcm-explained'],
    },
  },

  'aes-encryption': {
    seoTitle: 'AES Encryption Online: AES-256-GCM & OpenSSL Compatible',
    metaDescription:
      'Encrypt and decrypt text or files with AES-256-GCM, or use the OpenSSL-compatible AES-256-CBC format. OpenSSL commands work with the output, and nothing leaves your browser.',
    keywords: [
      'aes encryption online',
      'aes 256 gcm',
      'encrypt text with password',
      'decrypt aes online',
      'pbkdf2 aes',
      'authenticated encryption',
      'encrypt message browser',
      'openssl aes encrypt',
      'openssl aes decrypt online',
      'aes encrypt file browser',
      'aes encryption tool',
    ],
    sections: [
      {
        heading: 'Why this tool uses AES-GCM and not AES-CBC',
        paragraphs: [
          'AES-GCM is an authenticated mode. It encrypts the plaintext and also produces an authentication tag over the ciphertext, so decryption fails loudly if anyone modified a single bit in transit or at rest. Older modes such as CBC and CTR provide confidentiality only; without a separate MAC they are vulnerable to padding oracles and silent bit-flipping.',
          'The trade-off is that GCM must never reuse a nonce with the same key. Reusing an IV leaks the XOR of two plaintexts and can expose the authentication key. This tool generates a fresh random 96-bit IV for every message and stores it with the ciphertext, which is the standard way to avoid that failure.',
        ],
      },
      {
        heading: 'How the passphrase becomes a key',
        paragraphs: [
          'A passphrase is not a key. It is stretched into 256 bits with PBKDF2-SHA256 and a random salt, so identical passphrases produce different keys on different messages and offline guessing is slowed by the iteration count. The salt travels with the ciphertext, because decryption needs it, but it is not secret.',
          'The packed output holds a format version, the salt, the IV and the ciphertext, encoded as a single Base64 string. That makes the result copy-pasteable into a note or an issue tracker without losing any of the parameters needed to decrypt it later.',
        ],
      },
      {
        heading: 'OpenSSL-compatible encryption and file mode',
        paragraphs: [
          'If you need to exchange data with a command-line workflow, switch the format to OpenSSL compatible. The tool derives the key and IV with OpenSSL EVP_BytesToKey using SHA-256, writes the 8-byte salt after the Salted__ header and encrypts with AES-256-CBC, the same format as openssl enc -aes-256-cbc -md sha256 -salt. Text mode produces the Base64 output of the -a flag, and file mode produces or reads the binary output of -in and -out.',
          'File mode encrypts or decrypts an entire file in the browser and offers the result as a download, so archives, backups and configuration bundles can be handled without uploading them. With the Encryptool format, file mode reads and writes the same v1.salt.iv.ciphertext text payload as text mode. OpenSSL compatibility uses the older EVP_BytesToKey derivation for interoperability; the Encryptool GCM format with PBKDF2 remains the stronger default for new data.',
        ],
      },
      {
        heading: 'What this tool does and does not protect',
        paragraphs: [
          'This is a practical way to protect a short note, a configuration value or a test fixture with a shared passphrase. It is not a replacement for a password manager, full-disk encryption or an end-to-end messaging protocol, and it does not protect against someone who controls the machine while the plaintext is on screen.',
          'Passphrase strength still matters. Because the ciphertext carries everything needed for an offline attack, an attacker can try guesses as fast as their hardware allows. A long, random passphrase or a generated one is far safer than a short human-chosen phrase.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I decrypt this output in another tool?',
        a: 'Yes when you pick the OpenSSL-compatible format: openssl enc -d -aes-256-cbc -md sha256 -pass pass:YOURPASS decrypts it, with -base64 for the text output. The default Encryptool format stores PBKDF2-SHA256 and AES-256-GCM parameters, so only tools that unpack v1.salt.iv.ciphertext can read it.',
      },
      {
        q: 'Can I encrypt a whole file with AES here?',
        a: 'Yes. Switch the input to File, choose a format and encrypt or decrypt the file locally, then download the result. The browser reads the whole file into memory, so allow a moment for very large archives and prefer the command line for multi-gigabyte files.',
      },
      {
        q: 'What happens if I forget the passphrase?',
        a: 'The data is unrecoverable. There is no backdoor, no reset and no key escrow. Store the passphrase in a password manager before encrypting anything you need later.',
      },
      {
        q: 'Why does the same message encrypt differently each time?',
        a: 'Every encryption uses a new random salt and IV, which is required for security. The ciphertext differs but decrypts to the same plaintext with the same passphrase.',
      },
    ],
    guide: {
      slug: 'aes-256-gcm-explained',
      title: 'AES-256-GCM explained: nonces, tags and passphrases',
      seoTitle: 'AES-256-GCM Explained: Nonces, Tags & Passphrases',
      description:
        'How authenticated encryption works in practice, why nonce reuse is catastrophic, and how to turn a passphrase into an AES key without weakening the cipher.',
      keywords: [
        'aes gcm explained',
        'aes 256 encryption',
        'nonce reuse',
        'authenticated encryption',
        'pbkdf2 key derivation',
      ],
      datePublished: '2026-11-21',
      dateModified: '2026-12-24',
      readMinutes: 9,
      intro:
        'AES-GCM is the default authenticated cipher in TLS 1.3, in Web Crypto and in most modern APIs. Using it correctly comes down to three details: a unique nonce, a key derived from a real secret, and a willingness to fail loudly when the tag does not match.',
      sections: [
        {
          heading: 'The nonce rule you cannot break',
          paragraphs: [
            'GCM turns a block cipher into a stream cipher and authenticates the result with a polynomial hash in GF(2^128). The stream is generated from the key and a nonce, so encrypting two messages with the same key and nonce produces two ciphertexts whose XOR equals the XOR of the plaintexts. An attacker who knows one message recovers the other, and the authentication key can also be recovered, allowing forged messages.',
            'The fix is simple: use a 96-bit random nonce per message, or a counter that never repeats under a given key. Random nonces are safe up to roughly 2^32 messages with the same key, which is far beyond anything a human encrypting notes will reach. Never derive the nonce from a timestamp alone or reuse it after a retry.',
          ],
          table: {
            caption: 'AES modes compared: confidentiality and integrity',
            columns: ['Mode', 'Encrypts data', 'Detects tampering', 'Main risk'],
            rows: [
              ['AES-GCM', 'Yes', 'Yes, with a 16-byte tag', 'Nonce reuse under the same key'],
              ['AES-CBC', 'Yes', 'No, unless a MAC is added', 'Padding oracle; silent bit-flipping'],
              ['AES-CTR', 'Yes', 'No, unless a MAC is added', 'Nonce reuse; no integrity check'],
            ],
          },
          example: {
            title: 'Worked example: the same nonce encrypts the same keystream',
            code: {
              label: 'Node.js',
              text: `const crypto = require('node:crypto')

const key = Buffer.from('000102030405060708090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f', 'hex')
const nonce = Buffer.from('a1b2c3d4e5f60718293a4b5c', 'hex') // 12 bytes, used twice

function seal (text) {
  const cipher = crypto.createCipheriv('aes-256-gcm', key, nonce)
  return Buffer.concat([cipher.update(text), cipher.final()]).toString('hex')
}

console.log(seal('Transfer $100 to Alice'))
console.log(seal('Transfer $900 to Alice'))`,
            },
            steps: [
              'Both plaintexts are 22 bytes long and differ in one digit: the 1 in $100 is 0x31 and the 9 in $900 is 0x39. XOR of the two plaintexts is one byte, 0x08.',
              'Sealing both with the same key and the same 12-byte nonce gives ciphertexts that match in every byte except one: 56540097ec5402ba942108b60654286fe79acfb7412d and 56540097ec5402ba942100b60654286fe79acfb7412d.',
              'XOR the ciphertexts. The keystream cancels out and the result is 00000000000000000000080000000000000000000000, which equals the XOR of the plaintexts.',
              'An attacker who knows one plaintext reads the other. The tags also differ, but nonce reuse exposes the authentication subkey, so forged tags become possible. Use a fresh random 96-bit nonce for every message.',
            ],
            result:
              'Reusing a key and nonce pair makes ciphertext XOR equal plaintext XOR. A fresh random 96-bit nonce per message prevents this attack.',
          },
        },
        {
          heading: 'Passphrases are not keys',
          paragraphs: [
            'AES needs 128, 192 or 256 bits of uniform key material. A memorable passphrase has perhaps 30 to 60 bits of entropy, so it must be stretched with a password-based key derivation function. PBKDF2 with SHA-256 and a few hundred thousand iterations is the widely supported baseline; Argon2id is stronger if you control both ends.',
            'Always generate a random salt per message and store it with the ciphertext. Without a salt, the same passphrase produces the same key everywhere, which enables precomputed tables and lets an attacker attack many messages at once. The salt does not need to be secret; it only needs to be unique.',
          ],
          example: {
            title: 'Worked example: passphrase to 256-bit key with PBKDF2',
            code: {
              label: 'Node.js',
              text: `const crypto = require('node:crypto')

const passphrase = 'correct horse battery staple'
const salt = Buffer.from('7c9f2a4d1b8e6035a2c4e1f0b7d39a55', 'hex') // 16 random bytes
const key = crypto.pbkdf2Sync(passphrase, salt, 600000, 32, 'sha256')
console.log(key.toString('hex'))`,
            },
            steps: [
              'Store the 16-byte salt with the ciphertext. The salt is not secret; it only has to be unique per message.',
              'Run PBKDF2-HMAC-SHA256 with 600,000 iterations and ask for 32 bytes. OWASP lists 600,000 iterations as the current floor for this combination.',
              'Use the derived key with AES-256-GCM and a new random 96-bit nonce for each message.',
            ],
            result:
              'The derived key is b2e2390aaa7db166b16ff48d527b62c0d02e5b79d0202c36eeee9ee5b1643c14. The same passphrase with a different salt gives a different key, so every stored ciphertext needs its own salt.',
          },
        },
        {
          heading: 'Authenticate before you decrypt',
          paragraphs: [
            'GCM verifies the tag as part of decryption, and a failed verification must be treated as hostile rather than as a bad password. Most libraries return an error before exposing any plaintext, which is exactly what you want. Never fall back to a non-authenticated mode when the tag check fails.',
            'If you need to bind context, such as a user ID or a filename, pass it as additional authenticated data. It is not encrypted but it is covered by the tag, so it cannot be altered without detection. This is how protocols prevent an attacker from swapping ciphertexts between records.',
          ],
        },
        {
          heading: 'Where this does not replace a real system',
          paragraphs: [
            'A browser tool is fine for protecting a note with a shared passphrase, but production systems should use a vetted library and a key management service. Keys belong in memory for as short a time as possible, and long-term secrets should be rotated rather than reused indefinitely.',
            'For files, chunk the input and use a fresh nonce per chunk, or use an age-style construction designed for streaming. For messages between people, use a protocol with forward secrecy rather than a shared passphrase.',
          ],
        },
      ],
      takeaway:
        'AES-256-GCM is safe when every message gets a unique nonce and the key comes from a stretched, salted passphrase. Treat a failed tag as tampering, and keep long-term key management out of the browser.',
      sources: [
        {
          label: 'NIST SP 800-38D, Recommendation for Block Cipher Modes of Operation: Galois/Counter Mode (GCM)',
          url: 'https://csrc.nist.gov/pubs/sp/800/38/d/final',
          note: 'Defines AES-GCM; Section 8 requires a unique IV for each key.',
        },
        {
          label: 'NIST SP 800-132, Recommendation for Password-Based Key Derivation',
          url: 'https://csrc.nist.gov/pubs/sp/800/132/final',
          note: 'PBKDF2, salt length and iteration guidance.',
        },
        {
          label: 'OWASP Password Storage Cheat Sheet',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html',
          note: 'Current work-factor floors, including 600,000 PBKDF2-HMAC-SHA256 iterations.',
        },
        {
          label: 'NIST SP 800-57 Part 1 Rev. 5, Recommendation for Key Management',
          url: 'https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final',
          note: 'Key management and cryptoperiod guidance.',
        },
      ],
      relatedGuides: ['password-hashing-guide', 'hmac-vs-plain-hash', 'rsa-vs-ecdsa-keys'],
    },
  },

  'rsa-key-workbench': {
    seoTitle: 'RSA & ECDSA Key Generator: PEM Keys Online',
    metaDescription:
      'Generate RSA-OAEP 2048, 3072 or 4096-bit key pairs and ECDSA P-256 or P-384 keys, export PEM, and encrypt short messages. Keys are created in your browser.',
    keywords: [
      'rsa key generator',
      'ecdsa key pair',
      'pem key online',
      'rsa oaep encryption',
      'generate public private key',
      'rsa 4096',
      'ecdsa p-256',
      'public key cryptography tool',
    ],
    sections: [
      {
        heading: 'RSA versus ECDSA in one minute',
        paragraphs: [
          'RSA security rests on the difficulty of factoring large integers. A 2048-bit RSA key is the common minimum and 4096-bit keys offer a larger margin at a significant cost in key generation time and signature size. ECDSA relies on the elliptic curve discrete logarithm problem, so a 256-bit P-256 key gives security comparable to a 3072-bit RSA key with much smaller keys and faster operations.',
          'Choose RSA when you must interoperate with older systems, hardware tokens or libraries that expect it. Choose ECDSA when you control both ends and want smaller keys and faster handshakes. Neither algorithm encrypts bulk data directly; both are used to establish or wrap a symmetric key.',
        ],
      },
      {
        heading: 'SPKI and PKCS#8 PEM formats',
        paragraphs: [
          'The exported public key uses the SubjectPublicKeyInfo structure, which is what you paste into a certificate signing request, an SSH authorized_keys file after conversion, or a JWT verification configuration. The private key uses PKCS#8, the unencrypted container that most runtimes accept.',
          'PEM is just Base64 wrapped in header and footer lines. The text between the lines is DER binary, so do not edit it manually. Copy the whole block, including the BEGIN and END lines, and keep the private key out of repositories, logs and chat messages.',
        ],
      },
      {
        heading: 'RSA-OAEP is for short messages only',
        paragraphs: [
          'RSA can encrypt at most a few hundred bytes depending on key size and padding, so it is used to wrap a symmetric key rather than to protect a document. OAEP padding adds randomness and a hash, which prevents the deterministic encryption and padding-oracle problems of the older PKCS#1 v1.5 scheme.',
          'If you need to send a longer message, generate a random AES key, encrypt the message with AES-GCM, and encrypt the AES key with RSA-OAEP. That hybrid construction is what TLS and PGP do internally, and it is the right pattern for application code.',
        ],
      },
    ],
    faq: [
      {
        q: 'Are my keys uploaded anywhere?',
        a: 'No. Key generation runs in the browser with crypto.subtle.generateKey. The keys exist only in this tab until you export them, and nothing is sent to a server.',
      },
      {
        q: 'Should I use 2048 or 4096-bit RSA?',
        a: '2048 bits is still acceptable for most uses and is much faster to generate. Use 4096 when a policy requires it or when the key will protect data for decades, and prefer ECDSA if you need small keys with strong security.',
      },
      {
        q: 'Can I use these keys for SSH?',
        a: 'The public key can be converted to OpenSSH format with ssh-keygen, and the PKCS#8 private key can be imported by many tools. For SSH specifically, generating the key with ssh-keygen is simpler and avoids conversion mistakes.',
      },
      {
        q: 'Why does key generation pause for a second?',
        a: 'Finding large primes is computationally expensive, especially at 4096 bits. The pause is the browser doing the maths locally rather than waiting on a server.',
      },
    ],
    guide: {
      slug: 'rsa-vs-ecdsa-keys',
      title: 'RSA vs ECDSA: choosing a key pair that lasts',
      seoTitle: 'RSA vs ECDSA: Choosing a Key Pair That Lasts',
      description:
        'Key sizes, performance, interoperability and migration advice for RSA and ECDSA, plus why neither algorithm should encrypt your data directly.',
      keywords: [
        'rsa vs ecdsa',
        'rsa 2048 vs 4096',
        'ecdsa p-256',
        'public key cryptography',
        'key size comparison',
      ],
      datePublished: '2026-11-22',
      dateModified: '2026-12-24',
      readMinutes: 7,
      intro:
        'Every TLS certificate, signed JWT and SSH login depends on a public key algorithm. RSA and ECDSA are the two you will meet most often, and the choice affects key size, CPU cost, interoperability and how long your keys stay safe.',
      sections: [
        {
          heading: 'What the numbers actually mean',
          paragraphs: [
            'RSA key size measures the modulus, and security grows slowly with it: 2048-bit RSA is roughly equivalent to a 112-bit symmetric key, while 3072-bit RSA reaches about 128 bits. ECDSA key size measures the curve field, and P-256 already provides about 128 bits of security with a 32-byte key. That mismatch is why an ECDSA key fits in a tweet while an RSA key fills several lines of PEM.',
            'Signature size follows the same pattern. An RSA-2048 signature is 256 bytes; an ECDSA P-256 signature is around 64 to 72 bytes depending on encoding. In a high-volume service or a constrained network, that difference shows up in bandwidth and handshake latency.',
          ],
          table: {
            caption: 'RSA-2048 and ECDSA P-256 key pairs compared',
            columns: ['Property', 'RSA-2048', 'ECDSA P-256'],
            rows: [
              ['Security level', 'About 112 bits', 'About 128 bits'],
              ['Key size', '256-byte modulus', '32-byte private key, 64-byte public point'],
              ['Public key in PEM', 'About 451 characters', 'About 178 characters'],
              ['Signature size', '256 bytes', '64 to 72 bytes'],
              ['Key generation', 'Slow (large primes)', 'Fast'],
              ['Interoperability', 'Universal, including old devices', 'Wide in modern systems, not every old device'],
              ['Best for', 'Legacy compatibility', 'New systems that control both ends'],
            ],
          },
        },
        {
          heading: 'Interoperability is the deciding factor',
          paragraphs: [
            'RSA is universally supported, including by old appliances, smart cards and enterprise middleware that will never receive an update. ECDSA support is nearly universal in modern browsers and TLS stacks, but not in every embedded device or legacy VPN concentrator.',
            'If you are issuing certificates for public websites, both work; ECDSA is faster and smaller, and RSA remains the safest fallback. If you are signing artefacts for a mixed fleet of clients, check the oldest client you must support before picking a curve.',
          ],
        },
        {
          heading: 'Never encrypt data directly with either',
          paragraphs: [
            'RSA-OAEP can wrap a small key, and ECDSA is a signature algorithm with no encryption mode at all. The correct pattern is hybrid: generate a random AES-256 key, encrypt the payload with AES-GCM, then wrap the AES key with RSA-OAEP or derive a shared secret with ECDH.',
            'Reusing a key pair across signing and encryption is also a mistake. Generate separate keys with explicit purposes, record the purpose beside the key, and rotate them on a schedule or after any suspected exposure.',
          ],
          example: {
            title: 'Worked example: measure a signature from each algorithm',
            code: {
              label: 'Node.js',
              text: `const crypto = require('node:crypto')

const rsa = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 })
const ec = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' })
const message = Buffer.from('hello')

const rsaSig = crypto.sign('sha256', message, rsa.privateKey)
const ecSig = crypto.sign('sha256', message, ec.privateKey)

console.log(rsa.publicKey.export({ type: 'spki', format: 'pem' }).length)
console.log(ec.publicKey.export({ type: 'spki', format: 'pem' }).length)
console.log(rsaSig.length, ecSig.length)`,
            },
            steps: [
              'For the same one-word message, the RSA-2048 signature is 256 bytes, which is the size of the modulus.',
              'The P-256 signature is 70 to 72 bytes in DER encoding, depending on the random nonce. In the raw r||s form it is always 64 bytes.',
              'The exported public keys are about 451 characters for RSA-2048 and about 178 characters for P-256, including the BEGIN and END lines.',
              'Both keys give similar security at very different sizes: P-256 reaches roughly 128 bits like RSA-3072, at a fraction of the byte count.',
            ],
            result:
              'A P-256 signature is about one quarter the size of an RSA-2048 signature, and its public key is about 40 percent of the length. Choose ECDSA when both ends support it and keys must stay small.',
          },
        },
        {
          heading: 'Planning for the post-quantum transition',
          paragraphs: [
            'Large quantum computers would break both RSA and ECDSA, which is why standards bodies are standardising post-quantum algorithms and why hybrid key exchange is already deployed in major browsers. Long-lived signing keys deserve the most attention, because data signed today may need to be trusted for a decade.',
            'Practical steps now are to keep keys rotatable, avoid hard-coding a single algorithm in clients, and prefer protocols that can negotiate new algorithms. A key inventory with creation dates is the cheapest way to make that transition manageable.',
          ],
        },
      ],
      takeaway:
        'Pick RSA for maximum compatibility and ECDSA for smaller, faster keys. Use either only to wrap or derive symmetric keys, keep signing and encryption keys separate, and design for rotation.',
      sources: [
        {
          label: 'NIST SP 800-57 Part 1 Rev. 5, Recommendation for Key Management',
          url: 'https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final',
          note: 'Key sizes and security strengths for RSA and elliptic-curve keys.',
        },
        {
          label: 'NIST SP 800-131A Rev. 2, Transitioning the Use of Cryptographic Algorithms and Key Lengths',
          url: 'https://csrc.nist.gov/pubs/sp/800/131/a/r2/final',
          note: 'Transition guidance for RSA and ECDSA key sizes.',
        },
        {
          label: 'FIPS 186-5, Digital Signature Standard',
          url: 'https://csrc.nist.gov/pubs/fips/186-5/final',
          note: 'RSA signatures and ECDSA on curves such as P-256 and P-384.',
        },
        {
          label: 'RFC 8446, The Transport Layer Security (TLS) Protocol Version 1.3',
          url: 'https://www.rfc-editor.org/rfc/rfc8446',
          note: 'Signature schemes that modern TLS requires and negotiates.',
        },
      ],
      relatedGuides: ['aes-256-gcm-explained', 'jwt-structure-and-verification', 'hmac-vs-plain-hash'],
    },
  },

  'password-generator': {
    seoTitle: 'Strong Password Generator: Free & Private',
    metaDescription:
      'Generate strong random passwords from 8 to 128 characters with symbols, digits and entropy scoring. Uses the browser cryptographic random generator.',
    keywords: [
      'password generator',
      'strong password generator',
      'random password',
      'password entropy',
      'secure password online',
      'generate password with symbols',
      'free password maker',
      '128 character password',
    ],
    sections: [
      {
        heading: 'Why length beats complexity rules',
        paragraphs: [
          'Entropy is what makes a password hard to guess, and entropy grows with length. A 16-character password drawn from 94 printable characters carries about 105 bits, while an 8-character password with the same alphabet carries only about 52. Modern guidance therefore favours long passwords over mandatory symbol-and-number rules, which tend to produce predictable patterns such as a capital first letter and a digit at the end.',
          'The strength meter here estimates entropy from the alphabet you enabled and the length you chose. Treat it as an upper bound: it assumes every character was drawn uniformly at random, which is true for generated passwords and false for anything a person typed.',
        ],
      },
      {
        heading: 'crypto.getRandomValues instead of Math.random',
        paragraphs: [
          'Math.random is a fast pseudo-random generator seeded for statistical work, not for secrets. Its output can be predicted from observed values, which is fatal for a password. This generator uses crypto.getRandomValues, the browser cryptographically secure source, and rejects values that would bias the character distribution.',
          'The password is created in the page and never sent anywhere, so there is no server-side log, no analytics event and no network request carrying the secret. It exists only in the input field until you copy it.',
        ],
      },
      {
        heading: 'Passwords, passphrases and where to store them',
        paragraphs: [
          'A generated password is strongest when it is unique per site and stored in a password manager. Reusing one strong password across services means a single breach exposes every account, which is the failure mode that credential-stuffing attacks rely on. If you must memorise a secret, use a multi-word passphrase instead of a scrambled string.',
          'Removing ambiguous characters such as l, 1, O and 0 helps when a password must be read aloud or typed by hand. It slightly reduces the alphabet and therefore the entropy per character, so add a couple of characters to compensate.',
        ],
      },
    ],
    faq: [
      {
        q: 'What length should I use?',
        a: 'Sixteen characters is a solid default for accounts you care about, and 20 or more is comfortable for password manager entries. Anything under 12 characters should be reserved for low-risk, rate-limited logins.',
      },
      {
        q: 'Is a generated password safe to paste into a website?',
        a: 'The generation happens locally and the value is not transmitted by this page. Whether the destination site handles it safely is a separate question; check that the connection is HTTPS before submitting it.',
      },
      {
        q: 'Should I include symbols?',
        a: 'Yes when the destination accepts them. Symbols enlarge the alphabet and add entropy, but a longer password without symbols can be just as strong and easier to type on a phone.',
      },
      {
        q: 'Does the tool keep a history of passwords?',
        a: 'No. Nothing is stored in local storage, cookies or logs. Copy the password before closing the tab, or save it directly in your password manager.',
      },
    ],
    guide: {
      slug: 'password-entropy-guide',
      title: 'Password entropy: how strong is strong enough?',
      seoTitle: 'Password Entropy: How Strong Is Strong Enough?',
      description:
        'A practical explanation of password entropy, guessing rates and why length, uniqueness and a password manager matter more than symbol rules.',
      keywords: [
        'password entropy',
        'password strength',
        'bits of entropy',
        'password cracking time',
        'strong password rules',
      ],
      datePublished: '2026-11-23',
      dateModified: '2026-12-24',
      readMinutes: 7,
      intro:
        'Password advice is full of rules that sound precise and are mostly obsolete. Entropy turns the question into arithmetic: how many guesses would an attacker need, and how fast can they make them?',
      sections: [
        {
          heading: 'Entropy is log2 of the search space',
          paragraphs: [
            'If a password is chosen uniformly from an alphabet of size A and has length L, the number of possibilities is A to the power of L, and entropy is L times log2(A). A 12-character password using lowercase letters only has about 56 bits; adding uppercase, digits and symbols to reach a 94-character alphabet at the same length gives about 79 bits.',
            'Real human passwords have far less entropy than the formula suggests, because people pick words, dates and patterns. A generated password is the only case where the uniform-random assumption holds, which is why the entropy figure on this page is meaningful for generated values and optimistic for typed ones.',
          ],
          table: {
            caption: 'Entropy in bits for random passwords of different lengths',
            columns: ['Length', 'Lowercase (26)', 'Letters and digits (62)', 'All printable ASCII (94)'],
            rows: [
              ['8 characters', '38', '48', '52'],
              ['12 characters', '56', '71', '79'],
              ['16 characters', '75', '95', '105'],
              ['20 characters', '94', '119', '131'],
            ],
          },
        },
        {
          heading: 'Offline versus online guessing',
          paragraphs: [
            'An online attack goes through a login form, so rate limits and lockouts cap it at a few attempts per second. An offline attack runs against a stolen hash database and can reach billions of guesses per second on GPUs for fast hashes such as unsalted SHA-256.',
            'That difference is why password hashing matters as much as password length. Argon2id, bcrypt and PBKDF2 with a high iteration count make each offline guess expensive, turning a 40-bit password from minutes into years. Length protects the password; slow hashing protects the database.',
          ],
          example: {
            title: 'Worked example: how long does guessing take?',
            steps: [
              'A 12-character lowercase password has 26^12 = 9.5 × 10^16 possible values, or about 56 bits of entropy.',
              'At one billion guesses per second, an offline attacker using a fast hash needs about 4.8 × 10^7 seconds on average for half the space. That is about 552 days.',
              'A 16-character password from 94 printable characters has 94^16 = 3.7 × 10^31 values, or about 105 bits. At the same rate, half the space takes about 5.9 × 10^14 years.',
              'Slow hashing changes the rate, not the arithmetic. At 10,000 guesses per second instead of a billion, every figure above grows by a factor of 100,000.',
            ],
            result:
              'Twelve lowercase characters fall to a fast offline attack in about 18 months. Sixteen characters from the full printable set push the same attack past the age of the universe, which is why length matters most.',
          },
        },
        {
          heading: 'Why uniqueness beats complexity',
          paragraphs: [
            'Credential stuffing takes leaked username and password pairs and replays them across other services. It works because people reuse passwords. A single 16-character unique password per site removes that entire attack path, even if each individual password is not memorised.',
            'This is the practical argument for a password manager: it makes unique, high-entropy passwords the easy option. The master password deserves the most care, because it is the one secret a person actually has to remember. A long passphrase of five or six random words is both memorable and strong.',
          ],
        },
        {
          heading: 'What to do about existing accounts',
          paragraphs: [
            'Start with email, banking and anything holding payment details, then work outward. Replace reused passwords with generated ones, enable two-factor authentication, and store recovery codes somewhere separate from the password manager.',
            'Check whether your accounts appear in known breaches and rotate those credentials first. A password that has appeared in a public breach should be treated as compromised regardless of how strong it looks.',
          ],
        },
      ],
      takeaway:
        'Aim for 16 or more random characters, unique per site, stored in a manager. Length and uniqueness do the work; slow server-side hashing limits the damage when a database leaks.',
      sources: [
        {
          label: 'NIST SP 800-63B-4, Digital Identity Guidelines: Authentication and Lifecycle Management',
          url: 'https://pages.nist.gov/800-63-4/sp800-63b.html',
          note: 'Current US guidance on passwords: length and blocklists over composition rules, and limits on online guessing.',
        },
        {
          label: 'OWASP Password Storage Cheat Sheet',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html',
          note: 'Why slow, salted hashes matter when the database leaks.',
        },
        {
          label: 'OWASP Credential Stuffing Prevention Cheat Sheet',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html',
          note: 'How reused passwords turn one breach into many account takeovers.',
        },
        {
          label: 'NIST SP 800-132, Recommendation for Password-Based Key Derivation',
          url: 'https://csrc.nist.gov/pubs/sp/800/132/final',
          note: 'Password-based key derivation and salting.',
        },
      ],
      relatedGuides: ['password-hashing-guide', 'aes-256-gcm-explained', 'identify-an-unknown-hash'],
    },
  },

  'checksum-generator': {
    seoTitle: 'CRC-32 Checksum Calculator: CRC-16 & Adler-32',
    metaDescription:
      'Compute CRC-32, CRC-16/CCITT-FALSE and Adler-32 checksums for text or files. Decimal and hex output, matching the checksums used by ZIP, PNG and zlib.',
    keywords: [
      'crc32 calculator',
      'crc32 online',
      'crc16 checksum',
      'adler32',
      'checksum generator',
      'file checksum tool',
      'zip crc32',
      'png crc',
    ],
    sections: [
      {
        heading: 'Checksums catch accidents, not attacks',
        paragraphs: [
          'A checksum is a short value derived from data so that corruption becomes visible. CRC-32 detects every single-bit error, every two-bit error within a reasonable window, and all burst errors up to 32 bits, which is why it appears in ZIP archives, PNG chunks, Ethernet frames and countless binary protocols.',
          'A CRC is linear and has no secret, so an attacker can easily craft data with a chosen checksum. If you need to prove that data was not deliberately modified, use SHA-256 or an HMAC. Checksums are for transmission errors, bad sectors and truncated downloads.',
        ],
      },
      {
        heading: 'Which variant am I looking at?',
        paragraphs: [
          'CRC parameters vary: polynomial, initial value, input and output reflection, and final XOR. The same polynomial with different parameters produces different results, which is why a CRC-32 from one library may not match another. CRC-32/ISO-HDLC, the variant used by ZIP and PNG, is the default most people mean.',
          'CRC-16/CCITT-FALSE uses the 0x1021 polynomial with an initial value of 0xFFFF. Serial protocols and radio standards use several other CRC-16 variants, so always check the parameter set before comparing values.',
        ],
      },
      {
        heading: 'Adler-32 and why zlib uses it',
        paragraphs: [
          'Adler-32 is simpler and faster than CRC-32 but detects errors less reliably, especially for short inputs. zlib uses it for its own stream wrapper while still applying CRC-32 inside ZIP entries, so seeing both values for the same file is normal.',
          'For a quick integrity check of a download, prefer the SHA-256 published by the vendor. Use CRC-32 when a format or device asks for it specifically, or when you are debugging a protocol that carries one.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I use CRC-32 instead of SHA-256?',
        a: 'No. CRC-32 is designed for accidental errors and can be forged trivially. Use SHA-256 or HMAC when integrity must resist a deliberate change.',
      },
      {
        q: 'Why does my CRC-32 value have a different case or width?',
        a: 'CRC-32 is a 32-bit number. Some tools print it as eight lowercase hex characters, others as ten decimal digits. Convert between them before comparing.',
      },
      {
        q: 'Does the checksum change if I rename the file?',
        a: 'No. The checksum covers the file contents only. Renaming or moving a file leaves its checksum unchanged, while editing a single byte changes it.',
      },
      {
        q: 'Is CRC-32 the same in every language?',
        a: 'Only if the parameters match. Python zlib.crc32, Java CRC32 and the ZIP specification all use CRC-32/ISO-HDLC, but other libraries may default to a different variant.',
      },
    ],
    guide: {
      slug: 'crc32-vs-sha256',
      title: 'CRC-32 vs SHA-256: which integrity check do you need?',
      seoTitle: 'CRC-32 vs SHA-256: Which Integrity Check to Use',
      description:
        'Speed, error-detection strength and forgery resistance compared, with guidance on when a checksum is enough and when you need a cryptographic hash.',
      keywords: [
        'crc32 vs sha256',
        'checksum vs hash',
        'data integrity check',
        'crc32 collision',
        'file verification',
      ],
      datePublished: '2026-11-24',
      dateModified: '2026-12-24',
      readMinutes: 7,
      intro:
        'Both CRC-32 and SHA-256 produce a short fingerprint of a file, so they look interchangeable. They are not: one is built to catch noise, the other to resist an adversary, and the cost difference explains why both still exist.',
      sections: [
        {
          heading: 'Different jobs, different maths',
          paragraphs: [
            'CRC-32 treats the message as a polynomial over GF(2) and divides it by a fixed generator polynomial, keeping the remainder as the checksum. The operation is linear, which makes it extremely fast in hardware and easy to reason about for burst errors. Linearity is also its weakness: anyone who understands the polynomial can adjust the data to force a chosen checksum.',
            'SHA-256 applies a compression function with many rounds of nonlinear mixing. There is no known way to produce a chosen digest without brute force, and finding any two inputs with the same digest is infeasible. The price is CPU time and a longer output.',
          ],
          table: {
            caption: 'CRC-32 and SHA-256 side by side',
            columns: ['Property', 'CRC-32', 'SHA-256'],
            rows: [
              ['Output size', '32 bits (8 hex characters)', '256 bits (64 hex characters)'],
              ['Designed for', 'Accidental transmission and storage errors', 'Adversarial integrity and signatures'],
              ['Detects burst errors', 'Yes, up to 32 bits', 'Yes, with negligible collision chance'],
              ['Resists deliberate tampering', 'No; the checksum is linear and easy to forge', 'Yes; finding a chosen digest needs brute force'],
              ['Speed', 'Very fast, often in hardware', 'Fast, slower than CRC-32'],
              ['Secret key', 'None', 'None (use HMAC-SHA256 to authenticate)'],
            ],
          },
        },
        {
          heading: 'How much corruption each one catches',
          paragraphs: [
            'CRC-32 detects all single-bit errors, all double-bit errors within its span, all odd numbers of bit errors, and all bursts up to 32 bits. In practice it catches essentially every accidental corruption event that matters for storage and networking, at a false-positive rate around one in four billion for random damage.',
            'SHA-256 detects the same errors with an even lower collision probability, but the practical difference for accidental damage is small. The difference that matters is deliberate modification, where CRC-32 offers no protection at all.',
          ],
          example: {
            title: 'Worked example: checksum and hash for the same bytes',
            code: {
              label: 'Node.js',
              text: `const crypto = require('node:crypto')
const zlib = require('node:zlib')

const data = Buffer.from('123456789')
console.log(zlib.crc32(data).toString(16).padStart(8, '0'))
console.log(crypto.createHash('sha256').update(data).digest('hex'))`,
            },
            steps: [
              'For the bytes 123456789, CRC-32 is cbf43926, which is 3421780262 in decimal. This is the standard check value for CRC-32/ISO-HDLC.',
              'SHA-256 for the same nine bytes is 15e2b0d3c33891ebb0f1ef609ec419420c20e320ce94c65fbc8c3312448eb225.',
              'Change the last byte to 0, so the input becomes 123456780. CRC-32 becomes b2288182 and SHA-256 changes completely as well, which shows that both detect the edit.',
              'The difference is adversarial. An attacker can append chosen bytes to make CRC-32 return any value they want, but cannot do that for SHA-256.',
            ],
            result:
              'CRC-32 is eight hex characters and fast; SHA-256 is 64 hex characters and resists forgery. Use CRC-32 where a format requires it and SHA-256 for downloads and security.',
          },
        },
        {
          heading: 'Choosing in practice',
          paragraphs: [
            'Use CRC-32 inside a format that specifies it, such as ZIP, PNG or a binary protocol. Use SHA-256 for download verification, release artefacts, container images, backups and anything crossing a trust boundary. Use HMAC-SHA256 when the receiver must also know who produced the data.',
            'It is normal to see both in one pipeline: a ZIP file has per-entry CRCs, and the release page publishes a SHA-256 for the whole archive. Each is doing the job it was designed for.',
          ],
        },
      ],
      takeaway:
        'CRC-32 is a fast accident detector, SHA-256 is a security control. Publish SHA-256 for downloads and keep CRC-32 where a format or protocol requires it.',
      sources: [
        {
          label: 'FIPS 180-4, Secure Hash Standard',
          url: 'https://csrc.nist.gov/pubs/fips/180-4/upd1/final',
          note: 'Defines SHA-256.',
        },
        {
          label: 'RFC 1950, ZLIB Compressed Data Format Specification',
          url: 'https://www.rfc-editor.org/rfc/rfc1950',
          note: 'Specifies Adler-32 for zlib streams.',
        },
        {
          label: 'RFC 1952, GZIP File Format Specification',
          url: 'https://www.rfc-editor.org/rfc/rfc1952',
          note: 'Uses CRC-32 for the checksum in the gzip trailer.',
        },
        {
          label: 'W3C PNG Specification (Third Edition)',
          url: 'https://www.w3.org/TR/png-3/',
          note: 'Uses CRC-32 on every PNG chunk, with the same parameters as ZIP.',
        },
      ],
      relatedGuides: ['sha-256-vs-sha-1', 'hmac-vs-plain-hash', 'base64-is-not-encryption'],
    },
  },

  'key-derivation': {
    seoTitle: 'PBKDF2 & HKDF Key Derivation Tool: Free Online',
    metaDescription:
      'Derive cryptographic keys from a passphrase with PBKDF2 or expand key material with HKDF. Choose hash, salt, iterations and output length, then copy the key.',
    keywords: [
      'pbkdf2 online',
      'hkdf tool',
      'key derivation function',
      'derive key from password',
      'pbkdf2 iterations',
      'hkdf expand',
      'salt generator',
      'kdf calculator',
    ],
    sections: [
      {
        heading: 'PBKDF2 deliberately wastes time',
        paragraphs: [
          'PBKDF2 takes a passphrase, a salt and an iteration count and produces key material of any length. Its only defence against guessing is repetition: every candidate must go through the same thousands of rounds, so raising the count raises the attacker cost linearly while adding a fixed delay for legitimate use.',
          'The salt prevents precomputation and stops identical passphrases from producing identical keys. OWASP guidance for PBKDF2-HMAC-SHA256 starts at 600,000 iterations, and the right answer is the highest count your hardware can tolerate without hurting the login experience.',
        ],
      },
      {
        heading: 'HKDF is not a password hash',
        paragraphs: [
          'HKDF assumes the input already has high entropy, such as a Diffie-Hellman shared secret or a random master key. It extracts a uniform key with a salt and then expands it into as many independent keys as you need. There is no iteration count because there is nothing to slow down.',
          'Using HKDF on a human passphrase is a common mistake. It will run quickly and produce a key, but an attacker can test guesses just as quickly. Use PBKDF2 or Argon2 for passwords and reserve HKDF for turning existing key material into purpose-specific keys.',
        ],
      },
      {
        heading: 'Domain separation and output length',
        paragraphs: [
          'When one master key protects several things, derive a separate subkey per purpose with distinct context strings such as encryption, authentication or a record identifier. That way a compromise or misuse of one subkey does not automatically expose the others, and a ciphertext cannot be replayed into a different context.',
          'Match the output length to the algorithm that will consume it: 32 bytes for AES-256 or HMAC-SHA256, 16 bytes for AES-128. Longer output is not stronger; it just gets truncated by the consumer.',
        ],
      },
    ],
    faq: [
      {
        q: 'How many PBKDF2 iterations should I use?',
        a: 'For PBKDF2-HMAC-SHA256, 600,000 is a reasonable 2026 baseline for password storage. For a browser-derived encryption key, 200,000 to 300,000 keeps the delay under a second on typical hardware.',
      },
      {
        q: 'Is HKDF safe for passwords?',
        a: 'No. HKDF is fast by design and provides no work factor. Use PBKDF2, bcrypt, scrypt or Argon2id when the input is a human-chosen secret.',
      },
      {
        q: 'Does the salt need to be secret?',
        a: 'No, but it must be unique and stored with the derived value. A public random salt still prevents precomputed tables and cross-user comparisons.',
      },
      {
        q: 'Can I derive the same key twice?',
        a: 'Yes, if you use the same passphrase, salt, algorithm, iteration count and output length. Change any parameter and the output changes completely.',
      },
    ],
    guide: {
      slug: 'pbkdf2-vs-hkdf',
      title: 'PBKDF2 vs HKDF: two key derivation functions, two jobs',
      seoTitle: 'PBKDF2 vs HKDF: Two KDFs, Two Very Different Jobs',
      description:
        'When to slow a key down and when to expand existing key material, with iteration guidance, salt handling and domain separation advice.',
      keywords: [
        'pbkdf2 vs hkdf',
        'key derivation function',
        'hkdf extract expand',
        'pbkdf2 iterations 2026',
        'derive encryption key',
      ],
      datePublished: '2026-11-25',
      dateModified: '2026-12-24',
      readMinutes: 8,
      intro:
        'Both algorithms turn some input into a cryptographic key, and both are called KDFs, which causes endless confusion. The difference is the threat model: one assumes the input is weak and adds work, the other assumes the input is strong and adds structure.',
      sections: [
        {
          heading: 'What each function assumes about its input',
          paragraphs: [
            'PBKDF2 assumes a password. It applies an HMAC repeatedly, combining the password with a salt and a block index, so each guess costs the attacker the full iteration count. The output is uniform enough for AES or HMAC, and the algorithm is supported essentially everywhere.',
            'HKDF assumes a secret with full entropy, such as a 32-byte random value or an ECDH shared secret. Extract hashes the input with a salt into a pseudorandom key, and Expand stretches that key with a counter and context string into multiple outputs. It is fast because there is nothing to brute force.',
          ],
          table: {
            caption: 'PBKDF2, HKDF and Argon2id compared',
            columns: ['Property', 'PBKDF2', 'HKDF', 'Argon2id'],
            rows: [
              ['Assumes input is', 'A human password', 'A random key or shared secret', 'A human password'],
              ['Work factor', 'Iteration count', 'None; fast by design', 'Time, memory and parallelism'],
              ['Salt', 'Required, random and stored', 'Optional extract salt', 'Required, random and stored'],
              ['Output', 'Any requested length', 'Any requested length', 'Any requested length'],
              ['Typical use', 'Password-based key derivation', 'Split one master key into subkeys', 'Password storage'],
            ],
          },
        },
        {
          heading: 'The mistake that keeps happening',
          paragraphs: [
            'Developers discover HKDF, like its clean API, and use it to turn a user passphrase into an encryption key. The result is a key that an attacker can test at billions of guesses per second, because HKDF adds no work factor. The cipher is strong and the key derivation is not, which is the same as having no encryption.',
            'The reverse mistake is using PBKDF2 to expand an already-random master key. It works, but it burns CPU for no security benefit and tempts teams to lower the iteration count until the benefit disappears entirely.',
          ],
        },
        {
          heading: 'Domain separation in practice',
          paragraphs: [
            'One master secret often needs to protect several things. Derive a subkey per purpose with a distinct info string in HKDF, for example "encrypt:v1" and "auth:v1". The outputs are independent, so a nonce or key misuse in one context cannot affect another.',
            'Store the parameters alongside the data. A ciphertext that does not record its KDF, iteration count, salt and context string cannot be decrypted reliably a year later, and guessing is not a migration strategy.',
          ],
          example: {
            title: 'Worked example: one password key and two HKDF subkeys',
            code: {
              label: 'Node.js',
              text: `const crypto = require('node:crypto')

const password = 'password'
const salt16 = Buffer.from('000102030405060708090a0b0c0d0e0f', 'hex')
const pbkdf2 = crypto.pbkdf2Sync(password, salt16, 4096, 32, 'sha256')
console.log('pbkdf2', pbkdf2.toString('hex'))

const ikm = Buffer.from('0b'.repeat(22), 'hex')
const salt13 = Buffer.from('000102030405060708090a0b0c', 'hex')
for (const info of ['encrypt:v1', 'auth:v1']) {
  const key = Buffer.from(crypto.hkdfSync('sha256', ikm, salt13, Buffer.from(info), 32))
  console.log(info, key.toString('hex'))
}`,
            },
            steps: [
              'PBKDF2-HMAC-SHA256 with the password password, a 16-byte salt and 4,096 iterations gives 91700e3c494e10071700866601efd486e43765fa8b42b9a129203386a5ca509b. Raising the count to 600,000 changes the same output to 3bc37118e625093e9b79ed08930ea7af7389591233fdd92dddf369371e60dbc0.',
              'HKDF-SHA256 takes a high-entropy input of 22 bytes (0b repeated) and a 13-byte salt. The info string encrypt:v1 produces 1bb07c9c8911631f95415b6ee54176b5579f389390931ccd6274200596f28a7d.',
              'Changing only the info string to auth:v1 produces 7adc53cc37a7a30c4c289a813b4441ff70dea69eecd4c17ed3dbe4e08d9a3d5d. The two keys are independent.',
              'RFC 5869 Test Case 1 uses the same input and salt with a different info value, and expects the 42-byte output 3cb25f25faacd57a90434f64d0362f2a2d2d0a90cf1a5a4c5db02d56ecc4c5bf34007208d5b887185865. Use it to check an implementation.',
            ],
            result:
              'PBKDF2 turns a weak password into a key slowly; HKDF turns one strong key into several labelled keys instantly. Use each for the input it was designed for.',
          },
        },
        {
          heading: 'What to reach for instead',
          paragraphs: [
            'For password storage, Argon2id is the current recommendation because it is memory-hard and resists GPU and ASIC attacks far better than PBKDF2. scrypt is a reasonable alternative where Argon2 is unavailable, and bcrypt remains acceptable for legacy systems.',
            'For deriving encryption keys from passwords in a browser, PBKDF2 with a high iteration count is the pragmatic choice because Web Crypto implements it natively. Pair it with AES-GCM and a fresh salt per message.',
          ],
        },
      ],
      takeaway:
        'PBKDF2 slows down guessing against weak secrets; HKDF structures strong secrets into multiple keys. Never use HKDF on a password, and always store the parameters with the ciphertext.',
      sources: [
        {
          label: 'RFC 8018, PKCS #5: Password-Based Cryptography Specification Version 2.1',
          url: 'https://www.rfc-editor.org/rfc/rfc8018',
          note: 'Defines PBKDF2 and its parameters.',
        },
        {
          label: 'RFC 5869, HMAC-based Extract-and-Expand Key Derivation Function (HKDF)',
          url: 'https://www.rfc-editor.org/rfc/rfc5869',
          note: 'Defines HKDF Extract and Expand, with test vectors.',
        },
        {
          label: 'NIST SP 800-132, Recommendation for Password-Based Key Derivation',
          url: 'https://csrc.nist.gov/pubs/sp/800/132/final',
          note: 'Password-based key derivation with PBKDF2, salts and iteration counts.',
        },
        {
          label: 'OWASP Password Storage Cheat Sheet',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html',
          note: 'Work factors for PBKDF2 and Argon2id.',
        },
      ],
      relatedGuides: ['password-hashing-guide', 'aes-256-gcm-explained', 'password-entropy-guide'],
    },
  },
}
