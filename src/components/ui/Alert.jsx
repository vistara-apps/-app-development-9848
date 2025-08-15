import React from 'react'
import { AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react'
import clsx from 'clsx'

const Alert = ({ type = 'info', title, message, className = '' }) => {
  const icons = {
    info: Info,
    warning: AlertTriangle,
    error: AlertCircle,
    success: CheckCircle,
  }

  const Icon = icons[type]

  return (
    <div className={clsx('alert', `alert-${type}`, className)}>
      <div className="flex items-start space-x-3">
        <Icon className="h-5 w-5 flex-shrink-0 mt-0.5" />
        <div>
          {title && <h4 className="font-medium">{title}</h4>}
          {message && <p className={title ? 'mt-1' : ''}>{message}</p>}
        </div>
      </div>
    </div>
  )
}

export default Alert