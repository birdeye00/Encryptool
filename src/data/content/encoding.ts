import type { ToolContent } from '../content-types'

export const encodingContent: Record<string, ToolContent> = {
  base64: {
    seoTitle: 'Base64 Encoder & Decoder Online: Base64URL',
    metaDescription:
      'Encode text to Base64 or Base64URL and decode it back with full UTF-8 support. Handles data URIs, padding and line breaks. Fast, free and entirely client-side.',
    keywords: [
      'base64 encoder',
      'base64 decoder',
      'base64url',
      'encode base64 online',
      'decode base64 string',
      'base64 to text',
      'utf8 base64',
      'data uri base64',
    ],
    sections: [
      {
        heading: 'What Base64 is actually for',
        paragraphs: [
          'Base64 maps every three bytes of input onto four printable ASCII characters, so binary data can travel through channels that only accept text. It shows up in email attachments, JSON payloads, data URIs, HTTP Basic authentication and JWT segments. The encoding adds about 33 percent size, but it never loses information.',
          'This tool encodes and decodes UTF-8 correctly, so accented characters, emoji and CJK text survive the round trip. A naive implementation that treats strings as Latin-1 mangles all of them, which is the most common Base64 bug in production code.',
        ],
      },
      {
        heading: 'Standard Base64 versus Base64URL',
        paragraphs: [
          'Standard Base64 uses plus and slash, which have meaning inside URLs and filenames. Base64URL replaces them with minus and underscore and usually drops the trailing equals padding. JWT segments are Base64URL, so decoding a token with a standard decoder may fail on the first character that differs.',
          'Use Base64URL for anything that will appear in a URL, a cookie name or a filename. Use standard Base64 for MIME, data URIs and APIs that explicitly require it. The decoded bytes are identical; only the alphabet changes.',
        ],
      },
      {
        heading: 'Decoding data URIs and odd input',
        paragraphs: [
          'A data URI wraps the payload as data:image/png;base64, followed by the encoded bytes. Paste the whole URI and the decoder strips the prefix, or paste only the payload if you already removed it. Whitespace and line breaks from wrapped email bodies are ignored, so a payload copied across several lines still decodes.',
          'If decoding fails, the cause is usually missing padding, a URL-safe character in a standard decoder, or a string that was never Base64 to begin with. Base64 output always has a length that is a multiple of four before padding is removed.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is Base64 encryption?',
        a: 'No. Base64 is a reversible encoding with no key, so anyone can decode it. Use AES-GCM or another real cipher when the data must stay confidential.',
      },
      {
        q: 'Why does my Base64 string not decode?',
        a: 'Check for URL-safe characters, missing padding, or a data URI prefix that was not removed. Also confirm the string contains only Base64 alphabet characters and whitespace.',
      },
      {
        q: 'Does Base64 increase file size?',
        a: 'Yes, by roughly one third. Four characters carry three bytes, so a 3 MB file becomes about 4 MB when encoded.',
      },
      {
        q: 'Can I encode binary files here?',
        a: 'The input is text, so it is best for strings, JSON and small payloads. For binary files, use a command-line tool such as base64 or a dedicated file encoder.',
      },
    ],
    guide: {
      slug: 'base64-is-not-encryption',
      title: 'Base64 is not encryption: what it does and does not protect',
      seoTitle: 'Base64 Is Not Encryption: What It Does and Does Not Do',
      description:
        'Why encoded data is readable by anyone, where Base64 genuinely helps, and how to tell encoding, hashing and encryption apart in code review.',
      keywords: [
        'base64 is not encryption',
        'base64 vs encryption',
        'what is base64',
        'base64 security',
        'encoding vs hashing',
      ],
      datePublished: '2026-11-26',
      dateModified: '2026-12-24',
      readMinutes: 7,
      intro:
        'Every few months a leaked configuration file makes the news with credentials stored as Base64, as if the encoding were protection. It is not. Understanding the three transformations (encoding, hashing and encryption) prevents a whole class of avoidable incidents.',
      sections: [
        {
          heading: 'Encoding changes representation, not access',
          paragraphs: [
            'Base64 exists because some channels are text-only. It takes arbitrary bytes and expresses them with 64 safe characters. There is no key, no secret and no computational cost to reverse it: any decoder, including this page, reproduces the original bytes instantly.',
            'The same is true of URL encoding, HTML entities and hex. These are formatting conventions that make data safe to transport, not controls that make it unreadable. Treating them as obfuscation is security theatre.',
          ],
          table: {
            caption: 'Encoding, hashing and encryption compared',
            columns: ['Method', 'Reversible', 'Needs a key', 'What it is for'],
            rows: [
              ['Base64', 'Yes, by anyone', 'No', 'Carrying bytes through text channels'],
              ['Hex', 'Yes, by anyone', 'No', 'Readable byte dumps and checksums'],
              ['URL encoding', 'Yes, by anyone', 'No', 'Keeping reserved characters inside URLs'],
              ['SHA-256', 'No', 'No', 'Integrity checks and fingerprints'],
              ['AES-256-GCM', 'Yes, with the key', 'Yes', 'Confidentiality and tamper detection'],
              ['HMAC-SHA256', 'No', 'Yes, shared secret', 'Proving who produced a message'],
            ],
          },
        },
        {
          heading: 'Hashing is one-way, encryption is reversible',
          paragraphs: [
            'A hash maps any input to a fixed-size digest and cannot be inverted. It is the right tool for integrity checks and password verification, provided a slow algorithm and a salt are used for passwords. A hash does not let you recover the original data, so it cannot be used to store something you need to read later.',
            'Encryption transforms plaintext into ciphertext using a key, and the same key (or its pair) turns it back. AES-GCM for data at rest and TLS for data in transit are the two you will use most. Without key management, encryption is only as strong as the place the key is stored.',
          ],
        },
        {
          heading: 'Spotting the mistake in review',
          paragraphs: [
            'A Base64 value next to a field named password, secret or token is a red flag. Decode it and see what is inside. If it decodes to a credential, the file needs a secrets manager, not a different encoding.',
            'The other common mistake is double encoding: a value is Base64 encoded, then JSON-escaped, then URL-encoded, and a downstream system fails to unwind all three. Decode one layer at a time and check the output at each step. That is exactly what this tool is useful for.',
          ],
          example: {
            title: 'Worked example: Base64 hides nothing',
            code: {
              label: 'Shell',
              text: `printf 'user:pass' | base64
printf 'dXNlcjpwYXNz' | base64 -d`,
            },
            steps: [
              'Base64-encoding the text user:pass produces dXNlcjpwYXNz. It is 12 characters for 9 bytes, because every 3 bytes become 4 characters.',
              'Any decoder turns dXNlcjpwYXNz back into user:pass with no key, no password and no delay.',
              'Compare with a one-way hash. SHA-256 of hello is 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824, which cannot be decoded back to hello.',
              'If a configuration file contains a Base64 value beside a field named password or token, decode it. The correct fix is a secrets manager or encryption, not a different encoding.',
            ],
            result:
              'If anyone with the file can reverse it in one command, it is encoding. Base64 is transport, not protection.',
          },
        },
      ],
      takeaway:
        'Base64 makes data transportable, not secret. Use hashing for integrity, encryption for confidentiality, and a secrets manager for credentials.',
      sources: [
        {
          label: 'RFC 4648, The Base16, Base32, and Base64 Data Encodings',
          url: 'https://www.rfc-editor.org/rfc/rfc4648',
          note: 'Defines Base64, its alphabet, padding and line-length rules.',
        },
        {
          label: 'OWASP Secrets Management Cheat Sheet',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html',
          note: 'Why secrets belong in a store, not encoded in configuration files.',
        },
        {
          label: 'OWASP Cryptographic Storage Cheat Sheet',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html',
          note: 'Choosing encryption and hashing for stored data.',
        },
        {
          label: 'FIPS 197, Advanced Encryption Standard (AES)',
          url: 'https://csrc.nist.gov/pubs/fips/197/final',
          note: 'Defines AES, the reversible cipher that actually needs a key.',
        },
      ],
      relatedGuides: ['url-encoding-explained', 'jwt-structure-and-verification', 'sha-256-vs-sha-1'],
    },
  },

  'url-encoder': {
    seoTitle: 'URL Encoder & Decoder: Percent Encoding Tool',
    metaDescription:
      'Percent-encode or decode URLs, query strings and path segments. Switch between component and full-URL modes, handle plus signs and Unicode safely.',
    keywords: [
      'url encoder',
      'url decoder',
      'percent encoding',
      'encode query string',
      'decode url online',
      'encodeuricomponent',
      'url escape',
      'special characters in url',
    ],
    sections: [
      {
        heading: 'Component mode versus full-URL mode',
        paragraphs: [
          'A URL is not one string; it is a structure of scheme, authority, path, query and fragment. Encoding a whole URL with a component encoder escapes the separators and destroys that structure. Component mode is for a single parameter value, while full-URL mode preserves the reserved characters that give the URL its meaning.',
          'If you are building a link in code, encode each parameter value with encodeURIComponent and join them with ampersands. If you are cleaning up a URL that already exists and contains a space or an accented character, use the full-URL mode so the slashes and question marks survive.',
        ],
      },
      {
        heading: 'Spaces, plus signs and form data',
        paragraphs: [
          'There are two conventions for a space in a query string. Percent encoding writes %20, while HTML form encoding writes a plus sign. Both are valid in different contexts, and confusing them is why a search for "c++ tutorial" sometimes arrives as "c   tutorial".',
          'Use the plus-to-space option when you are decoding an application/x-www-form-urlencoded body. Do not use it for a path segment, where a literal plus means a plus.',
        ],
      },
      {
        heading: 'Unicode and reserved characters',
        paragraphs: [
          'Non-ASCII characters are encoded as their UTF-8 bytes, so an e with an accent becomes two percent escapes and an emoji becomes four. Decoding reverses that only if the bytes are valid UTF-8, which is why decoding old Latin-1 URLs can produce replacement characters.',
          'Reserved characters such as &, =, ?, # and / must be escaped inside a value or they will be read as structure. Unreserved characters such as letters, digits, hyphen, underscore, dot and tilde never need escaping and should be left alone for readability.',
        ],
      },
    ],
    faq: [
      {
        q: 'Why does my URL break after encoding?',
        a: 'You probably used component encoding on a full URL, which escaped the separators. Use full-URL mode, or encode only the parameter values and rebuild the link.',
      },
      {
        q: 'What is the difference between %20 and +?',
        a: 'Both can represent a space in a query string, but + is only meaningful in form-encoded data. Use %20 when in doubt; it is valid everywhere.',
      },
      {
        q: 'Should I encode a URL twice?',
        a: 'Only if a downstream system expects an already encoded value inside another encoded value. Double encoding is a common source of broken redirects, so decode step by step and test the final request.',
      },
      {
        q: 'Does this tool send my URL anywhere?',
        a: 'No. Encoding and decoding happen in the page with the native JavaScript functions, so tokens in query strings are not transmitted.',
      },
    ],
    guide: {
      slug: 'url-encoding-explained',
      title: 'URL encoding explained: reserved characters and real bugs',
      seoTitle: 'URL Encoding Explained: Reserved Characters & Real Bugs',
      description:
        'How percent encoding works, why reserved characters matter, and the encoding mistakes that cause broken links, duplicate pages and injection bugs.',
      keywords: [
        'url encoding explained',
        'percent encoding',
        'encodeURIComponent vs encodeURI',
        'reserved characters url',
        'query string encoding',
      ],
      datePublished: '2026-11-27',
      dateModified: '2026-12-24',
      readMinutes: 7,
      intro:
        'Percent encoding looks trivial until a plus sign turns into a space and a search query returns the wrong page. The rules are small, but the failure modes are surprisingly common in web applications.',
      sections: [
        {
          heading: 'The two character classes',
          paragraphs: [
            'RFC 3986 divides characters into unreserved and reserved. Unreserved characters (letters, digits, hyphen, period, underscore and tilde) mean exactly themselves. Reserved characters such as colon, slash, question mark, hash, brackets, at sign, ampersand and equals carry structural meaning and must be percent-encoded when they appear inside a value.',
            'Percent encoding represents a byte as a percent sign followed by two hexadecimal digits. UTF-8 text is encoded byte by byte, so multi-byte characters produce several escapes. That is why decoding with the wrong character set corrupts text instead of failing loudly.',
          ],
        },
        {
          heading: 'encodeURI versus encodeURIComponent',
          paragraphs: [
            'In JavaScript, encodeURI escapes a complete URL and leaves structural characters intact. encodeURIComponent escapes everything except unreserved characters, which makes it correct for a single value. Swapping them produces either a broken URL or an injection risk.',
            'The same distinction exists in every language: Python quote with a safe set, Java URLEncoder which follows form rules and turns spaces into plus signs, and PHP rawurlencode versus urlencode. Know which one your framework uses before you concatenate a query string by hand.',
          ],
          table: {
            caption: 'How JavaScript encodes a single character in each mode',
            columns: ['Character', 'encodeURI', 'encodeURIComponent'],
            rows: [
              ['space', '%20', '%20'],
              ['&', '&', '%26'],
              ['/', '/', '%2F'],
              ['=', '=', '%3D'],
              ['#', '#', '%23'],
              ['?', '?', '%3F'],
              ['+', '+', '%2B'],
              ['é', '%C3%A9', '%C3%A9'],
            ],
          },
          example: {
            title: 'Worked example: encode a search for c++ tutorial',
            code: {
              label: 'JavaScript',
              text: `encodeURIComponent('c++ tutorial')
// 'c%2B%2B%20tutorial'

new URLSearchParams({ q: 'c++ tutorial' }).toString()
// 'q=c%2B%2B+tutorial'

encodeURI('c++ tutorial')
// 'c++%20tutorial'`,
            },
            steps: [
              'encodeURIComponent on c++ tutorial gives c%2B%2B%20tutorial. Every plus sign becomes %2B and the space becomes %20.',
              'URLSearchParams follows HTML form rules and writes the space as a plus sign, giving q=c%2B%2B+tutorial. A form decoder turns + back into a space and %2B back into a literal plus, so the value survives.',
              'The bug appears when a plus sign is left unescaped. encodeURI on c++ tutorial returns c++%20tutorial. A form decoder reads the two plus signs as spaces and returns c  tutorial.',
              'Use encodeURIComponent for a single value, build links with URL and URLSearchParams, and decode exactly once.',
            ],
            result:
              'Both encoded forms work when they match the decoder. Mixing encodeURI output with form decoding turns c++ into c  .',
          },
        },
        {
          heading: 'Where encoding bugs become security bugs',
          paragraphs: [
            'If an attacker can inject an unencoded ampersand into a parameter, they may add a second parameter that the application trusts. If they can inject a hash or a question mark into a path, they may change routing. Parameter pollution and open redirects both start with missing encoding.',
            'The defence is to build URLs with a proper URL object and its searchParams API rather than string concatenation, then let the platform encode values. When you must decode, decode exactly once and validate the result against an allowlist.',
          ],
        },
        {
          heading: 'Debugging a mangled link',
          paragraphs: [
            'Decode one layer at a time. If the result still contains percent escapes, there was a second encoding pass. Check whether plus signs should be spaces, and confirm the fragment was not sent to the server, because browsers never transmit anything after the hash.',
            'Compare the encoding of a single parameter before and after it passes through your framework. Most bugs turn out to be a double encode or a form-encoded body treated as a query string.',
          ],
        },
      ],
      takeaway:
        'Encode values, not whole URLs, and do it once. Use encodeURIComponent for parameters, build links with URL objects, and treat unencoded user input as an injection risk.',
      sources: [
        {
          label: 'RFC 3986, Uniform Resource Identifier (URI): Generic Syntax',
          url: 'https://www.rfc-editor.org/rfc/rfc3986',
          note: 'Defines unreserved and reserved characters and percent encoding.',
        },
        {
          label: 'WHATWG URL Standard',
          url: 'https://url.spec.whatwg.org/',
          note: 'How browsers parse and serialise URLs, including query strings.',
        },
        {
          label: 'WHATWG HTML Standard: URL-encoded form data',
          url: 'https://html.spec.whatwg.org/multipage/form-control-infrastructure.html',
          note: 'Defines application/x-www-form-urlencoded, where plus represents a space.',
        },
        {
          label: 'OWASP Input Validation Cheat Sheet',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html',
          note: 'Allowlist validation and canonicalisation of user input.',
        },
      ],
      relatedGuides: ['base64-is-not-encryption', 'json-validation-guide', 'sha-256-vs-sha-1'],
    },
  },

  'json-formatter': {
    seoTitle: 'JSON Formatter & Validator: Pretty Print JSON',
    metaDescription:
      'Format, minify and validate JSON in your browser. Pretty-print with two, four or tab indentation, sort keys, and jump straight to syntax errors by line and column.',
    keywords: [
      'json formatter',
      'json validator',
      'pretty print json',
      'minify json',
      'json beautifier',
      'json lint online',
      'format json file',
      'json syntax error',
    ],
    sections: [
      {
        heading: 'Formatting without changing meaning',
        paragraphs: [
          'Whitespace is insignificant in JSON, so pretty-printing changes only readability. Two-space indentation is the most common convention, four spaces suit deeply nested configuration, and tabs match many editors. The parsed value is identical in every case, which is what makes formatting safe to apply to a file before review.',
          'Sorting keys recursively produces a stable order that makes diffs meaningful. Without it, two serialisers can emit the same object in different orders, and a version-control diff shows every line as changed even when the data did not.',
        ],
      },
      {
        heading: 'What the validator catches',
        paragraphs: [
          'The validator uses the native JSON parser, so it accepts exactly what JavaScript accepts and rejects everything else. Trailing commas, single quotes, unquoted keys, comments and NaN are all invalid, even though JavaScript object literals allow some of them.',
          'Error messages include a line and column. In a minified one-line document, that column is the only practical way to find the offending character, so paste the original text rather than a partially formatted fragment.',
        ],
      },
      {
        heading: 'Minify for transport, not for storage',
        paragraphs: [
          'Minifying removes insignificant whitespace and can cut a JSON payload by 10 to 30 percent, which matters for bandwidth-sensitive APIs and embedded devices. It makes the data unreadable for humans, so keep a formatted copy in source control and minify at build or send time.',
          'If the payload is large, remember that JSON.parse still has to load the whole document into memory. For multi-megabyte files, streaming parsers or a different format such as NDJSON are worth considering.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is my JSON uploaded to a server?',
        a: 'No. Parsing, formatting and minifying happen in the browser with JSON.parse and JSON.stringify. Sensitive payloads stay on your device.',
      },
      {
        q: 'Why is a trailing comma invalid?',
        a: 'The JSON specification does not allow a comma after the last member of an object or array. JavaScript object literals do allow it, which is why JSON5 and JSONC exist as separate formats.',
      },
      {
        q: 'Can this tool validate against a schema?',
        a: 'It validates syntax, not schema. To check required fields and types, use a JSON Schema validator in your test suite or CI pipeline.',
      },
      {
        q: 'Does formatting change number precision?',
        a: 'Formatting re-serialises the parsed value. Very large integers may lose precision because JavaScript numbers are IEEE 754 doubles, so avoid round-tripping identifiers above 2^53.',
      },
    ],
    guide: {
      slug: 'json-validation-guide',
      title: 'JSON validation: from syntax errors to schema checks',
      seoTitle: 'JSON Validation: Syntax Errors vs Schema Checks',
      description:
        'How to fix JSON syntax errors quickly, why valid JSON can still be wrong, and where schema validation belongs in a build pipeline.',
      keywords: [
        'json validation',
        'json syntax error',
        'json schema',
        'validate json online',
        'json best practices',
      ],
      datePublished: '2026-11-28',
      dateModified: '2026-12-24',
      readMinutes: 7,
      intro:
        'There are two different questions when JSON fails. Is this valid JSON, and is it the JSON my application expects? A formatter answers the first in milliseconds; a schema answers the second.',
      sections: [
        {
          heading: 'Syntax errors have a small, fixed set of causes',
          paragraphs: [
            'Almost every invalid document is one of five things: a trailing comma, a single-quoted string, an unquoted key, a comment, or a missing bracket. The parser stops at the first problem, so fix one error and validate again rather than hunting for all of them at once.',
            'Watch for invisible characters too. A byte-order mark at the start of a file, a non-breaking space pasted from a document, or smart quotes from a word processor all produce confusing errors. Re-typing the affected value in a plain editor usually resolves it.',
          ],
          table: {
            caption: 'Five JSON mistakes the parser rejects',
            columns: ['Mistake', 'Invalid JSON', 'Valid JSON'],
            rows: [
              ['Trailing comma', '{"a": 1,}', '{"a": 1}'],
              ['Single quotes', "{'a': 1}", '{"a": 1}'],
              ['Unquoted key', '{a: 1}', '{"a": 1}'],
              ['Comment', '{"a": 1 // note}', '{"a": 1}'],
              ['Special number', '{"a": NaN}', '{"a": null}'],
            ],
          },
        },
        {
          heading: 'Valid JSON can still be wrong',
          paragraphs: [
            'A document can parse cleanly and still break the consumer: a required field is missing, a number arrived as a string, or an array became an object after an API change. This is a schema problem, and no formatter will catch it.',
            'JSON Schema lets you describe types, required properties, formats and bounds, then validate payloads in tests or at the API boundary. Even a small schema catches a surprising number of integration bugs before they reach production.',
          ],
        },
        {
          heading: 'Practical hygiene',
          paragraphs: [
            'Store formatted JSON in version control so diffs are reviewable, and minify at the edge if size matters. Sort keys when serialising for comparison, and avoid round-tripping values you did not intend to transform.',
            'Be careful with numbers: JavaScript parses them as doubles, so large integer IDs can lose precision. If an API returns 64-bit identifiers, treat them as strings from the start rather than discovering the problem when a lookup fails.',
          ],
          example: {
            title: 'Worked example: valid JSON that still loses data',
            code: {
              label: 'JavaScript',
              text: `const text = '{"id": 9007199254740993}'
const data = JSON.parse(text)
console.log(data.id)
// 9007199254740992`,
            },
            steps: [
              'The document is valid JSON, so JSON.parse accepts it without error.',
              'The identifier 9007199254740993 is one more than the largest exact integer in a JavaScript number, 2^53 - 1 = 9007199254740991.',
              'Parsing and printing the value returns 9007199254740992. The last digit changed, silently.',
              'Change the input to {"id": "9007199254740993"} and keep it as a string. For a syntax check, {"a": 1,} fails at position 7 because of the trailing comma.',
            ],
            result:
              'A parser answers only whether the text is JSON. Send large identifiers as strings, and use a JSON Schema to check required fields and types.',
          },
        },
      ],
      takeaway:
        'Use a parser for syntax and a schema for structure. Format for review, minify for transport, and never round-trip 64-bit integers through a JavaScript number.',
      sources: [
        {
          label: 'RFC 8259, The JavaScript Object Notation (JSON) Data Interchange Format',
          url: 'https://www.rfc-editor.org/rfc/rfc8259',
          note: 'Defines JSON syntax and notes the interoperability limits of numbers.',
        },
        {
          label: 'RFC 7493, The I-JSON Message Format',
          url: 'https://www.rfc-editor.org/rfc/rfc7493',
          note: 'Interoperable JSON rules, including keeping integers inside the IEEE 754 range or sending them as strings.',
        },
        {
          label: 'JSON Schema 2020-12 Core Specification',
          url: 'https://json-schema.org/draft/2020-12/json-schema-core',
          note: 'The core specification behind the current JSON Schema drafts.',
        },
        {
          label: 'OWASP Input Validation Cheat Sheet',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html',
          note: 'Validate structure and type at the boundary; prefer allowlists.',
        },
      ],
      relatedGuides: ['url-encoding-explained', 'jwt-structure-and-verification', 'base64-is-not-encryption'],
    },
  },

  'jwt-decoder': {
    seoTitle: 'JWT Decoder: Inspect Header, Claims & Expiry',
    metaDescription:
      'Decode a JSON Web Token locally to read its header, claims, algorithm and expiry. Spot expired tokens and insecure algorithms without sending the token anywhere.',
    keywords: [
      'jwt decoder',
      'decode jwt online',
      'json web token',
      'jwt claims',
      'jwt expiry',
      'inspect bearer token',
      'jwt header',
      'jwt payload decoder',
    ],
    sections: [
      {
        heading: 'Anatomy of a JSON Web Token',
        paragraphs: [
          'A JWT is three Base64URL segments joined by dots. The header names the signing algorithm and key identifier, the payload carries claims such as subject, issuer, audience, issued-at and expiry, and the signature binds the first two segments to a key. Decoding reveals the first two segments; it says nothing about whether the signature is valid.',
          'This matters because clients sometimes treat a decoded token as trusted. Anyone can create a token with any claims. Trust comes only from verifying the signature against a known key and checking the issuer, audience and expiry.',
        ],
      },
      {
        heading: 'Claims worth checking first',
        paragraphs: [
          'Expiry is the claim people look for, but it is not the only one that matters. The issuer identifies who minted the token, the audience says which service it is for, and the not-before claim rejects tokens used too early. A token with the right signature but the wrong audience should be rejected by your API.',
          'Custom claims often carry roles, scopes or tenant identifiers. Those are convenient but must be validated server-side; a role claim in a token the client can decode is still only trustworthy if the signature verifies.',
        ],
      },
      {
        heading: 'Algorithm pitfalls',
        paragraphs: [
          'The alg header tells the verifier which algorithm to use, which is dangerous if the verifier simply follows it. Historic attacks swapped RS256 for HS256 and signed with the public key as an HMAC secret, or set alg to none. Modern libraries pin the expected algorithm and reject anything else.',
          'Long expiry windows and missing revocation are the other common weaknesses. Short-lived access tokens with refresh tokens limit the damage from a stolen credential, and a key identifier in the header makes rotation practical.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does decoding verify the JWT?',
        a: 'No. Decoding only reads the header and payload. Verification requires the signing key and is done by your server or a library, never by reading the claims in a browser.',
      },
      {
        q: 'Is it safe to paste a production token here?',
        a: 'Decoding happens locally in the page, so the token is not transmitted. Still treat any token as a credential and avoid pasting long-lived ones into any tool you do not control.',
      },
      {
        q: 'Why does my token show as expired when the app still works?',
        a: 'The exp claim is a Unix timestamp in seconds. A clock skew between machines, or an app that refreshes tokens before expiry, can make a token look expired while the session remains valid.',
      },
      {
        q: 'What does alg none mean?',
        a: 'It means the token is unsigned. Any verifier that accepts it is trusting attacker-controlled data, which is a critical vulnerability. Reject unsigned tokens outright.',
      },
    ],
    guide: {
      slug: 'jwt-structure-and-verification',
      title: 'JWT structure and verification: what decoding misses',
      seoTitle: 'JWT Structure & Verification: What Decoding Misses',
      description:
        'A practical walk through JWT headers, claims and signatures, plus the verification rules that stop algorithm confusion and audience mistakes.',
      keywords: [
        'jwt structure',
        'jwt verification',
        'jwt claims explained',
        'jwt security best practices',
        'alg none attack',
      ],
      datePublished: '2026-11-29',
      dateModified: '2026-12-24',
      readMinutes: 9,
      intro:
        'JWTs are popular because they are compact and self-describing, which is also why they are frequently misused. The token is not a secret, and decoding it is not authentication. Understanding the three segments makes the correct verification rules obvious.',
      sections: [
        {
          heading: 'Header, payload, signature',
          paragraphs: [
            'The header is a small JSON object with the algorithm and optionally a key ID. The payload is a JSON object of claims, which are conventionally three letters: sub for subject, iss for issuer, aud for audience, exp for expiry, iat for issued-at. The signature is computed over the Base64URL header and payload joined by a dot.',
            'Both JSON segments are Base64URL encoded, not encrypted. Anyone holding the token can read the claims, which is why personal data should not be placed in a JWT unless it is acceptable for the holder and every intermediary to see it.',
          ],
          example: {
            title: 'Worked example: read and verify an HS256 token',
            prompt:
              'This sample token is signed with the test secret secret. Do not use a short secret like this in production.',
            code: {
              label: 'Sample token',
              text:
                'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0IiwiaXNzIjoiaHR0cHM6Ly9hdXRoLmV4YW1wbGUuY29tIiwiYXVkIjoiYXBpLmV4YW1wbGUuY29tIiwiaWF0IjoxNzg5OTk2NDAwLCJleHAiOjE3ODk5OTk5MDB9.LIGSf8tXVuUpmCUjp-m30NqmB5TZAhHrgaZ2A5iFQJY',
            },
            steps: [
              'Split the token at the two dots. The first segment decodes to {"alg":"HS256","typ":"JWT"} and the second to {"sub":"1234","iss":"https://auth.example.com","aud":"api.example.com","iat":1789996400,"exp":1789999900}.',
              'The signature is HMAC-SHA256 over the ASCII bytes of the first two segments joined by a dot, keyed with the shared secret. Base64URL encoding removes the trailing equals signs.',
              'Verify the signature with the real secret and a pinned algorithm. Decoding alone proves nothing: anyone can edit the payload and leave a stale signature in place.',
              'Check the claims. iss must equal your identity provider, aud must equal this API, and the current time must fall between iat and exp (1789999900 is 2026-09-21 14:11:40 UTC), with a clock-skew allowance of a minute or two.',
            ],
            result:
              'The signature for this sample is LIGSf8tXVuUpmCUjp-m30NqmB5TZAhHrgaZ2A5iFQJY. A token is trusted only when the signature, algorithm, issuer, audience and time window all pass.',
          },
        },
        {
          heading: 'The verification checklist',
          paragraphs: [
            'Verify the signature with a pinned algorithm and the expected key. Check the issuer matches your identity provider, the audience matches your service, and the current time falls between not-before and expiry with a small clock-skew allowance. Reject tokens that fail any one of these.',
            'If the token is used for authorization, re-check critical permissions against your own data rather than trusting a cached role claim indefinitely. Revocation is the weak point of stateless tokens, so keep lifetimes short and maintain a denylist for high-risk actions.',
          ],
          table: {
            caption: 'Checks that every JWT verifier must perform',
            columns: ['Check', 'What to verify', 'Risk if skipped'],
            rows: [
              ['Signature', 'Recompute with the pinned algorithm and trusted key', 'Forged tokens accepted'],
              ['Algorithm', 'Require the configured alg; ignore the header choice', 'alg none and RS256-to-HS256 confusion'],
              ['Issuer (iss)', 'Must equal your identity provider', 'Tokens from another issuer accepted'],
              ['Audience (aud)', 'Must equal this service', 'A token for another service is replayed here'],
              ['Time (exp, nbf)', 'Now is inside the window, with small clock skew', 'Expired or not-yet-valid tokens accepted'],
              ['Revocation', 'Denylist or short lifetime for high-risk actions', 'Logged-out tokens keep working'],
            ],
          },
        },
        {
          heading: 'Algorithm confusion and none',
          paragraphs: [
            'The classic attack exploits a verifier that reads alg from the header and uses the corresponding key. Switching RS256 to HS256 lets an attacker sign with the public key, which is public. Setting alg to none removes the signature entirely. Both are prevented by ignoring the header algorithm for selection and requiring the algorithm your configuration expects.',
            'Key identifiers are useful for rotation, but they must map to a trusted key set. Never fetch a key from a URL supplied by the token itself.',
          ],
        },
        {
          heading: 'Where to store a token in a browser',
          paragraphs: [
            'Local storage is readable by any script on the page, so a single cross-site scripting bug exposes every token. An HttpOnly, Secure, SameSite cookie is not readable by JavaScript and is the safer default for session tokens, provided you add CSRF protection where needed.',
            'Whatever the storage, keep access tokens short-lived. A refresh token in an HttpOnly cookie with rotation and reuse detection limits the blast radius of a leak far more effectively than a long-lived token in local storage.',
          ],
        },
      ],
      takeaway:
        'Decoding is reading, not trusting. Verify the signature with a pinned algorithm, check issuer, audience and expiry, keep tokens short-lived, and avoid storing them where scripts can read them.',
      sources: [
        {
          label: 'RFC 7519, JSON Web Token (JWT)',
          url: 'https://www.rfc-editor.org/rfc/rfc7519',
          note: 'Defines the claims set and the compact serialisation.',
        },
        {
          label: 'RFC 7515, JSON Web Signature (JWS)',
          url: 'https://www.rfc-editor.org/rfc/rfc7515',
          note: 'Defines the signature segments and the alg header.',
        },
        {
          label: 'RFC 8725, JSON Web Token Best Current Practices',
          url: 'https://www.rfc-editor.org/rfc/rfc8725',
          note: 'Covers algorithm confusion, alg none and claim validation.',
        },
        {
          label: 'OWASP JSON Web Token Cheat Sheet',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html',
          note: 'Practical verification mistakes and mitigations.',
        },
      ],
      relatedGuides: ['base64-is-not-encryption', 'hmac-vs-plain-hash', 'rsa-vs-ecdsa-keys'],
    },
  },
}
