import { Link } from 'react-router-dom'
import { AUTHOR, SITE_URL, useSeo } from '../lib/seo'
import { totalTools } from '../data/tools'
import { categories } from '../data/categories'

export function AboutPage() {
  useSeo({
    title: 'About Encryptool: Who Builds It & How Tools Are Verified',
    description:
      'Encryptool is built and maintained by Noman Chaudhary. Read why these browser-only cryptography tools exist, how they use the Web Crypto API, how test vectors verify them, and the update policy.',
    path: '/about',
    keywords: [
      'about encryptool',
      'who built encryptool',
      'encryptool author',
      'browser based cryptography tools',
      'web crypto api tools',
      'test vectors hash generator',
    ],
    jsonLd: {
      '@type': 'AboutPage',
      name: 'About Encryptool',
      url: `${SITE_URL}/about`,
      description: 'Who builds Encryptool, how its browser-based tools work and how they are verified.',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#author` },
      author: { '@id': `${SITE_URL}/#author` },
    },
  })

  return (
    <>
      <section className="page-head">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <span>About</span>
          </div>
          <h1 className="page-title">About Encryptool</h1>
          <p className="page-lede">
            A free toolbox of {totalTools} cryptography, encoding and developer tools, built, verified and
            maintained by one named person.
          </p>
          <div className="page-meta">
            <span className="badge badge-neutral">
              Reviewed by {AUTHOR.name}
            </span>
            <span className="badge badge-neutral">Last reviewed: 24 December 2026</span>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="prose-layout">
          <h2 id="author">Who builds Encryptool</h2>
          <p>
            Encryptool is designed, built and maintained by <strong>{AUTHOR.name}</strong>, founder and editor.
            Noman is a web developer with a long-standing interest in applied cryptography and developer
            security. The work covers the whole site: writing the tools, checking their output against
            published test vectors, writing the guides, and maintaining the pages. There is no anonymous team and
            no outsourced content. Every tool page and guide names the person who reviewed it and shows the
            date of that review.
          </p>

          <h2>Why Encryptool exists</h2>
          <p>
            Encryptool started from a simple frustration. Small security tasks, such as generating a SHA-256
            hash, encrypting a note with AES, checking a webhook signature or decoding a token, usually
            mean installing a package, reading a long command-line manual, or trusting a website covered in ads.
            Many online tools also ask you to paste the secret first and only later explain what happens to
            it. Secret keys, customer records and password hashes should not be pasted into a server you know
            nothing about. Encryptool exists to make the safe option the easy one: free, fast tools that need
            no account and keep every input on your own device.
          </p>

          <h2>How the tools work</h2>
          <p>
            Every tool runs as JavaScript inside your browser. There is no API that receives your text, your
            file or your passphrase, and no database that stores it. When a page loads, the browser downloads
            the site&apos;s code; after that, calculations happen on your device and the result appears on
            screen. Reloading or closing the page removes the input.
          </p>
          <p>
            Where the browser provides the algorithm, the tools call the built-in Web Crypto API: SHA-256,
            SHA-384, SHA-512, HMAC, PBKDF2, HKDF, AES-GCM, AES-CBC, RSA-OAEP, ECDSA and the secure random
            generator. Web Crypto does not include some older algorithms, so MD5, SHA-1, SHA-3 and bcrypt use
            small, open-source JavaScript libraries (<a href="https://github.com/paulmillr/noble-hashes">@noble/hashes</a>{' '}
            and <a href="https://github.com/dcodeIO/bcrypt.js">bcryptjs</a>) that run in the same page. The
            OpenSSL-compatible AES format is implemented in the page code with EVP_BytesToKey (SHA-256) and
            AES-256-CBC, so it matches the <code>openssl</code> command line. File tools read the selected file
            with the browser File API and never send it anywhere. You can check this yourself using the steps
            on the <Link to="/privacy">privacy page</Link>.
          </p>

          <h2>How correctness is verified</h2>
          <p>
            Correct output matters more than a polished interface. Each cryptography tool is checked against
            published known-answer test vectors from NIST and the IETF: FIPS 180-4 for SHA-1 and SHA-2, FIPS
            202 for SHA-3, RFC 1321 for MD5, RFC 4231 and RFC 2202 for HMAC, and RFC 4648 for Base64. The
            inputs and expected outputs used for these checks, with links to the standards, are published on
            the <Link to="/test-vectors">test vectors page</Link>. You can run the same checks in the linked
            tools in under a minute.
          </p>
          <p>
            AES is checked in two ways. The default Encryptool format is verified by encrypting and decrypting
            the same text or file in the browser. The OpenSSL-compatible output is checked in both directions
            against the OpenSSL 3.0.13 command-line tool, so data encrypted here decrypts with{' '}
            <code>openssl enc</code> and the reverse. Bcrypt uses a random salt, so its output differs each
            time by design; the hash format and the salt it embeds can be checked with standard bcrypt
            libraries.
          </p>

          <h2>Update policy</h2>
          <p>
            Every tool page and guide shows a <strong>Last reviewed</strong> date. That date changes when the
            page copy or the tool is checked and updated. Tools are reviewed when a browser or library update
            could change behaviour and on a regular schedule, and every release rebuilds the site and rechecks
            the test vectors. If a mistake is found, the page is corrected and the date is updated. No page is
            silently changed without a new review date.
          </p>

          <h2>What&apos;s included</h2>
          <p>
            Tools are grouped into{' '}
            {categories.map((category, index) => (
              <span key={category.id}>
                <Link to={`/tools/${category.id}`} style={{ color: 'var(--primary)', fontWeight: 600 }}>
                  {category.name}
                </Link>
                {index < categories.length - 1 ? ', ' : '.'}
              </span>
            ))}{' '}
            Browse them all on the <Link to="/tools">all tools</Link> page.
          </p>

          <h2>Contact and corrections</h2>
          <p>
            Encryptool does not publish an email address and does not run a contact form. The{' '}
            <Link to="/contact">contact page</Link> lists where to find answers, and the{' '}
            <Link to="/test-vectors">test vectors</Link> page shows the values used to verify the tools.
            Use of the site is covered by the <Link to="/terms">terms of service</Link> and the{' '}
            <Link to="/privacy">privacy policy</Link>.
          </p>
        </div>
      </div>
    </>
  )
}
