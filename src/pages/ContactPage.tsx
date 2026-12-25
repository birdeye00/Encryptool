import { Link } from 'react-router-dom'
import { SITE_URL, useSeo } from '../lib/seo'

export function ContactPage() {
  useSeo({
    title: 'Contact: How to Find Answers Without Email or a Form',
    description:
      'Encryptool does not publish an email address and does not run a contact form. Find answers in the About page, guides, test vectors and privacy policy.',
    path: '/contact',
    keywords: ['contact encryptool', 'encryptool support', 'encryptool help', 'encryptool contact page'],
    jsonLd: {
      '@type': 'ContactPage',
      name: 'Contact Encryptool',
      url: `${SITE_URL}/contact`,
      description: 'Encryptool does not publish an email address or run a contact form.',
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
            <span>Contact</span>
          </div>
          <h1 className="page-title">Contact Encryptool</h1>
          <p className="page-lede">Encryptool has no email address and no contact form.</p>
        </div>
      </section>

      <div className="container">
        <div className="prose-layout">
          <h2>No direct contact</h2>
          <p>
            This site does not publish an email address and does not run a contact form. Messages cannot be
            sent through Encryptool, and there is no support inbox.
          </p>

          <h2>Where to find answers</h2>
          <ul>
            <li>
              The <Link to="/about">about page</Link> explains who builds the site, how the tools work and
              how they are verified.
            </li>
            <li>
              The <Link to="/test-vectors">test vectors</Link> page lists the known answers used to check
              the tools, with links to the standards.
            </li>
            <li>
              The <Link to="/guides">guides</Link> explain the ideas behind each tool, with worked examples
              and primary sources.
            </li>
            <li>
              The <Link to="/privacy">privacy policy</Link> shows how to confirm in your browser that tool
              input is never uploaded.
            </li>
          </ul>

          <h2>Keep secrets private</h2>
          <p>
            Every tool runs in your browser. Encryptool never asks for tool input, and no one representing
            the site needs a password, passphrase, private key, API token or customer record to help you.
            Do not send real secrets to anyone who asks for them. Use a made-up example when you test a
            tool.
          </p>

          <h2>Other pages</h2>
          <p>
            Read the <Link to="/terms">terms of service</Link> for the rules for using the site, or the{' '}
            <Link to="/about">about page</Link> for how the site is maintained.
          </p>
        </div>
      </div>
    </>
  )
}
