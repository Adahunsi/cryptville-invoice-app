import React from 'react'
import './EmptyState.css'

export const EmptyState = ({ title, description, action }) => {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">📋</div>
      <h2>{title}</h2>
      <p>{description}</p>
      {action && <div className="empty-state-action">{action}</div>}
    </div>
  )
}
