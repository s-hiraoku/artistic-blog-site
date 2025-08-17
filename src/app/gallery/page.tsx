'use client'

import { useState } from 'react'
import Link from 'next/link'

const artworks = [
  {
    id: 1,
    title: '春の訪れ',
    artist: '山田太郎',
    category: '風景',
    color: 'linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)',
    description: '桜が咲き誇る春の風景を描いた作品'
  },
  {
    id: 2,
    title: '静寂の茶室',
    artist: '佐藤花子',
    category: '建築',
    color: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    description: '伝統的な茶室の静けさを表現'
  },
  {
    id: 3,
    title: '墨の舞',
    artist: '鈴木一郎',
    category: '書道',
    color: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
    description: '力強い筆致で描かれた書道作品'
  },
  {
    id: 4,
    title: '夏の海',
    artist: '高橋美咲',
    category: '風景',
    color: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
    description: '夏の海の爽やかさを表現した作品'
  },
  {
    id: 5,
    title: '禅の庭',
    artist: '田中健太',
    category: '庭園',
    color: 'linear-gradient(135deg, #c1dfc4 0%, #deecdd 100%)',
    description: '枯山水の美しさを追求した作品'
  },
  {
    id: 6,
    title: '秋の紅葉',
    artist: '伊藤さくら',
    category: '風景',
    color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    description: '紅葉の美しさを捉えた一枚'
  },
  {
    id: 7,
    title: '冬の静寂',
    artist: '渡辺雪',
    category: '風景',
    color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    description: '雪に覆われた静かな冬景色'
  },
  {
    id: 8,
    title: '竹林の道',
    artist: '中村翔',
    category: '風景',
    color: 'linear-gradient(135deg, #96e6a1 0%, #d4fc79 100%)',
    description: '京都の竹林を描いた作品'
  },
  {
    id: 9,
    title: '和の調和',
    artist: '小林愛',
    category: '抽象',
    color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    description: '日本の伝統色を使った抽象画'
  }
]

const categories = ['すべて', '風景', '建築', '書道', '庭園', '抽象']

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('すべて')
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const filteredArtworks = selectedCategory === 'すべて' 
    ? artworks 
    : artworks.filter(art => art.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full backdrop-blur-lg bg-white/70 border-b border-gray-200/50 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-xl font-light text-gray-900">
                芸術的なブログ
              </Link>
              <div className="hidden md:flex space-x-6">
                <Link href="/gallery" className="text-gray-900 font-medium transition-colors">
                  ギャラリー
                </Link>
                <Link href="/blog" className="text-gray-600 hover:text-gray-900 transition-colors">
                  ブログ
                </Link>
                <Link href="/about" className="text-gray-600 hover:text-gray-900 transition-colors">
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
      <section className="pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extralight text-gray-900 mb-4">
            アートギャラリー
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            日本の美を現代に表現する作品たち
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gray-900 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="px-4 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArtworks.map((artwork) => (
              <div
                key={artwork.id}
                className="group relative cursor-pointer"
                onMouseEnter={() => setHoveredId(artwork.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className="relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                  {/* Artwork Image Placeholder */}
                  <div 
                    className="aspect-[4/5] relative"
                    style={{ background: artwork.color }}
                  >
                    {/* Hover Overlay */}
                    <div className={`absolute inset-0 bg-black/60 flex items-center justify-center transition-opacity duration-300 ${
                      hoveredId === artwork.id ? 'opacity-100' : 'opacity-0'
                    }`}>
                      <div className="text-white text-center p-6">
                        <h3 className="text-2xl font-light mb-2">{artwork.title}</h3>
                        <p className="text-sm mb-4">{artwork.artist}</p>
                        <p className="text-sm opacity-90">{artwork.description}</p>
                      </div>
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-xs font-medium text-gray-700">
                        {artwork.category}
                      </span>
                    </div>
                  </div>

                  {/* Artwork Info */}
                  <div className="p-4 bg-white">
                    <h3 className="text-lg font-medium text-gray-900 mb-1">
                      {artwork.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {artwork.artist}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-100 to-pink-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-4">
            あなたの作品を展示しませんか？
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            私たちは常に新しいアーティストとの出会いを求めています
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-gray-900 text-white rounded-full font-medium shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
          >
            お問い合わせはこちら
          </Link>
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