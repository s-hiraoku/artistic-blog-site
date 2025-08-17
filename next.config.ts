import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Enable experimental features for performance
  experimental: {
    optimizePackageImports: ['framer-motion', '@react-three/fiber', '@react-three/drei'],
  },

  // Turbopack configuration (moved out of experimental)
  turbopack: {
    rules: {
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },

  // Configure images for art content
  images: {
    formats: ['image/avif', 'image/webp'],
    domains: [
      'localhost',
      'res.cloudinary.com',
      'images.unsplash.com',
      'cdn.pixabay.com',
    ],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 7, // 1 week
  },

  // PWA configuration for gallery experience
  ...(process.env.NODE_ENV === 'production' && {
    compress: true,
    poweredByHeader: false,
  }),

  // Webpack configuration for animation libraries
  webpack: (config, { dev, isServer }) => {
    // GSAP license handling
    config.module.rules.push({
      test: /\.js$/,
      include: /node_modules\/gsap/,
      use: {
        loader: 'babel-loader',
        options: {
          presets: ['@babel/preset-env'],
        },
      },
    });

    // Three.js optimization
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        crypto: false,
      };
    }

    // Canvas optimization for production
    if (!dev && !isServer) {
      config.optimization.splitChunks.chunks = 'all';
      config.optimization.splitChunks.cacheGroups = {
        ...config.optimization.splitChunks.cacheGroups,
        three: {
          name: 'three',
          test: /[\\/]node_modules[\\/](three|@react-three)[\\/]/,
          chunks: 'all',
          priority: 20,
        },
        animations: {
          name: 'animations',
          test: /[\\/]node_modules[\\/](framer-motion|react-spring|gsap|lottie-react|animejs)[\\/]/,
          chunks: 'all',
          priority: 15,
        },
        vendor: {
          name: 'vendor',
          test: /[\\/]node_modules[\\/]/,
          chunks: 'all',
          priority: 10,
        },
      };
    }

    return config;
  },

  // Performance optimizations (removed deprecated swcMinify and i18n for App Router)
  reactStrictMode: true,

  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },

  // Asset optimization
  assetPrefix: process.env.NODE_ENV === 'production' ? process.env.CDN_URL || '' : '',

  // Enable source maps in development for TDD
  productionBrowserSourceMaps: false,
  
  // TypeScript configuration
  typescript: {
    ignoreBuildErrors: true,
  },

  // ESLint configuration
  eslint: {
    ignoreDuringBuilds: true,
    dirs: ['src'],
  },

  // Transpilation for animation libraries
  transpilePackages: [
    'three',
    '@react-three/fiber',
    '@react-three/drei',
    'lottie-react',
  ],

  // Configure redirects for SEO
  async redirects() {
    return [
      {
        source: '/art',
        destination: '/gallery',
        permanent: false,
      },
    ];
  },

  // Rewrite rules for clean URLs
  async rewrites() {
    return [
      {
        source: '/gallery/:path*',
        destination: '/api/gallery/:path*',
      },
    ];
  },
};

export default nextConfig;