'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

function getCurrentSeason() {
  const month = new Date().getMonth() + 1
  if (month >= 3 && month <= 5) return 'spring'
  if (month >= 6 && month <= 8) return 'summer'
  if (month >= 9 && month <= 11) return 'autumn'
  return 'winter'
}

const seasonalColors = {
  spring: { primary: 'rgb(255, 182, 193)', accent: 'rgb(255, 105, 180)' },
  summer: { primary: 'rgb(135, 206, 235)', accent: 'rgb(30, 144, 255)' },
  autumn: { primary: 'rgb(255, 140, 0)', accent: 'rgb(255, 69, 0)' },
  winter: { primary: 'rgb(176, 224, 230)', accent: 'rgb(70, 130, 180)' }
}

export default function AboutPage() {
  const [currentSeason, setCurrentSeason] = useState<'spring' | 'summer' | 'autumn' | 'winter'>('spring')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setCurrentSeason(getCurrentSeason())
    setMounted(true)
  }, [])

  const colors = seasonalColors[currentSeason]

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-blue-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full backdrop-blur-lg bg-white/70 border-b border-gray-200/50 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-xl font-light text-gray-900">
                芸術的なブログ
              </Link>
              <div className="hidden md:flex space-x-6">
                <Link href="/gallery" className="text-gray-600 hover:text-gray-900 transition-colors">
                  ギャラリー
                </Link>
                <Link href="/blog" className="text-gray-600 hover:text-gray-900 transition-colors">
                  ブログ
                </Link>
                <Link href="/about" className="text-gray-900 font-medium transition-colors">
                  について
                </Link>
                <Link href="/contact" className="text-gray-600 hover:text-gray-900 transition-colors">
                  お問い合わせ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-extralight text-gray-900 mb-6">
            私たちについて
          </h1>
          <p className="text-xl text-gray-600 mb-12 leading-relaxed">
            日本の美学と現代テクノロジーを融合した、新しい芸術体験を創造します
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-light text-gray-900 mb-6">
                私たちの使命
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                私たちは、日本の伝統的な美学原理である「間」「侘寂」「簡素」を現代のデジタル技術と融合させ、
                新しい芸術体験を創造することを使命としています。
              </p>
              <p className="text-gray-600 leading-relaxed">
                テクノロジーの進歩により失われがちな、静寂と瞑想の価値を再発見し、
                アートを通じて人々の心に平安と美を届けたいと考えています。
              </p>
            </div>
            <div 
              className="h-64 rounded-2xl shadow-xl"
              style={{ 
                background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
                opacity: 0.8
              }}
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-light text-center text-gray-900 mb-12">
            私たちの価値観
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">創造性</h3>
              <p className="text-gray-600">
                伝統と革新を融合させ、新しい芸術表現を探求し続けます
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🌸</div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">美意識</h3>
              <p className="text-gray-600">
                日本古来の美学を現代に活かし、心に響く美しさを追求します
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">共創</h3>
              <p className="text-gray-600">
                アーティストとテクノロジーが協働し、新たな可能性を創出します
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-light text-center text-gray-900 mb-12">
            チーム
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div 
                className="w-32 h-32 mx-auto mb-4 rounded-full"
                style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})` }}
              />
              <h3 className="text-xl font-medium text-gray-900 mb-2">田中美和子</h3>
              <p className="text-gray-600 mb-2">アートディレクター</p>
              <p className="text-sm text-gray-500">
                伝統工芸とデジタルアートの架け橋として活動
              </p>
            </div>
            
            <div className="text-center">
              <div 
                className="w-32 h-32 mx-auto mb-4 rounded-full"
                style={{ background: `linear-gradient(135deg, ${colors.accent}, ${colors.primary})` }}
              />
              <h3 className="text-xl font-medium text-gray-900 mb-2">佐藤健一</h3>
              <p className="text-gray-600 mb-2">テクニカルディレクター</p>
              <p className="text-sm text-gray-500">
                最新技術と美学の融合を追求するエンジニア
              </p>
            </div>
            
            <div className="text-center">
              <div 
                className="w-32 h-32 mx-auto mb-4 rounded-full"
                style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})` }}
              />
              <h3 className="text-xl font-medium text-gray-900 mb-2">鈴木花音</h3>
              <p className="text-gray-600 mb-2">キュレーター</p>
              <p className="text-sm text-gray-500">
                日本文化の深い理解を持つアート専門家
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-16 px-4 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-light text-center text-gray-900 mb-12">
            使用技術
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Next.js 15', 'React 19', 'Tailwind 4', 'Three.js', 'Framer Motion', 'GSAP', 'IIIF', 'TypeScript'].map((tech, index) => (
              <div key={tech} className="text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <p className="font-medium text-gray-800">{tech}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-lg font-light mb-4">
            © 2025 芸術的なブログサイト
          </p>
          <p className="text-sm text-gray-400">
            Crafted with Japanese Aesthetics & Modern Technology
          </p>
        </div>
      </footer>
    </div>
  )
}