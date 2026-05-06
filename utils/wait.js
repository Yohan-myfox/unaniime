/**
 * Wait Utilities - Attentes personnalisées
 */
import { Logger } from './logger.js';

export async function waitForElement(page, selector, timeout = 10000) {
  Logger.info(`Attente élément: ${selector}`);
  try {
    await page.waitForSelector(selector, { timeout });
    Logger.success(`Élément trouvé: ${selector}`);
  } catch (error) {
    Logger.error(`Timeout élément: ${selector}`, { timeout });
    throw error;
  }
}

export async function waitForNavigation(page, action) {
  Logger.info('Attente navigation...');
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle' }),
    action(),
  ]);
  Logger.success('Navigation complétée');
}

export async function waitForVisible(page, selector, timeout = 10000) {
  await page.locator(selector).waitFor({ state: 'visible', timeout });
  Logger.success(`Élément visible: ${selector}`);
}

export async function waitForLoadState(page, state = 'networkidle') {
  Logger.info(`Attente état: ${state}`);
  await page.waitForLoadState(state);
  Logger.success(`État atteint: ${state}`);
}

export async function waitForTimeout(ms) {
  await new Promise(resolve => setTimeout(resolve, ms));
}
