import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'

import './globals.css'

import { cn } from '@/lib/utils'
import { ThemeProvider } from '@/components/theme-provider'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'next15-starter - NextJS 15 Starter',
  description:
    'A modern NextJS 15 starter with React 19, TailwindCSS v4, Prisma, and shadcn/ui',
  keywords: [
    'NextJS',
    'React',
    'TailwindCSS',
    'Prisma',
    'TypeScript',
    'shadcn/ui',
  ],
  authors: [{ name: 'Your Name' }],
  creator: 'Your Name',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'http://localhost:3000',
    title: 'next15-starter - NextJS 15 Starter',
    description:
      'A modern NextJS 15 starter with React 19, TailwindCSS v4, Prisma, and shadcn/ui',
    siteName: 'next15-starter',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'next15-starter - NextJS 15 Starter',
    description:
      'A modern NextJS 15 starter with React 19, TailwindCSS v4, Prisma, and shadcn/ui',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body
        className={cn(
          'bg-background min-h-screen font-sans antialiased',
          inter.variable,
          jetbrainsMono.variable
        )}
      >
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
