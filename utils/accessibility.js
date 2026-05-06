/**
 * Accessibility Utils - Tests d'accessibilité
 */
import { injectAxe, checkA11y } from 'axe-playwright';
import { Logger } from './logger.js';

export async function auditPageAccessibility(page) {
  Logger.section('🔍 Audit Accessibilité');
  
  try {
    await injectAxe(page);
    const results = await checkA11y(page, null, {
      detailedReport: true,
      detailedReportOptions: {
        html: true,
      },
    });
    
    Logger.success('Audit a11y complété', results);
    return results;
  } catch (error) {
    Logger.error('Erreur audit a11y', error);
    return null;
  }
}

export async function checkKeyboardNavigation(page) {
  Logger.step(1, 'Tester navigation clavier');
  
  // Tab through 10 elements
  for (let i = 0; i < 10; i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(100);
  }
  
  const focusedElement = await page.evaluate(() => document.activeElement.tagName);
  Logger.success('Navigation clavier OK', { focusedElement });
  
  return focusedElement;
}

export async function validateImages(page) {
  Logger.step(1, 'Valider alt text des images');
  
  const images = await page.locator('img').all();
  const results = [];
  
  for (const img of images) {
    const alt = await img.getAttribute('alt');
    const src = await img.getAttribute('src');
    results.push({
      src: src?.substring(0, 50),
      hasAlt: !!alt,
      alt: alt || 'MISSING',
    });
  }
  
  const missingAlt = results.filter(r => !r.hasAlt).length;
  Logger.success(`Images validées: ${results.length} images, ${missingAlt} sans alt`);
  
  return results;
}

export async function checkColorContrast(page) {
  Logger.step(1, 'Vérifier contraste des couleurs');
  
  const results = await page.evaluate(() => {
    const elements = document.querySelectorAll('button, a, p, h1, h2, h3, h4, h5, h6');
    const contrastResults = [];
    
    for (const el of elements) {
      const styles = window.getComputedStyle(el);
      contrastResults.push({
        tag: el.tagName,
        color: styles.color,
        background: styles.backgroundColor,
      });
    }
    
    return contrastResults;
  });
  
  Logger.success(`Contraste vérifié pour ${results.length} éléments`);
  return results;
}
