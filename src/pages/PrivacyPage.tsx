import { Link } from 'react-router-dom'
import { SITE_URL, useSeo } from '../lib/seo'

export function PrivacyPage() {
  useSeo({
    title: 'Privacy Policy | Encryptool',
    description:
      'Encryptool runs every tool in your browser. Nothing you type or paste is sent to a server. Check it yourself with the browser Network tab steps in this policy.',
    path: '/privacy',
    keywords: [
      'encryptool privacy policy',
      'browser based tools privacy',
      'no upload encryption tools',
      'verify no upload devtools',
    ],
    jsonLd: {
      '@type': 'WebPage',
      name: 'Privacy Policy',
      url: `${SITE_URL}/privacy`,
      description: 'Encryptool processes everything in your browser and has no accounts.',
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
            <span>Privacy</span>
          </div>
          <h1 className="page-title">Privacy policy</h1>
          <p className="page-lede">Last updated: 24 December 2026</p>
        </div>
      </section>

      <div className="container">
        <div className="prose-layout">
          <h2>Your data stays in your browser</h2>
          <p>
            Encryptool has no backend and no accounts. Everything you type, paste or open in a tool is
            processed by JavaScript on your own device. It is never sent to us or to anyone else, and it
            disappears when you close or reload the page.
          </p>

          <h2>How to confirm nothing is uploaded yourself</h2>
          <p>
            You do not have to take our word for it. Any desktop browser can show every network request a
            page makes. Use this check on any tool:
          </p>
          <ol className="verify-steps">
            <li>
              Open the tool in a desktop browser and open <strong>Developer Tools</strong> (press{' '}
              <kbd>F12</kbd>, or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd> on Windows and Linux,
              or <kbd>Cmd</kbd>+<kbd>Option</kbd>+<kbd>I</kbd> on macOS).
            </li>
            <li>
              Select the <strong>Network</strong> tab.
            </li>
            <li>
              Reload the page once so the normal page and script requests appear, then click the{' '}
              <strong>Clear</strong> button (the circle with a slash) to empty the list.
            </li>
            <li>
              Type a unique phrase into the tool, for example <code>privacy-check-7f3a9c</code>, and run the
              tool. The result appears on screen.
            </li>
            <li>
              Look at the Network list. No request will contain your phrase. For hash or encryption tools no
              new request appears at all. For page navigation you may see only the page file, script, style
              and icon files, plus the page-view request described below.
            </li>
            <li>
              For file tools, choose a file and run the tool. The Network list shows no upload of that file.
              AES file mode creates its download inside the browser.
            </li>
          </ol>
          <p>
            Web extensions can add their own requests, so use a private window with extensions turned off if
            you want a clean list. You can also search the Network list for part of your test phrase; the
            search should find nothing.
          </p>

          <h2>What requests the site does make</h2>
          <p>
            Loading a page downloads its HTML, JavaScript, stylesheets and icons. Google Analytics counts page
            views: the page address and title are sent, but never tool input and never query text. Advertising
            signals stay off for every visitor. Visitors in the EEA, UK and Switzerland see a consent banner
            and analytics stays off until they accept; visitors elsewhere can decline through the same
            settings.
          </p>

          <h2>Stored preferences</h2>
          <p>
            Your light or dark theme choice and your analytics consent choice are saved in your browser&apos;s
            local storage so the site remembers them. No tool input is saved. You can remove both at any time
            by clearing site data in your browser settings.
          </p>

          <h2>Contact</h2>
          <p>
            Encryptool does not publish an email address. The <Link to="/contact">contact page</Link> lists
            where to find answers about this policy. See also the <Link to="/terms">terms of service</Link>.
          </p>
        </div>
      </div>
    </>
  )
}
