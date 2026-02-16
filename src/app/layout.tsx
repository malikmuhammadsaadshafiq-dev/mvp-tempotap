import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TempoTap - Instant BPM Calculator',
  description: 'Calculate song tempo by tapping. Built for musicians, DJs, and producers.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  )
}