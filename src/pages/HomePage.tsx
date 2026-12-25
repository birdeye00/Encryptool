import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { CategoryCard } from '../components/CategoryCard'
import { ToolCard } from '../components/ToolCard'
import { categories } from '../data/categories'
import { guides, guidePath } from '../data/content'
import { tools, toolPath, totalTools } from '../data/tools'
import { searchTools } from '../lib/search'
import { useSeo } from '../lib/seo'
import { getCategory } from '../data/categories'

function HeroSearch() {
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const navigate = useNavigate()
  const results = searchTools(query, 6)

  const showResults = focused && query.trim().length > 0

  return (
    <div className="hero-search">
      <div className="hero-search-field">
        <Icon name="search" size={17} />
        <input
          type="search"
          value={query}
          placeholder="Search tools: hash, AES, Base64, UUID…"
          aria-label="Search tools"
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => window.setTimeout(() => setFocused(false), 140)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && results[0]) {
              navigate(toolPath(results[0]))
              setFocused(false)
            }
          }}
        />
      </div>

      {showResults ? (
        <div className="hero-search-results">
          {results.length === 0 ? (
            <div className="search-empty">No tools match “{query}”.</div>
          ) : (
            results.map((tool) => (
              <Link
                key={tool.slug}
                to={toolPath(tool)}
                className="search-result"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => setFocused(false)}
              >
                <span className="search-result-icon">
                  <Icon name={tool.icon} size={15} />
                </span>
                <span>
                  <span className="search-result-name">{tool.name}</span>
                  <small>{getCategory(tool.category)?.shortName}</small>
                </span>
              </Link>
            ))
          )}
        </div>
      ) : null}
    </div>
  )
}

export function HomePage() {
  useSeo({
    title: 'Cryptography Tools That Never See Your Data',
    description:
      'A private, browser-based toolbox of 17 free cryptography and developer utilities: SHA-256, SHA-3, MD5 and bcrypt hashing, AES-256 and OpenSSL-compatible encryption, HMAC, RSA and ECDSA keys, Base64, JWT decoding, subnet math, UUIDs and more.',
    keywords: [
      'free online cryptography tools',
      'cryptography tools',
      'hash generator',
      'sha256 generator',
      'hash identifier',
      'aes encryption online',
      'aes-256-gcm',
      'ip calculator',
      'subnet calculator',
      'base64 encoder decoder',
      'jwt decoder',
      'hmac generator',
      'rsa key generator',
      'password generator',
      'developer tools',
      'browser based security tools',
      'encryptool',
    ],
  })

  const cryptoTools = tools.filter((tool) => tool.category === 'cryptography')
  const otherTools = tools.filter((tool) => tool.category !== 'cryptography')

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <span className="eyebrow">
            <span className="dot" />
            Free tools that run in your browser
          </span>
          <h1 className="hero-title">
            Cryptography tools that{' '}
            <span className="gradient-text">never see your data</span>
          </h1>
          <p className="hero-lede">
            Generate SHA-256 or MD5 hashes, encrypt with AES-256, verify webhook HMAC signatures, decode Base64
            and JWTs, and calculate subnets with {totalTools} free browser tools. Your input stays on your device.
          </p>
          <HeroSearch />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Browse by category</h2>
              <p className="section-desc">Pick the area you're working in.</p>
            </div>
            <Link to="/tools" className="section-link">
              View all tools <Icon name="arrow-right" size={14} />
            </Link>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                count={tools.filter((tool) => tool.category === category.id).length}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Cryptography &amp; security</h2>
              <p className="section-desc">
                The core of Encryptool: hashing, authenticated encryption, signing and key management.
              </p>
            </div>
            <Link to="/tools/cryptography" className="section-link">
              All {cryptoTools.length} tools <Icon name="arrow-right" size={14} />
            </Link>
          </div>
          <div className="tool-grid">
            {cryptoTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Encoding, networking &amp; generators</h2>
              <p className="section-desc">Everyday conversions and utilities for developers and sysadmins.</p>
            </div>
            <Link to="/tools" className="section-link">
              Browse the directory <Icon name="arrow-right" size={14} />
            </Link>
          </div>
          <div className="tool-grid">
            {otherTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Free online tools for crypto and everyday debugging</h2>
              <p className="section-desc">
                Encryptool is a free online cryptography toolbox for developers, sysadmins and security
                testers. Generate a <Link to="/tools/cryptography/hash-generator">SHA-256 hash</Link>,
                encrypt text with <Link to="/tools/cryptography/aes-encryption">AES-256-GCM</Link>, sign
                a webhook with an <Link to="/tools/cryptography/hmac-generator">HMAC signature</Link>,
                decode a <Link to="/tools/encoding/jwt-decoder">JWT</Link> or{' '}
                <Link to="/tools/encoding/base64">Base64 string</Link>, then check your network maths
                with the <Link to="/tools/networking/ip-calculator">CIDR subnet calculator</Link>.
              </p>
              <p className="section-desc" style={{ marginTop: 12 }}>
                Every tool is free, needs no account and runs entirely in your browser, so a token, key
                or customer record never leaves your device. Bookmark the ones you use daily: the{' '}
                <Link to="/tools/generators/qr-code-generator">QR code generator</Link>, the{' '}
                <Link to="/tools/networking/uuid-generator">UUID v4 generator</Link> and the{' '}
                <Link to="/tools/networking/timestamp-converter">Unix timestamp converter</Link> all
                work offline once the page has loaded.
              </p>
              <p className="section-desc" style={{ marginTop: 12 }}>
                Results stay on your screen and disappear when you close the tab. The tools use the
                Web Crypto API that is built into your browser, plus small open-source JavaScript
                libraries for older algorithms such as MD5 and SHA-3. Each tool page lists the supported
                algorithms, a last reviewed date and the guides that explain how the values are checked.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Guides and worked examples</h2>
              <p className="section-desc">
                Learn the idea behind each tool with worked examples, comparison tables and links to
                the primary standards.
              </p>
            </div>
            <Link to="/guides" className="section-link">
              All {guides.length} guides <Icon name="arrow-right" size={14} />
            </Link>
          </div>
          <div className="guide-grid">
            {guides.slice(0, 6).map((guide) => (
              <article key={guide.slug} className="guide-card">
                <h3 className="guide-card-title">
                  <Link to={guidePath(guide)}>{guide.title}</Link>
                </h3>
                <p>{guide.description}</p>
                <span className="guide-meta">{guide.readMinutes} min read</span>
              </article>
            ))}
          </div>
          <p className="section-desc" style={{ marginTop: 16 }}>
            Popular explainers include{' '}
            <Link to="/guides/sha-256-vs-sha-1">SHA-256 vs SHA-1</Link>,{' '}
            <Link to="/guides/aes-256-gcm-explained">how AES-256-GCM uses nonces</Link> and{' '}
            <Link to="/guides/jwt-structure-and-verification">what JWT decoding misses</Link>. You can
            also check the <Link to="/test-vectors">published test vectors</Link> used to verify the
            tools.
          </p>
        </div>
      </section>

    </>
  )
}
