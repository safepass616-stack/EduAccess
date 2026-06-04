import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "EduAccessNPO — South Africa's Education Gateway",
  description: 'Connecting South African youth to bursaries, skills, and opportunity. Free access to 500+ funding opportunities, online courses, and AI-powered career guidance.',
  keywords: ['bursary', 'south africa', 'nsfas', 'education', 'funding', 'youth', 'tvet', 'university'],
  openGraph: {
    title: 'EduAccessNPO',
    description: "South Africa's digital gateway to education and opportunity",
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
