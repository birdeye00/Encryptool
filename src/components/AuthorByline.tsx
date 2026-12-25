import { Link } from 'react-router-dom'
import { AUTHOR } from '../lib/seo'

/** Named author byline shown on tool and guide pages, with a link to the bio. */
export function AuthorByline({ nameOnly = false }: { nameOnly?: boolean }) {
  if (nameOnly) {
    return (
      <div className="author-byline author-byline-simple">
        <p className="author-byline-name">
          By <strong>{AUTHOR.name}</strong>
        </p>
      </div>
    )
  }

  return (
    <div className="author-byline">
      <span className="author-byline-avatar" aria-hidden="true">
        NC
      </span>
      <div className="author-byline-body">
        <p className="author-byline-name">
          By <strong>{AUTHOR.name}</strong>, <span>{AUTHOR.role}</span>
        </p>
        <p className="author-byline-bio">
          {AUTHOR.name} builds and maintains Encryptool and writes its guides on hashing, encryption and
          developer security. <Link to="/about#author">About the author</Link>
        </p>
      </div>
    </div>
  )
}
