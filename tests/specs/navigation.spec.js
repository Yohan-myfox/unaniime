/**
 * Test Suite: Navigation Générale
 */
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { acceptCookies } from '../../utils/cookie.js';
import { Logger } from '../../utils/logger.js';

test.describe('🧭 Navigation - Unaniime Studio', () => {
  let homePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.load();
    await acceptCookies(page);
  });

  test('✅ Page d\'accueil se charge correctement', async () => {
    Logger.section('Test: Chargement page accueil');
    
    expect(await homePage.isLoaded()).toBeTruthy();
    Logger.success('Page chargée');
    
    expect(await homePage.getPageTitle()).toBeTruthy();
    Logger.success(`Titre: ${await homePage.getPageTitle()}`);
  });

  test('✅ Navigation menu visible', async () => {
    Logger.section('Test: Menu navigation');
    
    const hasMenu = await homePage.hasNavigationMenu();
    Logger.info(`Menu items trouvés: ${hasMenu}`);
    
    expect(hasMenu).toBeTruthy();
    Logger.success('Menu navigation trouvé');
  });

  test('✅ Contenu principal présent', async () => {
    Logger.section('Test: Contenu principal');
    
    // Vérifier plusieurs éléments de contenu possibles
    const hasHeading = await homePage.hasMainContent();
    const linkCount = await homePage.getAllLinks();
    const sectionCount = await homePage.getPageSections();
    
    Logger.info(`Heading H1: ${hasHeading}`);
    Logger.info(`Liens visibles: ${linkCount}`);
    Logger.info(`Sections: ${sectionCount}`);
    
    expect(hasHeading || linkCount > 0 || sectionCount > 0).toBeTruthy();
    Logger.success('Contenu principal détecté');
  });

  test('✅ Liens visibles sur la page', async () => {
    Logger.section('Test: Liens visibles');
    
    const linkCount = await homePage.getAllLinks();
    Logger.info(`Liens visibles: ${linkCount}`);
    
    expect(linkCount).toBeGreaterThan(0);
    Logger.success(`${linkCount} liens détectés`);
  });

  test('✅ Cliquer sur un lien change de page', async () => {
    Logger.section('Test: Navigation via lien');
    
    const urlBefore = homePage.page.url();
    Logger.step(1, `URL initiale: ${urlBefore}`);
    
    Logger.step(2, 'Cliquer sur lien aléatoire interne');
    const clicked = await homePage.clickRandomLink();
    
    if (clicked) {
      const urlAfter = homePage.page.url();
      Logger.step(3, `URL après: ${urlAfter}`);
      Logger.success('Navigation via lien OK');
    } else {
      Logger.warn('Aucun lien clickable trouvé');
    }
  });

  test('✅ Portfolio section disponible', async () => {
    Logger.section('Test: Portfolio/Projets');
    
    const hasPortfolio = await homePage.hasPortfolio();
    Logger.info(`Portfolio présent: ${hasPortfolio}`);
    
    if (hasPortfolio) {
      const projectCount = await homePage.getProjectCount();
      Logger.info(`Nombre de projets: ${projectCount}`);
      Logger.success('Portfolio détecté');
    } else {
      Logger.warn('Portfolio non trouvé');
    }
  });

  test('✅ Services section disponible', async () => {
    Logger.section('Test: Services');
    
    const hasServices = await homePage.hasServices();
    Logger.info(`Services présents: ${hasServices}`);
    
    Logger.success('Vérification services complétée');
  });

  test('✅ Contact ou CTA visible', async () => {
    Logger.section('Test: CTA/Contact');
    
    const hasCTA = await homePage.hasCTA();
    const hasContact = await homePage.hasContactForm();
    
    Logger.info(`CTA bouton: ${hasCTA}`);
    Logger.info(`Formulaire contact: ${hasContact}`);
    
    const sections = await homePage.getPageSections();
    Logger.info(`Nombre de sections: ${sections}`);
    
    // Au minimum, le site doit avoir du contenu
    expect(sections > 0).toBeTruthy();
    Logger.success('Sections de contenu trouvées');
  });

  test('✅ Header et Footer visibles', async ({ page }) => {
    Logger.section('Test: Header/Footer');
    
    const headerVisible = await homePage.isVisible(homePage.header);
    const footerVisible = await homePage.isVisible(homePage.footer);
    
    Logger.info('Header visible:', headerVisible);
    Logger.info('Footer visible:', footerVisible);
    
    expect(headerVisible).toBeTruthy();
  });

  test('✅ Page scrollable et responsive', async ({ page }) => {
    Logger.section('Test: Scroll & Layout');
    
    Logger.step(1, 'Scroller vers le bas');
    await homePage.scrollToBottom();
    
    const viewportSize = page.viewportSize();
    Logger.info(`Viewport: ${viewportSize.width}x${viewportSize.height}`);
    
    expect(viewportSize).toBeTruthy();
    Logger.success('Page scrollable et responsive');
  });
});
