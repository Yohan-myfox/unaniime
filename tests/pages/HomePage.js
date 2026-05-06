/**
 * Home Page Object - Unaniime Studio (Agence Branding)
 */
import { BasePage } from './BasePage.js';

export class HomePage extends BasePage {
  // ===== Selectors - Branding Agency =====
  get header() {
    return 'header, [role="banner"]';
  }

  get navbar() {
    return 'nav, [role="navigation"], ul';
  }

  get menuItems() {
    return 'nav a, nav li a, header a';
  }

  get mainHeading() {
    return 'h1';
  }

  get ctaButton() {
    return 'a[class*="btn"], button[class*="btn"], a[class*="cta"], a[class*="Button"]';
  }

  get portfolioSection() {
    return '[class*="portfolio"], [class*="work"], [class*="projects"], [class*="realisations"], section';
  }

  get portfolioItems() {
    return '[class*="project"], [class*="work"], [class*="case"], [class*="realisation"]';
  }

  get servicesSection() {
    return '[class*="service"], [class*="offer"], [class*="prestations"]';
  }

  get footer() {
    return 'footer, [role="contentinfo"]';
  }

  get contactForm() {
    return 'form, [class*="contact"], [class*="formulaire"]';
  }

  // ===== Actions =====
  async load() {
    await this.goto('/');
  }

  async acceptCookies() {
    const buttons = this.page.locator('button');
    const count = await buttons.count();
    
    for (let i = 0; i < count; i++) {
      const text = await buttons.nth(i).textContent();
      if (text && (text.includes('Accept') || text.includes('Accepter') || text.includes('Agree') || text.includes('Tout'))) {
        await buttons.nth(i).click();
        await this.wait(500);
        break;
      }
    }
  }

  async getMenuItems() {
    const items = this.page.locator(this.menuItems);
    return await items.count();
  }

  async getAllLinks() {
    const links = this.page.locator('a:visible');
    return await links.count();
  }

  async clickRandomLink() {
    const links = this.page.locator('a:visible');
    const count = await links.count();
    if (count > 0) {
      // Filter out external links and anchors
      let clicked = false;
      for (let i = 0; i < Math.min(count, 20); i++) {
        const href = await links.nth(i).getAttribute('href');
        if (href && !href.startsWith('#') && !href.includes('facebook') && !href.includes('linkedin') && !href.includes('instagram')) {
          try {
            await links.nth(i).click();
            await this.page.waitForLoadState('networkidle').catch(() => {});
            clicked = true;
            break;
          } catch {
            // Continue to next link
          }
        }
      }
      return clicked;
    }
    return false;
  }

  async getHeading() {
    return await this.getText(this.mainHeading);
  }

  async hasPortfolio() {
    return await this.isVisible(this.portfolioSection);
  }

  async getProjectCount() {
    const projects = this.page.locator(this.portfolioItems);
    return await projects.count();
  }

  async hasServices() {
    return await this.isVisible(this.servicesSection);
  }

  async hasContactForm() {
    return await this.isVisible(this.contactForm);
  }

  async hasCTA() {
    return await this.isVisible(this.ctaButton);
  }

  async scrollToBottom() {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await this.wait(1000);
  }

  async getPageSections() {
    return await this.page.evaluate(() => {
      const sections = document.querySelectorAll('section, [class*="section"], [class*="block"]');
      return sections.length;
    });
  }

  // ===== Validations =====
  async isLoaded() {
    return await this.isVisible(this.header);
  }

  async hasNavigationMenu() {
    const items = await this.getMenuItems();
    return items > 0;
  }

  async hasMainContent() {
    return await this.isVisible(this.mainHeading);
  }
}

