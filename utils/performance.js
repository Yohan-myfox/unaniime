/**
 * Performance Utils - Mesures de performance
 */
import { Logger } from './logger.js';

export async function measurePageMetrics(page) {
  Logger.section('⚡ Métriques de Performance');
  
  const metrics = await page.evaluate(() => {
    const navigation = performance.getEntriesByType('navigation')[0];
    const paint = performance.getEntriesByType('paint');
    
    return {
      // Navigation Timing
      domContentLoaded: navigation?.domContentLoadedEventEnd - navigation?.domContentLoadedEventStart,
      loadComplete: navigation?.loadEventEnd - navigation?.loadEventStart,
      domInteractive: navigation?.domInteractive - navigation?.fetchStart,
      
      // Paint Timing
      firstPaint: paint.find(p => p.name === 'first-paint')?.startTime,
      firstContentfulPaint: paint.find(p => p.name === 'first-contentful-paint')?.startTime,
      
      // Resource Timing
      resourceCount: performance.getEntriesByType('resource').length,
    };
  });
  
  Logger.info('Core Metrics:', metrics);
  return metrics;
}

export async function measureTimeToInteractive(page) {
  Logger.step(1, 'Mesurer Time to Interactive');
  
  const tti = await page.evaluate(() => {
    return new Promise((resolve) => {
      if ('PerformanceObserver' in window) {
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.name === 'first-input') {
              resolve(entry.startTime);
              observer.disconnect();
            }
          }
        });
        
        observer.observe({ entryTypes: ['first-input'] });
        
        // Fallback timeout
        setTimeout(() => resolve(null), 5000);
      } else {
        resolve(null);
      }
    });
  });
  
  Logger.success('TTI mesuré', { tti });
  return tti;
}

export async function measureLargestContentfulPaint(page) {
  Logger.step(1, 'Mesurer LCP (Largest Contentful Paint)');
  
  const lcp = await page.evaluate(() => {
    return new Promise((resolve) => {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        resolve(lastEntry?.renderTime || lastEntry?.loadTime);
      });
      
      observer.observe({ entryTypes: ['largest-contentful-paint'] });
      
      setTimeout(() => resolve(null), 5000);
    });
  });
  
  Logger.success('LCP mesuré', { lcp });
  return lcp;
}

export async function getResourceLoadTimes(page) {
  Logger.step(1, 'Récupérer timing des ressources');
  
  const resources = await page.evaluate(() => {
    return performance.getEntriesByType('resource').map(r => ({
      name: r.name.substring(0, 80),
      duration: r.duration.toFixed(2),
      transferSize: r.transferSize,
      decodedBodySize: r.decodedBodySize,
    }))
    .sort((a, b) => parseFloat(b.duration) - parseFloat(a.duration))
    .slice(0, 10);
  });
  
  Logger.success('Top 10 ressources lentes:', resources);
  return resources;
}

export async function checkCoreWebVitals(page) {
  Logger.section('📊 Core Web Vitals');
  
  const vitals = await page.evaluate(() => {
    return new Promise((resolve) => {
      let lcp = 0, fid = 0, cls = 0;
      
      // LCP
      new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          lcp = entry.renderTime || entry.loadTime;
        });
      }).observe({ entryTypes: ['largest-contentful-paint'] });
      
      // CLS
      new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          if (!entry.hadRecentInput) cls += entry.value;
        });
      }).observe({ entryTypes: ['layout-shift'] });
      
      setTimeout(() => {
        resolve({ lcp: lcp?.toFixed(0), cls: cls?.toFixed(3) });
      }, 3000);
    });
  });
  
  Logger.info('Core Web Vitals:', vitals);
  return vitals;
}
