'use client'

import { useState, useEffect, useCallback } from 'react'
import { BpmCalculator } from '@/components/BpmCalculator'
import { Metronome } from '@/components/Metronome'
import { HistoryList } from '@/components/HistoryList'
import { Toast } from '@/components/Toast'
import { Skeleton } from '@/components/Skeleton'
import { 
  Activity, 
  BarChart3, 
  Settings, 
  Download, 
  Moon, 
  Sun, 
  User,
  Music,
  Clock,
  TrendingUp,
  Calendar
} from 'lucide-react'

interface SavedBpm {
  id: string
  songName: string
  bpm: number
  timestamp: string
  notes: string
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'settings'>('home')
  const [items, setItems] = useState<SavedBpm[]>([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  
  const [currentBpm, setCurrentBpm] = useState<number | null>(null)
  const [tapTimes, setTapTimes] = useState<number[]>([])
  const [isMetronomePlaying, setIsMetronomePlaying] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'date' | 'bpm' | 'name'>('date')
  
  const [darkMode, setDarkMode] = useState(true)
  const [userName, setUserName] = useState('Producer')
  
  const [showSaveForm, setShowSaveForm] = useState(false)
  const [formData, setFormData] = useState({ songName: '', notes: '' })
  const [formErrors, setFormErrors] = useState<{[key: string]: string}>({})

  useEffect(() => {
    const timer = setTimeout(() => {
      const initialItems: SavedBpm[] = [
        { id: '1', songName: 'Midnight City', bpm: 104, timestamp: '2024-03-15', notes: 'Synthwave project reference' },
        { id: '2', songName: 'Blinding Lights', bpm: 171, timestamp: '2024-03-14', notes: 'Workout mix tempo' },
        { id: '3', songName: 'Get Lucky', bpm: 116, timestamp: '2024-03-13', notes: 'Guitar practice session' },
        { id: '4', songName: 'Billie Jean', bpm: 117, timestamp: '2024-03-12', notes: 'Bass line study' },
        { id: '5', songName: 'Levels', bpm: 128, timestamp: '2024-03-11', notes: 'EDM production reference' },
        { id: '6', songName: 'Shape of You', bpm: 96, timestamp: '2024-03-10', notes: 'Acoustic cover arrangement' },
        { id: '7', songName: 'Uptown Funk', bpm: 115, timestamp: '2024-03-09', notes: 'Drum pattern analysis' },
        { id: '8', songName: 'Stay', bpm: 170, timestamp: '2024-03-08', notes: 'Vocal chop timing' },
        { id: '9', songName: 'Levitating', bpm: 103, timestamp: '2024-03-07', notes: 'Pop arrangement guide' },
        { id: '10', songName: 'Heat Waves', bpm: 80, timestamp: '2024-03-06', notes: 'Lofi remix project' },
        { id: '11', songName: 'Bad Guy', bpm: 135, timestamp: '2024-03-05', notes: 'Bass production techniques' },
        { id: '12', songName: 'Circles', bpm: 120, timestamp: '2024-03-04', notes: 'Guitar strumming pattern' },
        { id: '13', songName: 'Sunflower', bpm: 90, timestamp: '2024-03-03', notes: 'Ukulele arrangement' },
        { id: '14', songName: 'Someone Like You', bpm: 67, timestamp: '2024-03-02', notes: 'Piano ballad tempo' },
        { id: '15', songName: 'Rolling in the Deep', bpm: 104, timestamp: '2024-03-01', notes: 'Vocal processing chain' }
      ]
      
      const saved = localStorage.getItem('tempoTapItems')
      const savedUser = localStorage.getItem('tempoTapUser')
      const savedDark = localStorage.getItem('tempoTapDark')
      
      if (saved) {
        setItems(JSON.parse(saved))
      } else {
        setItems(initialItems)
      }
      
      if (savedUser) setUserName(savedUser)
      if (savedDark) setDarkMode(JSON.parse(savedDark))
      
      setLoading(false)
    }, 1200)
    
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('tempoTapItems', JSON.stringify(items))
    }
  }, [items, loading])

  useEffect(() => {
    localStorage.setItem('tempoTapDark', JSON.stringify(darkMode))
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  useEffect(() => {
    localStorage.setItem('tempoTapUser', userName)
  }, [userName])

  const handleTap = useCallback(() => {
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 100)
    
    const now = Date.now()
    setTapTimes(prev => {
      const newTimes = [...prev, now].filter(t => now - t < 2000)
      if (newTimes.length > 1) {
        const intervals = []
        for (let i = 1; i < newTimes.length; i++) {
          intervals.push(newTimes[i] - newTimes[i-1])
        }
        const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length
        const bpm = Math.round(60000 / avgInterval)
        setCurrentBpm(bpm)
      }
      return newTimes
    })
  }, [])

  const resetBpm = () => {
    setCurrentBpm(null)
    setTapTimes([])
    setIsMetronomePlaying(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errors: {[key: string]: string} = {}
    
    if (!formData.songName.trim()) {
      errors.songName = 'Song name is required'
    }
    if (!currentBpm) {
      errors.bpm = 'Please tap to calculate BPM first'
    }
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }
    
    const newItem: SavedBpm = {
      id: Date.now().toString(),
      songName: formData.songName.trim(),
      bpm: currentBpm,
      timestamp: new Date().toISOString().split('T')[0],
      notes: formData.notes.trim()
    }
    
    setItems(prev => [newItem, ...prev])
    setFormData({ songName: '', notes: '' })
    setFormErrors({})
    setShowSaveForm(false)
    setToast({ message: 'Tempo saved to history', type: 'success' })
  }

  const deleteItem = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id))
    setToast({ message: 'Item deleted successfully', type: 'success' })
  }

  const exportData = () => {
    const data = JSON.stringify(items, null, 2)
    navigator.clipboard.writeText(data)
    setToast({ message: 'Data copied to clipboard', type: 'success' })
  }

  const filteredItems = items
    .filter(i => i.songName.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      if (sortBy === 'bpm') return b.bpm - a.bpm
      return a.songName.localeCompare(b.songName)
    })

  const totalItems = items.length
  const avgBpm = items.length > 0 ? Math.round(items.reduce((a, b) => a + b.bpm, 0) / items.length) : 0
  const recentItems = items.slice(0, 5)
  const bpmRange = items.length > 0 ? {
    min: Math.min(...items.map(i => i.bpm)),
    max: Math.max(...items.map(i => i.bpm))
  } : { min: 0, max: 0 }

  if (loading) {
    return <Skeleton />
  }

  return (
    <div className="min-h-screen bg-[var(--bg-base)]">
      <nav className="sticky top-0 z-40 h-12 border-b border-[var(--border-default)] bg-[var(--bg-base)]">
        <div className="max-w-6xl mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-[var(--accent)]" />
            <span className="font-serif text-lg font-bold tracking-tight">TempoTap</span>
          </div>
          
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'home' 
                  ? 'bg-[var(--accent)] text-[var(--bg-base)]' 
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'dashboard' 
                  ? 'bg-[var(--accent)] text-[var(--bg-base)]' 
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'settings' 
                  ? 'bg-[var(--accent)] text-[var(--bg-base)]' 
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
              }`}
            >
              Settings
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {activeTab === 'home' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
            <div className="lg:col-span-2 space-y-6">
              <BpmCalculator
                currentBpm={currentBpm}
                onTap={handleTap}
                onReset={resetBpm}
                onSave={() => setShowSaveForm(true)}
                isAnimating={isAnimating}
              />
              
              <HistoryList
                items={filteredItems}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                sortBy={sortBy}
                onSortChange={setSortBy}
                onDelete={deleteItem}
              />
            </div>
            
            <div className="space-y-6">
              <Metronome
                bpm={currentBpm}
                isPlaying={isMetronomePlaying}
                onToggle={() => setIsMetronomePlaying(!isMetronomePlaying)}
              />
              
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-6">
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Quick Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--text-secondary)]">Saved Tempos</span>
                    <span className="font-medium font-variant-numeric">{totalItems}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--text-secondary)]">Average BPM</span>
                    <span className="font-medium font-variant-numeric">{avgBpm}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--text-secondary)]">Range</span>
                    <span className="font-medium font-variant-numeric">{bpmRange.min}-{bpmRange.max}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[var(--text-secondary)]">Total Saved</span>
                  <Music className="w-4 h-4 text-[var(--text-tertiary)]" />
                </div>
                <div className="text-3xl font-bold font-variant-numeric">{totalItems}</div>
              </div>
              
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[var(--text-secondary)]">Average BPM</span>
                  <Activity className="w-4 h-4 text-[var(--text-tertiary)]" />
                </div>
                <div className="text-3xl font-bold font-variant-numeric">{avgBpm}</div>
              </div>
              
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[var(--text-secondary)]">Slowest</span>
                  <Clock className="w-4 h-4 text-[var(--text-tertiary)]" />
                </div>
                <div className="text-3xl font-bold font-variant-numeric">{bpmRange.min}</div>
              </div>
              
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[var(--text-secondary)]">Fastest</span>
                  <BarChart3 className="w-4 h-4 text-[var(--text-tertiary)]" />
                </div>
                <div className="text-3xl font-bold font-variant-numeric">{bpmRange.max}</div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
                {recentItems.length === 0 ? (
                  <p className="text-sm text-[var(--text-secondary)]">No recent activity</p>
                ) : (
                  <div className="space-y-3">
                    {recentItems.map((item) => (
                      <div key={item.id} className="flex items-center justify-between py-2 border-b border-[var(--border-default)] last:border-0">
                        <div>
                          <p className="text-sm font-medium">{item.songName}</p>
                          <p className="text-xs text-[var(--text-secondary)]">{item.timestamp}</p>
                        </div>
                        <span className="text-sm font-bold font-variant-numeric">{item.bpm} BPM</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">BPM Distribution</h3>
                <div className="space-y-2">
                  {['60-90 (Slow)', '90-120 (Medium)', '120-140 (Fast)', '140+ (Very Fast)'].map((range, i) => {
                    const counts = [
                      items.filter(i => i.bpm >= 60 && i.bpm < 90).length,
                      items.filter(i => i.bpm >= 90 && i.bpm < 120).length,
                      items.filter(i => i.bpm >= 120 && i.bpm < 140).length,
                      items.filter(i => i.bpm >= 140).length
                    ]
                    const percentage = totalItems > 0 ? (counts[i] / totalItems) * 100 : 0
                    
                    return (
                      <div key={range}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-[var(--text-secondary)]">{range}</span>
                          <span className="font-variant-numeric">{counts[i]}</span>
                        </div>
                        <div className="h-2 bg-[var(--bg-base)] rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-[var(--accent)] transition-all duration-500"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl animate-fade-in">
            <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-6 mb-6">
              <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Preferences
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium">Dark Mode</h3>
                    <p className="text-xs text-[var(--text-secondary)]">Toggle between dark and light theme</p>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={`relative w-11 h-6 rounded-full transition-colors ${
                      darkMode ? 'bg-[var(--accent)]' : 'bg-[var(--border-default)]'
                    }`}
                  >
                    <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-[var(--bg-base)] transition-transform ${
                      darkMode ? 'translate-x-5' : 'translate-x-0'
                    }`}>
                      {darkMode ? <Moon className="w-3 h-3 m-0.5" /> : <Sun className="w-3 h-3 m-0.5" />}
                    </span>
                  </button>
                </div>
                
                <div className="border-t border-[var(--border-default)] pt-6">
                  <label className="block text-sm font-medium mb-2">Display Name</label>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-[var(--text-tertiary)]" />
                    <input
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="flex-1 h-9 px-3 bg-[var(--bg-base)] border border-[var(--border-default)] rounded-md text-sm focus:border-[var(--accent)] focus:outline-none"
                      placeholder="Enter your name"
                    />
                  </div>
                </div>
                
                <div className="border-t border-[var(--border-default)] pt-6">
                  <h3 className="text-sm font-medium mb-2">Data Export</h3>
                  <p className="text-xs text-[var(--text-secondary)] mb-3">Export your saved tempos as JSON</p>
                  <button
                    onClick={exportData}
                    className="flex items-center gap-2 px-4 py-2 bg-[var(--bg-base)] border border-[var(--border-default)] rounded-md text-sm hover:bg-[var(--bg-hover)] transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Copy to Clipboard
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {showSaveForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-[var(--bg-overlay)] border border-[var(--border-default)] rounded-lg p-6 w-full max-w-md animate-slide-up">
            <h3 className="text-lg font-semibold mb-4">Save Tempo</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Song Name *</label>
                <input
                  type="text"
                  value={formData.songName}
                  onChange={(e) => setFormData({ ...formData, songName: e.target.value })}
                  placeholder="e.g., Midnight City"
                  className={`w-full h-9 px-3 bg-[var(--bg-base)] border rounded-md text-sm focus:outline-none transition-colors ${
                    formErrors.songName ? 'border-[var(--color-error)]' : 'border-[var(--border-default)] focus:border-[var(--accent)]'
                  }`}
                />
                {formErrors.songName && (
                  <p className="mt-1 text-xs text-[var(--color-error)]">{formErrors.songName}</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1.5">BPM</label>
                <div className="h-9 px-3 bg-[var(--bg-hover)] border border-[var(--border-default)] rounded-md flex items-center text-sm font-variant-numeric">
                  {currentBpm ?? '—'}
                </div>
                {formErrors.bpm && (
                  <p className="mt-1 text-xs text-[var(--color-error)]">{formErrors.bpm}</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1.5">Notes</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g., Guitar practice tempo"
                  rows={3}
                  className="w-full px-3 py-2 bg-[var(--bg-base)] border border-[var(--border-default)] rounded-md text-sm focus:border-[var(--accent)] focus:outline-none resize-none"
                />
              </div>
              
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowSaveForm(false)
                    setFormErrors({})
                  }}
                  className="flex-1 py-2.5 border border-[var(--border-default)] rounded-md text-sm font-medium hover:bg-[var(--bg-hover)] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[var(--accent)] text-[var(--bg-base)] rounded-md text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors"
                >
                  Save to History
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}