import type { Metadata } from 'next'
import { Providers } from './providers'
import './globals.css'

export const metadata: Metadata = {
  title: '$BLU Meme Spreader',
  description: 'Turn it BLU: The ultimate Farcaster-native app for meme coin virality on Base.',
  icons: {
    icon: '/icon-256x256.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
