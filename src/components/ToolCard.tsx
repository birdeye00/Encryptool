import { Link } from 'react-router-dom'
import { Icon } from './Icon'
import type { Tool } from '../data/tools'
import { toolPath } from '../data/tools'

export function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link to={toolPath(tool)} className="tool-card">
      <div className="tool-card-head">
        <span className="tool-card-icon">
          <Icon name={tool.icon} size={16} />
        </span>
        <h3>{tool.name}</h3>
      </div>
      <p>{tool.description}</p>
      <span className="tool-card-arrow">
        Open tool <Icon name="arrow-right" size={13} />
      </span>
    </Link>
  )
}
