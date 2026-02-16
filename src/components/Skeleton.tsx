'use client'

export function Skeleton() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="h-12 w-48 skeleton rounded mb-8" />
        <div className="flex gap-4 mb-8">
          <div className="h-10 w-24 skeleton rounded" />
          <div className="h-10 w-24 skeleton rounded" />
          <div className="h-10 w-24 skeleton rounded" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <div className="h-96 skeleton rounded" />
            <div className="h-32 skeleton rounded" />
          </div>
          <div className="space-y-4">
            <div className="h-64 skeleton rounded" />
            <div className="h-48 skeleton rounded" />
          </div>
        </div>
      </div>
    </div>
  )
}