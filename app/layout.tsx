import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

const title = 'Vítor Mina - Portfolio'
const description =
  'Software engineer working mostly with Java and Spring Boot: projects, experience and CV.'

export const metadata: Metadata = {
  metadataBase: new URL('https://vitorhmina.github.io'),
  title,
  description,
  // The preview image is app/opengraph-image.png
  openGraph: { title, description, url: '/', type: 'website' },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // next-themes sets the class on <html> before React loads
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
