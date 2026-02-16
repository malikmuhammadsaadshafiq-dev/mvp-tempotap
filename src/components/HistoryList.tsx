'use client'

import { useState } from 'react'
import { Search, Trash2, Clock, Music, ArrowUpDown } from 'lucide-react'

interface SavedBpm {
  id: string
  songName: string
  bpm: number
  timestamp: string
  notes: string
}

interface HistoryListProps {
  items: SavedBpm[]
  searchQuery: string
  onSearchChange: (query: string) => void
  sortBy: 'date' | 'bpm' | 'name'
  onSortChange: (sort: 'date' | 'bpm' | 'name') => void
  onDelete: (id: string) => void
}

export function HistoryList({ 
  items, 
  searchQuery, 
  onSearchChange, 
  sortBy, 
  onSortChange,
  onDelete 
}: HistoryListProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleDelete = (id: string) => {
    setDeletingId(id)
    setTimeout(() => {
      onDelete(id)
      setDeletingId(null)
    }, 200)
  }

  return (
    <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-6">
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-tertiary)]" />
          <input
            type="text"
            placeholder="Search songs..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full h-9 pl-9 pr-3 bg-[var(--bg-base)] border border-[var(--border-default)] rounded-md text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] focus:outline-none transition-colors"
          />
        </div>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as 'date' | 'bpm' | 'name')}
          className="h-9 px-3 bg-[var(--bg-base)] border border-[var(--border-default)] rounded-md text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none cursor-pointer"
        >
          <option value="date">Sort by Date</option>
          <option value="bpm">Sort by BPM</option>
          <option value="name">Sort by Name</option>
        </select>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-12">
          <Music className="w-12 h-12 text-[var(--text-tertiary)] mx-auto mb-4" />
          <h3 className="text-sm font-medium text-[var(--text-primary)] mb-1">No saved tempos</h3>
          <p className="text-sm text-[var(--text-secondary)]">Tap to calculate and save your first BPM reading</p>
        </div>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div
              key={item.id}
              className={`group flex items-center justify-between p-3 bg-[var(--bg-base)] border border-[var(--border-default)] rounded-md hover:border-[var(--border-strong)] transition-all duration-200 ${
                deletingId === item.id ? 'opacity-0 translate-x-4' : 'opacity-100'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-md bg-[var(--bg-hover)] flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-[var(--text-primary)] font-variant-numeric">
                    {item.bpm}
                  </span>
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-medium text-[var(--text-primary)] truncate">
                    {item.songName}
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                    <Clock className="w-3 h-3" />
                    {item.timestamp}
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleDelete(item.id)}
                className="p-2 text-[var(--text-tertiary)] hover:text-[var(--color-error)] hover:bg-[var(--bg-hover)] rounded-md transition-colors opacity-0 group-hover:opacity-100"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}