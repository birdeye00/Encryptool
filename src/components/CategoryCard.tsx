import { Link } from 'react-router-dom'
import { Icon } from './Icon'
import type { Category } from '../data/categories'

export function CategoryCard({ category, count }: { category: Category; count: number }) {
  return (
    <Link to={`/tools/${category.id}`} className="category-card">
      <span className="category-icon">
        <Icon name={category.icon} size={20} />
      </span>
      <span className="category-name">{category.name}</span>
      <span className="category-desc">{category.description}</span>
      <span className="category-count">
        {count} {count === 1 ? 'tool' : 'tools'}
      </span>
    </Link>
  )
}
