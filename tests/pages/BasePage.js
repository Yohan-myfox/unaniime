/**
 * Base Page Object - Contient la logique commune à toutes les pages
 */
import { expect } from '@playwright/test';

export class BasePage {
  constructor(page) {
    this.page = page;
    this.baseURL = 'https://unaniime.com';
  }

  // ===== Navigation & URL =====
  async goto(path = '') {
    const url = path ? `${this.baseURL}${path}` : this.baseURL;
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
    await this.page.waitForLoadState('networkidle');
  }

  async waitForNavigation(action) {
    await Promise.all([
      this.page.waitForNavigation(),
      action(),
    ]);
  }

  // ===== Visibility & Elements =====
  async isVisible(selector) {
    try {
      return await this.page.locator(selector).isVisible({ timeout: 5000 });
    } catch {
      return false;
    }
  }

  async waitForElement(selector, timeout = 10000) {
    await this.page.locator(selector).waitFor({ state: 'visible', timeout });
  }

  async getText(selector) {
    return await this.page.locator(selector).textContent();
  }

  async getAttribute(selector, attribute) {
    return await this.page.locator(selector).getAttribute(attribute);
  }

  async click(selector) {
    await this.page.locator(selector).click();
  }

  async fill(selector, value) {
    await this.page.locator(selector).fill(value);
  }

  async typeText(selector, value) {
    await this.page.locator(selector).type(value);
  }

  // ===== Validations =====
  async expectVisible(selector) {
    await expect(this.page.locator(selector)).toBeVisible();
  }

  async expectText(selector, text) {
    await expect(this.page.locator(selector)).toContainText(text);
  }

  async expectURL(urlPattern) {
    await expect(this.page).toHaveURL(urlPattern);
  }

  // ===== Screenshots & Debug =====
  async takeScreenshot(name) {
    await this.page.screenshot({ path: `screenshots/${name}-${Date.now()}.png` });
  }

  async pauseDebug() {
    await this.page.pause();
  }

  // ===== DOM & Performance =====
  async getPageTitle() {
    return await this.page.title();
  }

  async evaluateMetrics() {
    return await this.page.evaluate(() => {
      const perf = performance.getEntriesByType('navigation')[0];
      return {
        domContentLoaded: perf?.domContentLoadedEventEnd - perf?.domContentLoadedEventStart,
        loadComplete: perf?.loadEventEnd - perf?.loadEventStart,
        firstPaint: performance.getEntriesByType('paint')[0]?.startTime,
      };
    });
  }

  // ===== Cookies =====
  async getCookie(name) {
    const cookies = await this.page.context().cookies();
    return cookies.find(c => c.name === name);
  }

  async setCookie(name, value, options = {}) {
    await this.page.context().addCookies([{
      name,
      value,
      url: this.baseURL,
      ...options,
    }]);
  }

  // ===== Wait Utilities =====
  async wait(ms) {
    await this.page.waitForTimeout(ms);
  }

  async waitForSelector(selector, timeout = 10000) {
    await this.page.waitForSelector(selector, { timeout });
  }
}
