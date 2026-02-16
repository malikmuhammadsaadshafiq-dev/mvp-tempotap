'use client'

import { useEffect } from 'react'
import { CheckCircle, XCircle, X } from 'lucide-react'

interface ToastProps {
  message: string
  type: 'success' | 'error'
  onClose: () => void
}

export function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-slide-up">
      <div className="flex items-center gap-3 px-4 py-3 bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg shadow-lg">
        {type === 'success' ? (
          <CheckCircle className="w-5 h-5 text-[var(--color-success)]" />
        ) : (
          <XCircle className="w-5 h-5 text-[var(--color-error)]" />
        )}
        <span className="text-sm font-medium text-[var(--text-primary)]">{message}</span>
        <button
          onClick={onClose}
          className="ml-2 p-1 hover:bg-[var(--bg-hover)] rounded transition-colors"
        >
          <X className="w-4 h-4 text-[var(--text-secondary)]" />
        </button>
      </div>
    </div>
  )
}