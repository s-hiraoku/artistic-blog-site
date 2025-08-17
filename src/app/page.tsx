'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'

// Seasonal theme detection
function getCurrentSeason() {
  const month = new Date().getMonth() + 1
  if (month >= 3 && month <= 5) return 'spring'
  if (month >= 6 && month <= 8) return 'summer'
  if (month >= 9 && month <= 11) return 'autumn'
  return 'winter'
}

const seasonalColors = {
  spring: {
    primary: 'rgb(255, 182, 193)',
    secondary: 'rgb(255, 228, 225)',
    accent: 'rgb(255, 105, 180)',
    bg: 'linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)'
  },
  summer: {
    primary: 'rgb(135, 206, 235)',
    secondary: 'rgb(224, 255, 255)',
    accent: 'rgb(30, 144, 255)',
    bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  autumn: {
    primary: 'rgb(255, 140, 0)',
    secondary: 'rgb(255, 228, 196)',
    accent: 'rgb(255, 69, 0)',
    bg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  winter: {
    primary: 'rgb(176, 224, 230)',
    secondary: 'rgb(240, 248, 255)',
    accent: 'rgb(70, 130, 180)',
    bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  }
}

export default function Home() {
  const [currentSeason, setCurrentSeason] = useState<'spring' | 'summer' | 'autumn' | 'winter'>('spring')
  const [mounted, setMounted] = useState(false)
  const { scrollYProgress } = useScroll()
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '200%'])

  useEffect(() => {
    setCurrentSeason(getCurrentSeason())
    setMounted(true)
  }, [])

  const colors = seasonalColors[currentSeason]

  if (!mounted) return null

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  }

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-green-50 via-amber-50 to-orange-50 relative overflow-hidden"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Navigation */}
      <nav className="fixed top-0 w-full backdrop-blur-lg bg-white/70 border-b border-gray-200/50 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="/" className="text-xl font-semibold text-green-800 flex items-center space-x-2">
                  <img src="/floating-coffee-cup.svg" alt="Hand-drawn coffee cup" className="w-6 h-6"/>
                  <span>アートカフェ</span>
                </Link>
              </motion.div>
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
                <Link href="/contact" className="text-gray-600 hover:text-gray-900 transition-colors">
                  お問い合わせ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Animated Background Particles - Hand-drawn Cafe Theme */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Floating Hand-drawn Coffee Elements */}
        <motion.div 
          className="absolute w-16 h-16 opacity-30"
          style={{ left: '10%', top: '20%' }}
          animate={{ 
            y: [-20, 20, -20],
            rotate: [0, 10, -10, 0]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <img src="/floating-coffee-cup.svg" alt="Hand-drawn coffee cup" className="w-full h-full"/>
        </motion.div>
        
        <motion.div 
          className="absolute w-20 h-16 opacity-40"
          style={{ left: '80%', top: '30%' }}
          animate={{ 
            y: [20, -20, 20],
            rotate: [0, -10, 10, 0]
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        >
          <img src="/floating-teapot.svg" alt="Hand-drawn teapot" className="w-full h-full"/>
        </motion.div>
        
        <motion.div 
          className="absolute w-12 h-15 opacity-50"
          style={{ left: '60%', top: '60%' }}
          animate={{ 
            y: [-15, 15, -15],
            x: [-10, 10, -10]
          }}
          transition={{ 
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        >
          <img src="/floating-cupcake.svg" alt="Hand-drawn cupcake" className="w-full h-full"/>
        </motion.div>
        
        <motion.div 
          className="absolute w-18 h-12 opacity-35"
          style={{ left: '20%', top: '70%' }}
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 15, -15, 0]
          }}
          transition={{ 
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <img src="/floating-croissant.svg" alt="Hand-drawn croissant" className="w-full h-full"/>
        </motion.div>
        
        {/* Floating Steam Effect */}
        <motion.div 
          className="absolute w-2 h-8 bg-gradient-to-t from-transparent to-gray-300 opacity-20 rounded-full"
          style={{ left: '15%', top: '25%' }}
          animate={{ 
            scaleY: [1, 1.5, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div 
          className="absolute w-2 h-6 bg-gradient-to-t from-transparent to-gray-300 opacity-25 rounded-full"
          style={{ left: '85%', top: '35%' }}
          animate={{ 
            scaleY: [1, 1.3, 1],
            opacity: [0.25, 0.5, 0.25]
          }}
          transition={{ 
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        />
        
        {/* Coffee Bean Shapes */}
        <motion.div 
          className="absolute w-4 h-6 bg-amber-800 opacity-20 rounded-full transform rotate-45"
          style={{ left: '40%', top: '15%' }}
          animate={{ 
            y: [0, -10, 0],
            rotate: [45, 55, 45]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div 
          className="absolute w-3 h-5 bg-amber-900 opacity-25 rounded-full transform rotate-12"
          style={{ left: '70%', top: '80%' }}
          animate={{ 
            x: [-5, 5, -5],
            rotate: [12, 22, 12]
          }}
          transition={{ 
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
      </div>

      {/* Hero Section with Animation */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden z-10">
        {/* Hero Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1920&h=1080&fit=crop&auto=format&q=80"
            alt="Beautiful Cafe Atmosphere"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-green-900/50 via-green-800/30 to-green-700/60" />
        </div>
        
        <div 
          className="absolute inset-0 opacity-20 animate-wabi-fade z-10"
          style={{ background: colors.bg }}
        />
        
        {/* Floating Shapes Animation */}
        <div className="absolute inset-0 overflow-hidden z-10">
          <div 
            className="absolute w-96 h-96 rounded-full opacity-30 animate-ma-breathe"
            style={{ 
              background: colors.primary,
              top: '-10%',
              right: '-5%',
              animationDelay: '0s'
            }}
          />
          <div 
            className="absolute w-72 h-72 rounded-full opacity-20 animate-ma-breathe"
            style={{ 
              background: colors.accent,
              bottom: '-10%',
              left: '-5%',
              animationDelay: '1s'
            }}
          />
        </div>

        <motion.div 
          className="relative max-w-7xl mx-auto text-center z-20"
          style={{ y: textY }}
        >
          <motion.h1 
            className="text-6xl md:text-8xl font-bold text-white mb-4 tracking-tight drop-shadow-2xl"
            variants={itemVariants}
          >
            <motion.span
              animate={{ 
                color: ['#ffffff', '#fbbf24', '#ffffff']
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="drop-shadow-2xl"
            >
              アート
            </motion.span>
            <motion.span 
              className="block text-5xl md:text-7xl mt-2 text-amber-300 drop-shadow-2xl"
              animate={{ 
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
            >
              カフェ ☕
            </motion.span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-white max-w-3xl mx-auto mt-8 font-medium leading-relaxed drop-shadow-xl"
            variants={itemVariants}
          >
            香り高いコーヒーと美しいアートが織りなす
            <br />
            <motion.span 
              className="text-amber-200 font-semibold drop-shadow-lg"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              特別な時間と空間
            </motion.span>
          </motion.p>
          
          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center mt-12"
            variants={itemVariants}
          >
            <motion.div
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/gallery"
                className="inline-block px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-full font-semibold shadow-xl transition-all duration-300 flex items-center space-x-2"
              >
                <img src="/icon-gallery.svg" alt="Hand-drawn gallery" className="w-5 h-5"/>
                <span>アートギャラリー</span>
              </Link>
            </motion.div>
            
            <motion.div
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/blog"
                className="inline-block px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full font-semibold shadow-xl transition-all duration-300 flex items-center space-x-2"
              >
                <img src="/icon-paintbrush.svg" alt="Hand-drawn paintbrush" className="w-5 h-5"/>
                <span>カフェブログ</span>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Cafe Specialties Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            className="text-4xl font-bold text-center text-green-900 mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img src="/floating-coffee-cup.svg" alt="Coffee cup" className="inline w-10 h-10 mr-2"/> カフェの特別メニュー
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Signature Coffee */}
            <motion.div 
              className="group relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-orange-200 opacity-80" />
              <div className="relative p-8 bg-white/90 backdrop-blur-sm h-full">
                <motion.div 
                  className="w-16 h-16 mx-auto mb-4"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <img src="/floating-coffee-cup.svg" alt="Hand-drawn coffee cup" className="w-full h-full"/>
                </motion.div>
                <h3 className="text-3xl font-bold mb-2 text-amber-900">シグネチャーブレンド</h3>
                <h4 className="text-xl text-amber-700 mb-4 font-semibold">¥680</h4>
                <p className="text-gray-700 leading-relaxed">
                  熟練のバリスタが厳選した豆を使用。
                  深いコクと香りが特徴の当店自慢の一杯です。
                </p>
                <motion.div
                  className="mt-4 text-sm text-amber-800 font-medium"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ★ 人気No.1 ★
                </motion.div>
              </div>
            </motion.div>

            {/* Art Latte */}
            <motion.div 
              className="group relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-emerald-200 opacity-80" />
              <div className="relative p-8 bg-white/90 backdrop-blur-sm h-full">
                <motion.div 
                  className="w-16 h-16 mx-auto mb-4"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <img src="/icon-coffee-art.svg" alt="Hand-drawn palette and paintbrush" className="w-full h-full"/>
                </motion.div>
                <h3 className="text-3xl font-bold mb-2 text-green-900">アートラテ</h3>
                <h4 className="text-xl text-green-700 mb-4 font-semibold">¥780</h4>
                <p className="text-gray-700 leading-relaxed">
                  バリスタが一杯ずつ丁寧に描く美しいラテアート。
                  味わいも見た目も楽しめる芸術的な一杯。
                </p>
                <motion.div
                  className="mt-4 text-sm text-green-800 font-medium"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  🏆 インスタ映え間違いなし
                </motion.div>
              </div>
            </motion.div>

            {/* Seasonal Special */}
            <motion.div 
              className="group relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-100 to-purple-200 opacity-80" />
              <div className="relative p-8 bg-white/90 backdrop-blur-sm h-full">
                <motion.div 
                  className="w-16 h-16 mx-auto mb-4"
                  animate={{ 
                    y: [-5, 5, -5],
                    rotate: [0, 3, -3, 0]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <img src="/icon-sakura.svg" alt="Hand-drawn cherry blossom" className="w-full h-full"/>
                </motion.div>
                <h3 className="text-3xl font-bold mb-2 text-purple-900">季節限定スペシャル</h3>
                <h4 className="text-xl text-purple-700 mb-4 font-semibold">¥880</h4>
                <p className="text-gray-700 leading-relaxed">
                  四季の移ろいを表現した期間限定メニュー。
                  今だけの特別な味わいをお楽しみください。
                </p>
                <motion.div
                  className="mt-4 text-sm text-purple-800 font-medium"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  🌸 期間限定 🌸
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cafe Gallery Section with Real Images */}
      <section className="py-20 px-4 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            className="text-4xl font-bold text-center text-green-900 mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img src="/icon-gallery.svg" alt="Gallery" className="inline w-10 h-10 mr-2"/> カフェギャラリー
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Coffee Art Image */}
            <motion.article 
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="relative overflow-hidden rounded-2xl mb-4 shadow-xl">
                <div className="aspect-[4/3] relative bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center">
                  {/* Hand-drawn Coffee Illustration */}
                  <img 
                    src="/hand-drawn-coffee.svg"
                    alt="Hand-drawn Coffee Art Illustration"
                    className="w-full h-full object-contain p-4"
                  />
                  <motion.div 
                    className="absolute top-4 left-4 w-8 h-8"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <img src="/floating-coffee-cup.svg" alt="Coffee decoration" className="w-full h-full drop-shadow-lg"/>
                  </motion.div>
                  <motion.div 
                    className="absolute bottom-4 right-4 w-6 h-6"
                    animate={{ y: [-2, 2, -2], scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <img src="/floating-cupcake.svg" alt="Sparkle decoration" className="w-full h-full drop-shadow-lg"/>
                  </motion.div>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-green-900 mb-2">
                アートラテ作品集
              </h3>
              <p className="text-gray-700 line-clamp-2">
                バリスタが一杯ずつ丁寧に描くラテアート。美しい模様が生み出す至福のひととき。
              </p>
            </motion.article>

            {/* Cafe Interior Illustration */}
            <motion.article 
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="relative overflow-hidden rounded-2xl mb-4 shadow-xl">
                <div className="aspect-[4/3] relative bg-gradient-to-br from-green-50 to-teal-100 flex items-center justify-center">
                  {/* Hand-drawn Cafe Illustration */}
                  <img 
                    src="/hand-drawn-cafe.svg"
                    alt="Hand-drawn Cozy Cafe Illustration"
                    className="w-full h-full object-contain p-2"
                  />
                  <motion.div 
                    className="absolute top-4 left-4 w-7 h-7"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <img src="/icon-gallery.svg" alt="Cafe building decoration" className="w-full h-full drop-shadow-lg"/>
                  </motion.div>
                  <motion.div 
                    className="absolute bottom-4 right-4 w-5 h-5"
                    animate={{ y: [-2, 2, -2] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <img src="/icon-sakura.svg" alt="Nature decoration" className="w-full h-full drop-shadow-lg"/>
                  </motion.div>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-green-900 mb-2">
                心地よい空間
              </h3>
              <p className="text-gray-700 line-clamp-2">
                落ち着いた雰囲気の店内。アートに囲まれながらゆったりとした時間をお過ごしください。
              </p>
            </motion.article>

            {/* Pastry Art */}
            <motion.article 
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="relative overflow-hidden rounded-2xl mb-4 shadow-xl">
                <div className="aspect-[4/3] relative bg-gradient-to-br from-pink-50 to-purple-100 flex items-center justify-center">
                  {/* Hand-drawn Pastries Illustration */}
                  <img 
                    src="/hand-drawn-pastry.svg"
                    alt="Hand-drawn Fresh Pastries Illustration"
                    className="w-full h-full object-contain p-2"
                  />
                  <motion.div 
                    className="absolute top-4 left-4 w-7 h-7"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <img src="/floating-croissant.svg" alt="Croissant decoration" className="w-full h-full drop-shadow-lg"/>
                  </motion.div>
                  <motion.div 
                    className="absolute bottom-4 right-4 w-5 h-5"
                    animate={{ y: [-2, 2, -2], scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <img src="/floating-cupcake.svg" alt="Cupcake decoration" className="w-full h-full drop-shadow-lg"/>
                  </motion.div>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-green-900 mb-2">
                手作りペストリー
              </h3>
              <p className="text-gray-700 line-clamp-2">
                毎朝焼き立ての美味しいペストリー。コーヒーとの相性も抜群です。
              </p>
            </motion.article>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-light text-center text-gray-900 mb-16">
            プラットフォーム機能
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center group">
              <div 
                className="w-20 h-20 mx-auto mb-4 rounded-2xl flex items-center justify-center text-3xl shadow-lg group-hover:shadow-xl transition-shadow"
                style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})` }}
              >
                <img src="/icon-coffee-art.svg" alt="Art icon" className="w-8 h-8"/>
              </div>
              <h3 className="font-medium text-gray-900">アニメーション</h3>
              <p className="text-sm text-gray-600 mt-1">5つのライブラリ統合</p>
            </div>
            
            <div className="text-center group">
              <div 
                className="w-20 h-20 mx-auto mb-4 rounded-2xl flex items-center justify-center text-3xl shadow-lg group-hover:shadow-xl transition-shadow"
                style={{ background: `linear-gradient(135deg, ${colors.accent}, ${colors.primary})` }}
              >
                <img src="/icon-sakura.svg" alt="Sakura icon" className="w-8 h-8"/>
              </div>
              <h3 className="font-medium text-gray-900">季節テーマ</h3>
              <p className="text-sm text-gray-600 mt-1">自動適応デザイン</p>
            </div>
            
            <div className="text-center group">
              <div 
                className="w-20 h-20 mx-auto mb-4 rounded-2xl flex items-center justify-center text-3xl shadow-lg group-hover:shadow-xl transition-shadow"
                style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})` }}
              >
                <img src="/icon-gallery.svg" alt="Gallery icon" className="w-8 h-8"/>
              </div>
              <h3 className="font-medium text-gray-900">3Dギャラリー</h3>
              <p className="text-sm text-gray-600 mt-1">仮想展示空間</p>
            </div>
            
            <div className="text-center group">
              <div 
                className="w-20 h-20 mx-auto mb-4 rounded-2xl flex items-center justify-center text-3xl shadow-lg group-hover:shadow-xl transition-shadow"
                style={{ background: `linear-gradient(135deg, ${colors.accent}, ${colors.primary})` }}
              >
                <img src="/icon-paintbrush.svg" alt="Paintbrush icon" className="w-8 h-8"/>
              </div>
              <h3 className="font-medium text-gray-900">IIIF対応</h3>
              <p className="text-sm text-gray-600 mt-1">美術館品質の画像</p>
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

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          33% {
            transform: translateY(-20px) rotate(120deg);
          }
          66% {
            transform: translateY(20px) rotate(240deg);
          }
        }
      `}</style>
    </motion.div>
  )
}