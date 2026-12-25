import { Link } from 'react-router-dom'
import { AUTHOR, articleSchema, breadcrumbSchema, useSeo } from '../lib/seo'

type Vector = {
  tool: string
  path: string
  algorithm: string
  input: string
  output: string
  source: string
  sourceUrl: string
}

const vectors: Vector[] = [
  {
    tool: 'Hash Generator',
    path: '/tools/cryptography/hash-generator',
    algorithm: 'MD5',
    input: 'abc',
    output: '900150983cd24fb0d6963f7d28e17f72',
    source: 'RFC 1321',
    sourceUrl: 'https://www.rfc-editor.org/rfc/rfc1321',
  },
  {
    tool: 'Hash Generator',
    path: '/tools/cryptography/hash-generator',
    algorithm: 'SHA-1',
    input: 'abc',
    output: 'a9993e364706816aba3e25717850c26c9cd0d89d',
    source: 'FIPS 180-4',
    sourceUrl: 'https://csrc.nist.gov/pubs/fips/180-4/upd1/final',
  },
  {
    tool: 'Hash Generator',
    path: '/tools/cryptography/hash-generator',
    algorithm: 'SHA-256',
    input: 'abc',
    output: 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
    source: 'FIPS 180-4',
    sourceUrl: 'https://csrc.nist.gov/pubs/fips/180-4/upd1/final',
  },
  {
    tool: 'Hash Generator',
    path: '/tools/cryptography/hash-generator',
    algorithm: 'SHA-512',
    input: 'abc',
    output:
      'ddaf35a193617abacc417349ae20413112e6fa4e89a97ea20a9eeee64b55d39a2192992a274fc1a836ba3c23a3feebbd454d4423643ce80e2a9ac94fa54ca49f',
    source: 'FIPS 180-4',
    sourceUrl: 'https://csrc.nist.gov/pubs/fips/180-4/upd1/final',
  },
  {
    tool: 'Hash Generator',
    path: '/tools/cryptography/hash-generator',
    algorithm: 'SHA3-256',
    input: 'abc',
    output: '3a985da74fe225b2045c172d6bd390bd855f086e3e9d525b46bfe24511431532',
    source: 'FIPS 202',
    sourceUrl: 'https://csrc.nist.gov/pubs/fips/202/final',
  },
  {
    tool: 'HMAC Generator',
    path: '/tools/cryptography/hmac-generator',
    algorithm: 'HMAC-SHA256',
    input: 'Key: Jefe, Message: what do ya want for nothing?',
    output: '5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843',
    source: 'RFC 4231, test case 2',
    sourceUrl: 'https://www.rfc-editor.org/rfc/rfc4231',
  },
  {
    tool: 'HMAC Generator',
    path: '/tools/cryptography/hmac-generator',
    algorithm: 'HMAC-SHA1',
    input: 'Key: Jefe, Message: what do ya want for nothing?',
    output: 'effcdf6ae5eb2fa2d27416d5f184df9c259a7c79',
    source: 'RFC 2202, test case 2',
    sourceUrl: 'https://www.rfc-editor.org/rfc/rfc2202',
  },
  {
    tool: 'Base64 Encoder / Decoder',
    path: '/tools/encoding/base64',
    algorithm: 'Base64',
    input: 'hello',
    output: 'aGVsbG8=',
    source: 'RFC 4648',
    sourceUrl: 'https://www.rfc-editor.org/rfc/rfc4648',
  },
  {
    tool: 'Checksum Generator',
    path: '/tools/cryptography/checksum-generator',
    algorithm: 'CRC-32',
    input: '123456789',
    output: 'CBF43926',
    source: 'CRC catalogue (CRC-32/ISO-HDLC)',
    sourceUrl: 'https://reveng.sourceforge.io/crc-catalogue/all.htm',
  },
]

export function TestVectorsPage() {
  useSeo({
    title: 'Test Vectors: How Encryptool Checks Correctness',
    description:
      'Known-answer test vectors for Encryptool tools: SHA-256, SHA-512, SHA-3, SHA-1, MD5, HMAC, Base64 and CRC-32 inputs and expected outputs, with links to the standards.',
    path: '/test-vectors',
    keywords: [
      'encryptool test vectors',
      'sha256 test vector',
      'hmac test vector rfc 4231',
      'md5 test vector',
      'sha3-256 test vector',
      'verify hash output',
    ],
    type: 'article',
    jsonLd: [
      articleSchema({
        title: 'Test vectors: how Encryptool checks correctness',
        description:
          'Known-answer test vectors used to verify Encryptool tools, with links to the source standards.',
        path: '/test-vectors',
        datePublished: '2026-12-24',
        keywords: ['test vectors', 'SHA-256', 'HMAC', 'MD5', 'SHA-3', 'verification'],
      }),
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Test vectors', path: '/test-vectors' },
      ]),
    ],
  })

  return (
    <>
      <section className="page-head">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <span>Test vectors</span>
          </div>
          <h1 className="page-title">Test vectors and correctness checks</h1>
          <p className="page-lede">
            Known inputs and their expected outputs. Run them in the linked tools to check that Encryptool
            gives the same answer as the standards.
          </p>
          <div className="page-meta">
            <span className="badge badge-neutral">Last reviewed: 24 December 2026</span>
            <span className="badge badge-neutral">By {AUTHOR.name}</span>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="prose-layout" style={{ maxWidth: 920 }}>
          <h2>How to run a check</h2>
          <p>
            Open the linked tool, select the algorithm in the table, type the input exactly as shown (no extra
            spaces and no newline), and compare the output with the expected value. Hex values are not
            case-sensitive, but every character must match. Each row links to the standard or catalogue where
            the vector comes from.
          </p>

          <div className="vector-scroll">
            <table className="vector-table">
              <thead>
                <tr>
                  <th>Tool and algorithm</th>
                  <th>Input</th>
                  <th>Expected output</th>
                  <th>Source</th>
                </tr>
              </thead>
              <tbody>
                {vectors.map((vector) => (
                  <tr key={`${vector.algorithm}-${vector.input}`}>
                    <td>
                      <Link to={vector.path}>{vector.tool}</Link>
                      <br />
                      <span className="vector-algo">{vector.algorithm}</span>
                    </td>
                    <td>
                      <code>{vector.input}</code>
                    </td>
                    <td>
                      <code className="vector-output">{vector.output}</code>
                    </td>
                    <td>
                      <a href={vector.sourceUrl} target="_blank" rel="noopener noreferrer">
                        {vector.source}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>AES and OpenSSL cross-checks</h2>
          <p>
            AES encryption uses a random salt and a random IV, so its output is different each time. Instead
            of a fixed vector, the OpenSSL-compatible format is checked in both directions against the{' '}
            <code>openssl</code> command-line tool (OpenSSL 3.0.13). To repeat the check yourself, encrypt a
            short phrase on the command line:
          </p>
          <pre className="code-block">
            <code>printf &apos;Encryptool test&apos; | openssl enc -aes-256-cbc -md sha256 -salt -pass pass:correct-horse -a</code>
          </pre>
          <p>
            Paste the Base64 output into the <Link to="/tools/cryptography/aes-encryption">AES tool</Link> with
            the OpenSSL-compatible format selected and the passphrase <code>correct-horse</code>. The result
            must be <code>Encryptool test</code>. For the reverse check, encrypt in the tool, copy the Base64
            output and run:
          </p>
          <pre className="code-block">
            <code>printf &apos;%s&apos; &apos;PASTE_BASE64&apos; | base64 -d | openssl enc -d -aes-256-cbc -md sha256 -pass pass:correct-horse</code>
          </pre>

          <h2>Building blocks</h2>
          <p>
            Where the browser supports an algorithm, Encryptool uses the Web Crypto API built into the
            browser. MD5, SHA-1, SHA-3 and bcrypt use the open-source{' '}
            <a href="https://github.com/paulmillr/noble-hashes">@noble/hashes</a> and{' '}
            <a href="https://github.com/dcodeIO/bcrypt.js">bcryptjs</a> libraries. The OpenSSL file format is
            documented in the <a href="https://docs.openssl.org/master/man1/openssl-enc/">OpenSSL enc manual</a>.
            Read more about the checks and the update policy on the <Link to="/about">about page</Link>.
          </p>
        </div>
      </div>
    </>
  )
}
