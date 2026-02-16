'use client'

import { useEffect, useCallback } from 'react'
import { Activity, RotateCcw, Save, Music } from 'lucide-react'

interface BpmCalculatorProps {
  currentBpm: number | null
  onTap: () => void
  onReset: () => void
  onSave: () => void
  isAnimating: boolean
}

export function BpmCalculator({ currentBpm, onTap, onReset, onSave, isAnimating }: BpmCalculatorProps) {
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.code === 'Space') {
      e.preventDefault()
      onTap()
    }
  }, [onTap])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  return (
    <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-6 sm:p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-[var(--text-primary)] flex items-center gap-2">
          <Activity className="w-5 h-5" />
          Tap to Calculate
        </h2>
        <span className="text-xs text-[var(--text-tertiary)] uppercase tracking-wider">
          Spacebar or Click
        </span>
      </div>

      <div className="flex flex-col items-center justify-center py-12">
        <div 
          className={`text-8xl sm:text-9xl font-bold font-variant-numeric tracking-tighter text-[var(--text-primary)] transition-transform duration-100 ${isAnimating ? 'scale-105' : 'scale-100'}`}
        >
          {currentBpm ?? '—'}
        </div>
        <div className="text-sm text-[var(--text-secondary)] mt-2 uppercase tracking-widest">
          BPM
        </div>
      </div>

      <button
        onClick={onTap}
        className="w-full py-8 mb-4 bg-[var(--accent)] text-[var(--bg-base)] rounded-lg font-medium text-lg hover:bg-[var(--accent-hover)] transition-colors active:scale-[0.98] transform duration-150 flex items-center justify-center gap-2"
      >
        <Music className="w-5 h-5" />
        TAP BEAT
      </button>

      <div className="flex gap-3">
        <button
          onClick={onReset}
          className="flex-1 py-3 px-4 border border-[var(--border-default)] rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] transition-colors flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </button>
        <button
          onClick={onSave}
          disabled={!currentBpm}
          className="flex-1 py-3 px-4 bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-lg text-[var(--text-primary)] font-medium hover:bg-[var(--bg-hover)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Save className="w-4 h-4" />
          Save Tempo
        </button>
      </div>
    </div>
  )
}