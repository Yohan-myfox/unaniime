/**
 * Anime Detail Page Object
 */
import { BasePage } from './BasePage.js';

export class AnimeDetailPage extends BasePage {
  // ===== Selectors =====
  get title() {
    return 'h1, [data-testid="anime-title"]';
  }

  get synopsis() {
    return '[data-testid="synopsis"], .synopsis, p[class*="description"]';
  }

  get cover() {
    return 'img[alt*="cover" i], img[alt*="poster" i], [data-testid="anime-cover"]';
  }

  get rating() {
    return '[data-testid="rating"], .rating, [class*="score"]';
  }

  get episodes() {
    return '[data-testid="episodes"], .episodes, [class*="episode"]';
  }

  get genre() {
    return '[data-testid="genre"], .genre, [class*="genre"]';
  }

  get backButton() {
    return 'a[href*="/"]', 'button:has-text("Back"), button:has-text("Retour")';
  }

  // ===== Actions =====
  async load(animeId) {
    await this.goto(`/anime/${animeId}`);
  }

  async getAnimeName() {
    return await this.getText(this.title);
  }

  async getSynopsis() {
    return await this.getText(this.synopsis);
  }

  async getGenres() {
    const genreElements = this.page.locator(this.genre);
    const count = await genreElements.count();
    const genres = [];
    for (let i = 0; i < count; i++) {
      genres.push(await genreElements.nth(i).textContent());
    }
    return genres;
  }

  async getRating() {
    return await this.getText(this.rating);
  }

  async getEpisodeCount() {
    return await this.getText(this.episodes);
  }

  async goBack() {
    await this.page.goBack();
    await this.page.waitForLoadState('networkidle');
  }

  async getAllAnimeInfo() {
    return {
      title: await this.getAnimeName(),
      synopsis: await this.getSynopsis(),
      genres: await this.getGenres(),
      rating: await this.getRating(),
      episodes: await this.getEpisodeCount(),
    };
  }

  // ===== Validations =====
  async isLoaded() {
    return await this.isVisible(this.title);
  }

  async hasSynopsis() {
    return await this.isVisible(this.synopsis);
  }

  async hasCover() {
    return await this.isVisible(this.cover);
  }
}
