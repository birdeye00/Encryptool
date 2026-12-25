import { Link } from 'react-router-dom'
import { SITE_URL, useSeo } from '../lib/seo'

export function TermsPage() {
  useSeo({
    title: 'Terms of Service | Encryptool',
    description:
      'The terms for using Encryptool: free browser-based tools provided as-is, acceptable use, intellectual property, privacy and contact details.',
    path: '/terms',
    keywords: ['encryptool terms of service', 'free tools terms', 'website terms of use'],
    jsonLd: {
      '@type': 'WebPage',
      name: 'Terms of Service',
      url: `${SITE_URL}/terms`,
      description: 'Terms for using the free browser-based tools on Encryptool.',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      dateModified: '2026-12-24',
    },
  })

  return (
    <>
      <section className="page-head">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <span>Terms of Service</span>
          </div>
          <h1 className="page-title">Terms of service</h1>
          <p className="page-lede">Last updated: 24 December 2026</p>
        </div>
      </section>

      <div className="container">
        <div className="prose-layout">
          <h2>Acceptance of these terms</h2>
          <p>
            By using Encryptool at encryptool.online you agree to these terms. If you do not agree, please do
            not use the site. These terms apply to every visitor and to every tool on the site.
          </p>

          <h2>The tools are free and provided as-is</h2>
          <p>
            Encryptool offers free browser-based utilities for hashing, encryption, encoding, networking and
            generation. They are provided &quot;as is&quot; and without warranties of any kind, whether express
            or implied, including fitness for a particular purpose and accuracy. You are responsible for
            checking that a tool fits your use case before you rely on its output.
          </p>

          <h2>No professional advice</h2>
          <p>
            Explanations, guides and code snippets are for general education. They are not legal, security,
            compliance or professional advice. For production systems, follow your organisation&apos;s security
            policy and review code with your team.
          </p>

          <h2>Your responsibility for data and keys</h2>
          <p>
            Every tool runs in your browser and Encryptool keeps no copy of your input. That also means we
            cannot recover a passphrase, a key or an encrypted payload for you. Keep your own backups of keys
            and passphrases, and follow your organisation&apos;s rules for handling secrets.
          </p>

          <h2>Acceptable use</h2>
          <p>
            You may use the tools for personal, educational and commercial work. You may not use the site to
            break the law, to attack systems you do not own or have permission to test, to distribute malware,
            or to interfere with the site&apos;s operation, for example by automated scraping that overloads it
            or by attempting to inject code.
          </p>

          <h2>Intellectual property</h2>
          <p>
            The Encryptool name, logo, design, written guides and page content belong to Encryptool. Output you
            generate with the tools, including hashes, ciphertext, keys, identifiers and similar values, is
            yours to use without restriction. Open-source components used by the site remain under their own licences.
          </p>

          <h2>Third-party links and advertising</h2>
          <p>
            Pages may link to third-party sites or show advertising. We are not responsible for third-party
            content, products or privacy practices. Analytics on this site counts page views only and never
            receives tool input; see the <Link to="/privacy">privacy policy</Link> for details.
          </p>

          <h2>Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, Encryptool is not liable for any indirect, incidental or
            consequential loss, or for lost data, lost profits or business interruption, arising from the use
            of or inability to use the site or its tools.
          </p>

          <h2>Changes and contact</h2>
          <p>
            We may update these terms from time to time; the date at the top shows when they last changed.
            Encryptool does not publish an email address. The <Link to="/contact">contact page</Link> lists
            where to find answers about these terms.
          </p>
        </div>
      </div>
    </>
  )
}
