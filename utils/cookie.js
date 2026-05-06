import { Logger } from './logger.js';

export async function acceptCookies(page) {
  Logger.step(1, 'Accepter cookies');
  
  try {
    const button = page.getByRole('button', {
      name: /accepter|accept|tout|agree/i
    });

    if (await button.isVisible({ timeout: 3000 })) {
      await button.click();
      Logger.success('Cookies acceptés');
      return true;
    }
  } catch (e) {
    Logger.warn('Pas de popup cookies détecté');
  }
  
  return false;
}

export async function getCookies(page) {
  return await page.context().cookies();
}

export async function setCookie(page, name, value, options = {}) {
  await page.context().addCookies([{
    name,
    value,
    url: 'https://unaniime.com',
    ...options,
  }]);
}

export async function clearCookies(page) {
  await page.context().clearCookies();
}