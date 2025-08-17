import { chromium, type FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig) {
  console.log('🎌 Setting up E2E environment for Japanese Aesthetic Art Blog...');
  
  // Create a browser instance for setup
  const browser = await chromium.launch();
  const context = await browser.newContext({
    locale: 'ja-JP',
    timezoneId: 'Asia/Tokyo',
  });
  const page = await context.newPage();
  
  try {
    // Health check - ensure the application is running
    const baseURL = config.projects[0]?.use?.baseURL || 'http://localhost:3000';
    console.log(`🔍 Checking application health at ${baseURL}...`);
    
    // Try to reach the application with retries
    let attempts = 0;
    const maxAttempts = 10;
    let isHealthy = false;
    
    while (attempts < maxAttempts && !isHealthy) {
      try {
        const response = await page.goto(baseURL, { 
          waitUntil: 'networkidle',
          timeout: 10000 
        });
        
        if (response?.ok()) {
          isHealthy = true;
          console.log('✅ Application is healthy and responsive');
        } else {
          throw new Error(`HTTP ${response?.status()}`);
        }
      } catch (error) {
        attempts++;
        console.log(`⏳ Attempt ${attempts}/${maxAttempts} failed: ${error}`);
        
        if (attempts < maxAttempts) {
          await new Promise(resolve => setTimeout(resolve, 2000));
        }
      }
    }
    
    if (!isHealthy) {
      throw new Error(`Application is not responding after ${maxAttempts} attempts`);
    }
    
    // Setup test data and environment
    console.log('📝 Setting up test environment...');
    
    // Create test storage state for authenticated tests (if needed)
    await page.evaluate(() => {
      // Set up localStorage for tests
      localStorage.setItem('test-mode', 'true');
      localStorage.setItem('japanese-aesthetic-testing', 'enabled');
      localStorage.setItem('animation-testing', 'enabled');
      localStorage.setItem('performance-monitoring', 'enabled');
      
      // Disable analytics in test mode
      localStorage.setItem('analytics-disabled', 'true');
      
      // Set Japanese locale preferences
      localStorage.setItem('preferred-locale', 'ja');
      localStorage.setItem('preferred-timezone', 'Asia/Tokyo');
      
      // Cultural aesthetic preferences for testing
      localStorage.setItem('aesthetic-preferences', JSON.stringify({
        ma: { enabled: true, spacing: 'comfortable' },
        wabiSabi: { enabled: true, timing: 'natural' },
        kanso: { enabled: true, minimalism: 'essential' },
        season: 'spring',
        colorPalette: 'traditional',
      }));
    });
    
    // Save storage state for tests
    await context.storageState({ path: 'test-results/storage-state.json' });
    
    // Performance baseline measurements
    console.log('📊 Establishing performance baselines...');
    
    // Navigate to main gallery page for baseline measurements
    await page.goto(`${baseURL}/gallery`);
    await page.waitForLoadState('networkidle');
    
    // Measure initial page load performance
    const performanceMetrics = await page.evaluate(() => {
      return new Promise((resolve) => {
        // Wait for next paint to get accurate metrics
        requestAnimationFrame(() => {
          const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
          const paintEntries = performance.getEntriesByType('paint');
          
          const metrics = {
            domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
            loadComplete: navigation.loadEventEnd - navigation.loadEventStart,
            firstPaint: paintEntries.find(entry => entry.name === 'first-paint')?.startTime || 0,
            firstContentfulPaint: paintEntries.find(entry => entry.name === 'first-contentful-paint')?.startTime || 0,
            totalLoadTime: navigation.loadEventEnd - navigation.fetchStart,
          };
          
          resolve(metrics);
        });
      });
    });
    
    console.log('⚡ Performance Baselines:');
    console.log(`   DOM Content Loaded: ${performanceMetrics.domContentLoaded}ms`);
    console.log(`   Load Complete: ${performanceMetrics.loadComplete}ms`);
    console.log(`   First Paint: ${performanceMetrics.firstPaint}ms`);
    console.log(`   First Contentful Paint: ${performanceMetrics.firstContentfulPaint}ms`);
    console.log(`   Total Load Time: ${performanceMetrics.totalLoadTime}ms`);
    
    // Test Three.js WebGL capabilities
    console.log('🎮 Testing WebGL capabilities...');
    const webglSupported = await page.evaluate(() => {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      return !!gl;
    });
    
    if (webglSupported) {
      console.log('✅ WebGL support detected - 3D gallery tests will run');
    } else {
      console.warn('⚠️  WebGL not supported - 3D gallery tests will be skipped');
    }
    
    // Test animation performance capabilities
    console.log('🎬 Testing animation capabilities...');
    const animationSupport = await page.evaluate(() => {
      const testEl = document.createElement('div');
      testEl.style.transform = 'translateZ(0)';
      return {
        transforms: 'transform' in testEl.style,
        transitions: 'transition' in testEl.style,
        animations: 'animation' in testEl.style,
        willChange: 'willChange' in testEl.style,
      };
    });
    
    console.log('🎯 Animation Support:');
    console.log(`   CSS Transforms: ${animationSupport.transforms ? '✅' : '❌'}`);
    console.log(`   CSS Transitions: ${animationSupport.transitions ? '✅' : '❌'}`);
    console.log(`   CSS Animations: ${animationSupport.animations ? '✅' : '❌'}`);
    console.log(`   Will-Change: ${animationSupport.willChange ? '✅' : '❌'}`);
    
    // Setup accessibility testing environment
    console.log('♿ Setting up accessibility testing...');
    await page.addInitScript(() => {
      // Inject axe-core for accessibility testing
      window.__AXE_TESTING__ = true;
    });
    
    // Test Japanese font rendering
    console.log('🇯🇵 Testing Japanese typography...');
    const fontSupport = await page.evaluate(() => {
      const testText = 'テスト文字列 - 漢字ひらがなカタカナ';
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      if (!ctx) return false;
      
      ctx.font = '16px "Noto Sans JP", "Hiragino Kaku Gothic ProN", sans-serif';
      const metrics = ctx.measureText(testText);
      
      return {
        supported: metrics.width > 0,
        width: metrics.width,
        testText,
      };
    });
    
    if (fontSupport.supported) {
      console.log('✅ Japanese typography support confirmed');
    } else {
      console.warn('⚠️  Japanese font rendering may be limited');
    }
    
    // Create test report directory
    console.log('📁 Creating test report directories...');
    
    // Global environment variables for tests
    process.env.E2E_BASE_URL = baseURL;
    process.env.E2E_WEBGL_SUPPORTED = webglSupported.toString();
    process.env.E2E_FONT_SUPPORT = fontSupport.supported.toString();
    process.env.E2E_PERFORMANCE_BASELINE = JSON.stringify(performanceMetrics);
    
    console.log('✅ E2E environment setup complete');
    console.log('🎯 Ready for comprehensive end-to-end testing');
    
  } catch (error) {
    console.error('❌ E2E setup failed:', error);
    throw error;
  } finally {
    await context.close();
    await browser.close();
  }
}

export default globalSetup;