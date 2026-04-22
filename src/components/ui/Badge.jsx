import React from 'react'
import './Badge.css'

export const Badge = ({ children, variant = 'default', ...props }) => {
  return (
    <span className={`badge badge--${variant}`} {...props}>
      {children}
    </span>
  )
}
