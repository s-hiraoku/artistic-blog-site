'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const blogPosts = [
  {
    id: 1,
    title: '日本の四季と色彩の美学',
    subtitle: 'The Aesthetics of Japanese Seasons and Colors',
    author: '山田花子',
    date: '2025年1月15日',
    readTime: '5分',
    category: '美学',
    excerpt: '日本の四季は、それぞれ独特の色彩を持ち、私たちの心に深い印象を残します。春の桜色、夏の青緑、秋の紅葉、冬の雪白。これらの色彩は単なる視覚的な美しさを超えて、日本人の精神性と深く結びついています。',
    gradient: 'linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)',
    tags: ['季節', '色彩', '文化']
  },
  {
    id: 2,
    title: '茶道における「一期一会」の精神',
    subtitle: 'The Spirit of Ichigo-ichie in Tea Ceremony',
    author: '佐藤一郎',
    date: '2025年1月14日',
    readTime: '8分',
    category: '茶道',
    excerpt: '茶道における「一期一会」とは、その瞬間の出会いを一生に一度のものとして大切にする心構えです。この精神は、現代のデジタル社会においても、人との真のつながりを求める上で重要な教えとなっています。',
    gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    tags: ['茶道', '哲学', '伝統']
  },
  {
    id: 3,
    title: '現代アートに見る侘寂の表現',
    subtitle: 'Wabi-sabi Expression in Contemporary Art',
    author: '鈴木美咲',
    date: '2025年1月13日',
    readTime: '6分',
    category: '現代アート',
    excerpt: '侘寂という日本独特の美意識は、現代アートの世界でも新たな解釈を生み出しています。不完全さの中に見出す美、時の経過が生む味わい。これらの概念が、デジタルアートやインスタレーションにどのように表現されているかを探ります。',
    gradient: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
    tags: ['アート', '侘寂', 'モダン']
  },
  {
    id: 4,
    title: '枯山水庭園のデザイン哲学',
    subtitle: 'Design Philosophy of Karesansui Gardens',
    author: '高橋健太',
    date: '2025年1月12日',
    readTime: '7分',
    category: '庭園',
    excerpt: '枯山水は、水を使わずに山水の風景を表現する日本庭園の一形式です。白砂と石だけで宇宙を表現するこの芸術は、ミニマリズムの極致であり、見る者の想像力を最大限に引き出します。',
    gradient: 'linear-gradient(135deg, #c1dfc4 0%, #deecdd 100%)',
    tags: ['庭園', 'デザイン', 'ミニマリズム']
  },
  {
    id: 5,
    title: '和紙の伝統と革新',
    subtitle: 'Tradition and Innovation in Washi Paper',
    author: '田中さくら',
    date: '2025年1月11日',
    readTime: '5分',
    category: '工芸',
    excerpt: '1300年以上の歴史を持つ和紙は、その製法と美しさで世界的に認められています。伝統的な製法を守りながら、現代のニーズに応える新しい和紙の可能性について考察します。',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    tags: ['工芸', '伝統', 'イノベーション']
  },
  {
    id: 6,
    title: '禅とミニマリズムの交差点',
    subtitle: 'The Intersection of Zen and Minimalism',
    author: '伊藤雪',
    date: '2025年1月10日',
    readTime: '10分',
    category: '哲学',
    excerpt: '禅の思想は、現代のミニマリズムムーブメントに大きな影響を与えています。物質的な豊かさよりも精神的な充足を求める生き方は、持続可能な社会を目指す上でも重要な視点を提供しています。',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    tags: ['禅', 'ミニマリズム', 'ライフスタイル']
  }
]

const categories = ['すべて', '美学', '茶道', '現代アート', '庭園', '工芸', '哲学']

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('すべて')
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const filteredPosts = selectedCategory === 'すべて' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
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
                <Link href="/blog" className="text-gray-900 font-medium transition-colors">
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
            芸術的な思考
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl">
            日本の美学と現代の創造性が交差する場所。伝統と革新、静寂と表現が織りなす物語をお届けします。
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gray-900 text-white shadow-lg transform scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md hover:shadow-lg'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="px-4 mb-12">
        <div className="max-w-7xl mx-auto">
          <div 
            className="relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1 cursor-pointer"
            onMouseEnter={() => setHoveredId(1)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <div 
              className="h-96 relative"
              style={{ background: blogPosts[0].gradient }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <div className="flex items-center gap-4 mb-4">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                    {blogPosts[0].category}
                  </span>
                  <span className="text-sm opacity-90">{blogPosts[0].readTime}</span>
                </div>
                <h2 className="text-4xl font-light mb-2">{blogPosts[0].title}</h2>
                <p className="text-lg opacity-90 mb-4">{blogPosts[0].subtitle}</p>
                <p className="text-base opacity-80 line-clamp-2">{blogPosts[0].excerpt}</p>
                <div className="flex items-center gap-4 mt-6">
                  <span className="text-sm">{blogPosts[0].author}</span>
                  <span className="text-sm opacity-70">{blogPosts[0].date}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="px-4 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.slice(1).map((post) => (
              <article
                key={post.id}
                className="group cursor-pointer"
                onMouseEnter={() => setHoveredId(post.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden">
                  {/* Article Image */}
                  <div 
                    className="h-48 relative overflow-hidden"
                    style={{ background: post.gradient }}
                  >
                    <div className={`absolute inset-0 bg-black/30 transition-opacity duration-300 ${
                      hoveredId === post.id ? 'opacity-100' : 'opacity-0'
                    }`} />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  {/* Article Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-medium text-gray-900 mb-2 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-500 mb-3">{post.subtitle}</p>
                    <p className="text-gray-600 line-clamp-3 mb-4">
                      {post.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.map((tag, index) => (
                        <span 
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Meta Info */}
                    <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-2">
                        <span>{post.author}</span>
                        <span>·</span>
                        <span>{post.readTime}</span>
                      </div>
                      <span>{post.date}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-100 via-pink-100 to-yellow-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-4">
            創造的な旅に参加しませんか？
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            毎週、日本の美学と現代アートに関する洞察をお届けします
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="メールアドレス"
              className="px-6 py-3 rounded-full border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors"
            />
            <button className="px-8 py-3 bg-gray-900 text-white rounded-full font-medium shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
              購読する
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-light mb-4">芸術的なブログ</h3>
              <p className="text-sm text-gray-400">
                日本の美学と現代テクノロジーの融合
              </p>
            </div>
            <div>
              <h4 className="text-sm font-medium mb-3">コンテンツ</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/blog" className="hover:text-white transition-colors">ブログ</Link></li>
                <li><Link href="/gallery" className="hover:text-white transition-colors">ギャラリー</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors">について</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-medium mb-3">カテゴリー</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">美学</a></li>
                <li><a href="#" className="hover:text-white transition-colors">茶道</a></li>
                <li><a href="#" className="hover:text-white transition-colors">現代アート</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-medium mb-3">フォロー</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition-colors">YouTube</a></li>
              </ul>
            </div>
          </div>
          <div className="text-center pt-8 border-t border-gray-800">
            <p className="text-sm text-gray-400">
              © 2025 芸術的なブログサイト | Crafted with Japanese Aesthetics & Modern Technology
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}