import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from './Icon'
import { searchTools } from '../lib/search'
import { getCategory } from '../data/categories'
import { toolPath } from '../data/tools'

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const results = searchTools(query, 8)

  useEffect(() => {
    if (!open) return
    setQuery('')
    setActiveIndex(0)
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20)
    document.body.style.overflow = 'hidden'
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  useEffect(() => {
    if (!open) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key === 'ArrowDown') {
        event.preventDefault()
        setActiveIndex((current) => (results.length === 0 ? 0 : (current + 1) % results.length))
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault()
        setActiveIndex((current) => (results.length === 0 ? 0 : (current - 1 + results.length) % results.length))
      }
      if (event.key === 'Enter' && results[activeIndex]) {
        event.preventDefault()
        navigate(toolPath(results[activeIndex]))
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, results, activeIndex, navigate, onClose])

  if (!open) return null

  return (
    <div
      className="search-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="search-modal" role="dialog" aria-modal="true" aria-label="Search tools">
        <div className="search-modal-field">
          <Icon name="search" size={17} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            placeholder="Search 17 tools: try “hash”, “AES”, “uuid”…"
            aria-label="Search tools"
            onChange={(event) => setQuery(event.target.value)}
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search" style={{ width: 28, height: 28 }}>
            <Icon name="close" size={14} />
          </button>
        </div>

        <div className="search-modal-results">
          {query.trim() === '' ? (
            <div className="search-empty">
              Start typing to search tools by name, keyword or category.
            </div>
          ) : results.length === 0 ? (
            <div className="search-empty">No tools match “{query}”.</div>
          ) : (
            results.map((tool, index) => (
              <button
                key={tool.slug}
                type="button"
                className={`search-result${index === activeIndex ? ' is-active' : ''}`}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => {
                  navigate(toolPath(tool))
                  onClose()
                }}
              >
                <span className="search-result-icon">
                  <Icon name={tool.icon} size={15} />
                </span>
                <span>
                  <span className="search-result-name">{tool.name}</span>
                  <small>{getCategory(tool.category)?.shortName}</small>
                </span>
              </button>
            ))
          )}
        </div>

        <div className="search-hint">
          <span>↑↓ to navigate · Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  )
}
