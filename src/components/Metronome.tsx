'use client'

import { useEffect, useRef, useState } from 'react'
import { Play, Pause, Volume2 } from 'lucide-react'

interface MetronomeProps {
  bpm: number | null
  isPlaying: boolean
  onToggle: () => void
}

export function Metronome({ bpm, isPlaying, onToggle }: MetronomeProps) {
  const [beat, setBeat] = useState(false)
  const audioContextRef = useRef<AudioContext | null>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (isPlaying && bpm) {
      const interval = 60000 / bpm
      
      const playClick = () => {
        setBeat(true)
        setTimeout(() => setBeat(false), 100)
        
        if (!audioContextRef.current) {
          audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
        }
        
        const ctx = audioContextRef.current
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        
        osc.connect(gain)
        gain.connect(ctx.destination)
        
        osc.frequency.value = 1000
        gain.gain.setValueAtTime(0.5, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1)
        
        osc.start(ctx.currentTime)
        osc.stop(ctx.currentTime + 0.1)
      }

      playClick()
      intervalRef.current = setInterval(playClick, interval)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isPlaying, bpm])

  return (
    <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
          <Volume2 className="w-4 h-4" />
          Metronome
        </h3>
        <button
          onClick={onToggle}
          disabled={!bpm}
          className={`p-2 rounded-md transition-colors ${
            isPlaying 
              ? 'bg-[var(--accent)] text-[var(--bg-base)]' 
              : 'bg-[var(--bg-base)] border border-[var(--border-default)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
      </div>

      <div className="flex items-center justify-center h-24 bg-[var(--bg-base)] rounded-md border border-[var(--border-default)]">
        <div 
          className={`w-4 h-4 rounded-full bg-[var(--accent)] transition-transform duration-75 ${
            beat ? 'scale-150' : 'scale-100'
          } ${!isPlaying && 'opacity-20'}`}
        />
      </div>

      <div className="mt-4 text-center">
        <span className="text-xs text-[var(--text-secondary)]">
          {bpm ? `${bpm} BPM` : 'Tap to set tempo'}
        </span>
      </div>
    </div>
  )
}