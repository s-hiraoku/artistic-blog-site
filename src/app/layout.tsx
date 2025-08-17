import { Inter, Noto_Sans_JP } from 'next/font/google'
import type { Metadata } from 'next'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const notoSansJP = Noto_Sans_JP({ 
  subsets: ['latin'],
  variable: '--font-noto-sans-jp',
  display: 'swap',
  weight: ['300', '400', '500', '700']
})

export const metadata: Metadata = {
  title: '芸術的なブログサイト | Artistic Blog Site',
  description: '日本の美学原理（間・侘寂・簡素）と現代テクノロジーを融合した美的体験プラットフォーム',
  themeColor: '#f8f9fa',
  viewport: 'width=device-width, initial-scale=1',
  metadataBase: new URL('https://artistic-blog-site.vercel.app'),
  openGraph: {
    title: '芸術的なブログサイト | Artistic Blog Site',
    description: '日本の美学原理（間・侘寂・簡素）と現代テクノロジーを融合した美的体験プラットフォーム',
    type: 'website',
    locale: 'ja_JP',
  },
  twitter: {
    card: 'summary_large_image',
    title: '芸術的なブログサイト | Artistic Blog Site',
    description: '日本の美学原理（間・侘寂・簡素）と現代テクノロジーを融合した美的体験プラットフォーム',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja" className={`${inter.variable} ${notoSansJP.variable}`}>
      <head>
        <meta name="theme-color" content="#f8f9fa" />
        <meta name="description" content="日本の美学原理（間・侘寂・簡素）と現代テクノロジーを融合した美的体験プラットフォーム" />
        <style dangerouslySetInnerHTML={{
          __html: `
            :root {
              --season-primary: #f8f9fa;
              --season-secondary: #e9ecef;
              --season-accent: #6c757d;
              --ma-minimal: 0.5rem;
              --ma-comfortable: 1rem;
              --ma-generous: 1.618rem;
              --ma-expansive: 2.618rem;
            }
          `
        }} />
      </head>
      <body className="ma-spacing font-japanese">
        {children}
      </body>
    </html>
  )
}