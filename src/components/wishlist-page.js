import { TMDB } from '../services/tmdb.js';
import { WishlistService } from '../services/storage.js';

export class WishlistPage extends HTMLElement {
  constructor() {
    super();
    this.movies = [];
  }

  async connectedCallback() {
    this.classList.add('ion-page');
    this.render();

    this.addEventListener('ionViewWillEnter', () => {
      this.loadWishlist();
    });

    this.loadWishlist();
  }

  async loadWishlist() {
    this.movies = await WishlistService.getWishlist();
    this.updateGrid();
  }

  updateGrid() {
    const row = this.querySelector('#wishlist-row');
    if (!row) return;

    row.innerHTML = '';

    if (this.movies.length === 0) {
      row.innerHTML = `
                <div style="width:100%; height: 60vh; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align:center; color: #666;">
                    <ion-icon name="heart-dislike-outline" style="font-size: 80px; margin-bottom: 20px; opacity: 0.5;"></ion-icon>
                    <h3>Список порожній</h3>
                    <p>Тут будуть ваші улюблені фільми</p>
                </div>`;
      return;
    }

    const html = this.movies
      .map((movie) => {
        const poster = TMDB.getImageUrl(movie.poster_path);
        const year = movie.release_date ? movie.release_date.split('-')[0] : 'N/A';

        return `
            <ion-col size="6" size-md="4" size-lg="3">
              <ion-card href="/movie/${movie.id}" button mode="ios">
                <div style="position: relative;">
                   <img src="${poster}" style="width: 100%; aspect-ratio: 2/3; object-fit: cover;" />
                </div>
                <ion-card-header>
                  <ion-card-subtitle style="color: var(--ion-color-primary);">${year}</ion-card-subtitle>
                  <ion-card-title style="font-size: 0.9rem;">${movie.title}</ion-card-title>
                </ion-card-header>
              </ion-card>
            </ion-col>
            `;
      })
      .join('');

    row.innerHTML = html;
  }

  render() {
    this.innerHTML = `
        <ion-header class="ion-no-border">
            <ion-toolbar>
                <ion-buttons slot="start">
                    <ion-back-button default-href="/" text="Головна" color="light"></ion-back-button>
                </ion-buttons>
                <ion-title>Моє Обране</ion-title>
            </ion-toolbar>
        </ion-header>

        <ion-content fullscreen>
            <ion-grid>
                <ion-row id="wishlist-row"></ion-row>
            </ion-grid>
        </ion-content>
        `;
  }
}

customElements.define('wishlist-page', WishlistPage);
