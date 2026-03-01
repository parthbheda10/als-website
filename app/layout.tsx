import type { Metadata, Viewport } from 'next'
import { Raleway, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const raleway = Raleway({ subsets: ["latin"], variable: "--font-raleway" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: 'Ajmera Life Science | Phytopharmaceutical APIs & Botanical Synthesis',
  description: 'Delivering Botanical Synthesis Kinetics from Molecule Discovery to Commercial Manufacturing. Specialists in Hyoscine, Scopolamine, and plant-derived pharmaceutical APIs.',
  keywords: ['pharmaceutical', 'APIs', 'Hyoscine', 'Scopolamine', 'botanical synthesis', 'phytopharmaceutical', 'GMP', 'Ajmera Life Science'],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a6b3c',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${raleway.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
