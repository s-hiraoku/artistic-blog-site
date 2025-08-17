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

export default function ContactPage() {
  const [currentSeason, setCurrentSeason] = useState<'spring' | 'summer' | 'autumn' | 'winter'>('spring')
  const [mounted, setMounted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  useEffect(() => {
    setCurrentSeason(getCurrentSeason())
    setMounted(true)
  }, [])

  const colors = seasonalColors[currentSeason]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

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
                <Link href="/about" className="text-gray-600 hover:text-gray-900 transition-colors">
                  について
                </Link>
                <Link href="/contact" className="text-gray-900 font-medium transition-colors">
                  お問い合わせ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-extralight text-gray-900 mb-6">
            お問い合わせ
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            ご質問、ご意見、コラボレーションのご提案など、お気軽にお聞かせください
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Form */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-light text-gray-900 mb-6">
                メッセージをお送りください
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    お名前 *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-500 transition-colors"
                    placeholder="山田太郎"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    メールアドレス *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-500 transition-colors"
                    placeholder="example@email.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    件名 *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-500 transition-colors"
                  >
                    <option value="">件名を選択してください</option>
                    <option value="general">一般的なお問い合わせ</option>
                    <option value="collaboration">コラボレーションの提案</option>
                    <option value="exhibition">作品展示の相談</option>
                    <option value="technical">技術的なお問い合わせ</option>
                    <option value="press">取材・メディア関連</option>
                    <option value="other">その他</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    メッセージ *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-500 transition-colors resize-none"
                    placeholder="お聞かせください..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full py-3 text-white rounded-lg font-medium shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
                  style={{ background: colors.accent }}
                >
                  送信する
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8">
                <h3 className="text-xl font-medium text-gray-900 mb-4">
                  直接お問い合わせ
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">📧</span>
                    <div>
                      <p className="font-medium text-gray-900">メール</p>
                      <p className="text-gray-600">contact@artistic-blog.jp</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">📱</span>
                    <div>
                      <p className="font-medium text-gray-900">電話</p>
                      <p className="text-gray-600">03-1234-5678</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">📍</span>
                    <div>
                      <p className="font-medium text-gray-900">所在地</p>
                      <p className="text-gray-600">東京都渋谷区 1-2-3<br />アートビル 4F</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8">
                <h3 className="text-xl font-medium text-gray-900 mb-4">
                  フォローしてください
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <a href="#" className="flex items-center justify-center p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    <span className="text-lg mr-2">🐦</span>
                    Twitter
                  </a>
                  <a href="#" className="flex items-center justify-center p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    <span className="text-lg mr-2">📷</span>
                    Instagram
                  </a>
                  <a href="#" className="flex items-center justify-center p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    <span className="text-lg mr-2">🎥</span>
                    YouTube
                  </a>
                  <a href="#" className="flex items-center justify-center p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    <span className="text-lg mr-2">💼</span>
                    LinkedIn
                  </a>
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8">
                <h3 className="text-xl font-medium text-gray-900 mb-4">
                  営業時間
                </h3>
                <div className="space-y-2 text-gray-600">
                  <p>月曜日 - 金曜日: 9:00 - 18:00</p>
                  <p>土曜日: 10:00 - 16:00</p>
                  <p>日曜日・祝日: 定休日</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 bg-white/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-light text-center text-gray-900 mb-12">
            よくある質問
          </h2>
          
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                作品の展示を希望する場合、どのような手続きが必要ですか？
              </h3>
              <p className="text-gray-600">
                まずはお問い合わせフォームから「作品展示の相談」を選択してご連絡ください。
                作品のポートフォリオと展示の企画書をお送りいただき、審査を行います。
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                技術的なサポートは提供していますか？
              </h3>
              <p className="text-gray-600">
                はい、デジタルアート制作やウェブ技術に関するサポートを提供しています。
                具体的な技術要件については、お問い合わせ時に詳しくお聞かせください。
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                コラボレーションの機会はありますか？
              </h3>
              <p className="text-gray-600">
                アーティスト、デザイナー、エンジニアとのコラボレーションを積極的に募集しています。
                プロジェクトの詳細をお聞かせいただければ、可能性を検討いたします。
              </p>
            </div>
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