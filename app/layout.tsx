import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '3D Fashion Showcase - Field Parka Collection',
  description: 'Interactive 3D fashion runway showcasing field parka jacket and pants',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
