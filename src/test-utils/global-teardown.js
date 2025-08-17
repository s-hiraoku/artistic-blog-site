// Global teardown for Jest tests
const { performance } = require('perf_hooks');

module.exports = async () => {
  console.log('🧹 Cleaning up TDD Environment...');
  
  // Calculate total test execution time
  if (global.__TEST_START_TIME__) {
    const totalTime = performance.now() - global.__TEST_START_TIME__;
    console.log(`⏱️  Total test execution time: ${(totalTime / 1000).toFixed(2)}s`);
  }
  
  // Memory usage report
  if (process.memoryUsage && global.__INITIAL_MEMORY__) {
    const finalMemory = process.memoryUsage();
    const initialMemory = global.__INITIAL_MEMORY__;
    
    const heapUsedDiff = finalMemory.heapUsed - initialMemory.heapUsed;
    const heapTotalDiff = finalMemory.heapTotal - initialMemory.heapTotal;
    
    console.log('💾 Memory Usage Report:');
    console.log(`   Initial heap: ${(initialMemory.heapUsed / 1024 / 1024).toFixed(2)}MB`);
    console.log(`   Final heap: ${(finalMemory.heapUsed / 1024 / 1024).toFixed(2)}MB`);
    console.log(`   Heap diff: ${(heapUsedDiff / 1024 / 1024).toFixed(2)}MB`);
    console.log(`   Total heap: ${(finalMemory.heapTotal / 1024 / 1024).toFixed(2)}MB`);
    
    // Warn about potential memory leaks
    if (heapUsedDiff > 50 * 1024 * 1024) { // 50MB threshold
      console.warn(`⚠️  Potential memory leak detected: ${(heapUsedDiff / 1024 / 1024).toFixed(2)}MB increase`);
    }
  }
  
  // Performance marks summary
  if (global.__PERFORMANCE_MARKS__ && global.__PERFORMANCE_MARKS__.size > 0) {
    console.log('📊 Performance Marks Summary:');
    for (const [mark, time] of global.__PERFORMANCE_MARKS__.entries()) {
      console.log(`   ${mark}: ${time.toFixed(2)}ms`);
    }
  }
  
  // Coverage report summary
  if (global.__COVERAGE_TRACKING__) {
    const tracking = global.__COVERAGE_TRACKING__;
    console.log('📋 Component Coverage Summary:');
    console.log(`   Japanese components tested: ${tracking.japaneseComponents.size}`);
    console.log(`   Art components tested: ${tracking.artComponents.size}`);
    console.log(`   Three.js components tested: ${tracking.threeJsComponents.size}`);
    console.log(`   Animation libraries tested: ${tracking.animationLibraries.size}`);
    console.log(`   Cultural validations: ${tracking.culturalValidations.size}`);
    
    // Check if we met our testing goals
    const totalComponents = tracking.japaneseComponents.size + 
                           tracking.artComponents.size + 
                           tracking.threeJsComponents.size;
    
    if (totalComponents > 0) {
      console.log(`✅ Component coverage achieved: ${totalComponents} components tested`);
    } else {
      console.warn('⚠️  No components were tested in this run');
    }
  }
  
  // Japanese aesthetic testing summary
  if (global.__JAPANESE_AESTHETIC_TESTING__) {
    console.log('🎌 Japanese Aesthetic Testing Summary:');
    console.log('   Ma (間) spacing validation: ✓ Configured');
    console.log('   Wabi-sabi timing validation: ✓ Configured');
    console.log('   Kanso minimalism validation: ✓ Configured');
    console.log('   Cultural color palette: ✓ Available');
  }
  
  // Animation testing summary
  if (global.__ANIMATION_TESTING__) {
    console.log('🎬 Animation Testing Summary:');
    console.log('   Animation controls: ✓ Available');
    console.log('   Performance targeting: 60fps');
    console.log('   Multi-library support: ✓ Enabled');
  }
  
  // Three.js testing summary
  if (global.__THREE_JS_TESTING__) {
    console.log('🎮 Three.js Testing Summary:');
    console.log('   WebGL mocking: ✓ Configured');
    console.log('   Performance targets: ✓ Set');
    console.log('   Virtual gallery support: ✓ Ready');
  }
  
  // Clean up global variables
  delete global.__TEST_START_TIME__;
  delete global.__INITIAL_MEMORY__;
  delete global.__PERFORMANCE_MARKS__;
  delete global.__TEST_PERFORMANCE__;
  delete global.__COVERAGE_TRACKING__;
  delete global.__JAPANESE_AESTHETIC_TESTING__;
  delete global.__ANIMATION_TESTING__;
  delete global.__THREE_JS_TESTING__;
  delete global.__MOCK_SERVICES__;
  delete global.__TEST_INTL__;
  
  // Final cleanup
  if (typeof gc !== 'undefined') {
    gc(); // Force garbage collection if available
  }
  
  console.log('✅ TDD Environment cleanup complete');
  console.log('🎯 Ready for next TDD cycle');
};