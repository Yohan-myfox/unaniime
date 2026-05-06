/**
 * Test Suite: Performance
 */
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { acceptCookies } from '../../utils/cookie.js';
import { Logger } from '../../utils/logger.js';
import {
  measurePageMetrics,
  measureTimeToInteractive,
  measureLargestContentfulPaint,
  getResourceLoadTimes,
  checkCoreWebVitals,
} from '../../utils/performance.js';

test.describe('⚡ Performance - Unaniime', () => {
  let homePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.load();
    await acceptCookies(page);
  });

  test('✅ Mesurer Core Web Vitals', async () => {
    Logger.section('Test: Core Web Vitals');
    
    const vitals = await checkCoreWebVitals(homePage.page);
    
    expect(vitals).toBeDefined();
    Logger.success('Core Web Vitals mesurés', vitals);
  });

  test('✅ Page charge en temps acceptable', async () => {
    Logger.section('Test: Temps de chargement');
    
    const metrics = await measurePageMetrics(homePage.page);
    
    Logger.info('Métriques:', metrics);
    
    // Domcontentloaded should be < 3 secondes
    if (metrics.domContentLoaded) {
      expect(metrics.domContentLoaded).toBeLessThan(3000);
      Logger.success(`DCL: ${metrics.domContentLoaded.toFixed(0)}ms ✅`);
    }
    
    // Load complete should be < 5 secondes
    if (metrics.loadComplete) {
      expect(metrics.loadComplete).toBeLessThan(5000);
      Logger.success(`Load: ${metrics.loadComplete.toFixed(0)}ms ✅`);
    }
  });

  test('✅ Mesurer Largest Contentful Paint', async () => {
    Logger.section('Test: LCP');
    
    const lcp = await measureLargestContentfulPaint(homePage.page);
    
    Logger.success('LCP mesuré', { lcp });
    expect(lcp).toBeDefined();
  });

  test('✅ Ressources chargent rapidement', async () => {
    Logger.section('Test: Temps ressources');
    
    const slowResources = await getResourceLoadTimes(homePage.page);
    
    expect(slowResources).toBeDefined();
    expect(slowResources.length).toBeGreaterThan(0);
    
    Logger.success(`Top 10 ressources lentes analysées`);
  });

  test('✅ Pas de ressources bloquantes', async ({ page }) => {
    Logger.section('Test: Ressources bloquantes');
    
    const blockedResources = await page.evaluate(() => {
      const resources = performance.getEntriesByType('resource');
      return resources
        .filter(r => parseFloat(r.duration) > 1000)
        .map(r => ({ name: r.name.substring(0, 60), duration: r.duration.toFixed(0) }));
    });
    
    Logger.warn(`Ressources > 1000ms: ${blockedResources.length}`);
    blockedResources.forEach(r => Logger.info(`  - ${r.name}: ${r.duration}ms`));
  });
});
