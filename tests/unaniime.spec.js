import { test, expect } from '@playwright/test';
import { acceptCookies } from '../utils/cookie.js';

test('Unaniime - ', async ({ page }) => {

  // 1. Ouvrir site
  await page.goto('https://unaniime.com', {
    waitUntil: 'domcontentloaded'
  });

  // 2. Gérer cookies automatiquement 🍪
  await acceptCookies(page);

  // 3. Attendre stabilisation page
  await page.waitForLoadState('networkidle');

  // 4. Vérifier contenu de base
  await expect(page.locator('body')).toBeVisible();

  // 5. Récupérer liens visibles
  const links = page.locator('a:visible');
  const count = await links.count();

  console.log(`🔗 Liens visibles: ${count}`);

  expect(count).toBeGreaterThan(0);

  // 6. Cliquer sur un vrai lien
  let clicked = false;

  for (let i = 0; i < count; i++) {
    const link = links.nth(i);
    const href = await link.getAttribute('href');

    if (href && href.startsWith('http') && !href.includes('#')) {
      await link.click();
      clicked = true;
      break;
    }
  }

  expect(clicked).toBeTruthy();

  // 7. Pause debug visuel
  await page.waitForTimeout(2000);
});