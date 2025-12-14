import { TMDB } from '../services/tmdb.js';

export class HomePage extends HTMLElement {
  constructor() {
    super();
    this.movies = [];
  }

  async connectedCallback() {
    this.classList.add('ion-page');
    this.render();

    await this.loadMovies();

    const searchbar = this.querySelector('ion-searchbar');
    searchbar.addEventListener('ionInput', (ev) => this.handleInput(ev));
  }

  async handleInput(ev) {
    const query = ev.target.value;
    if (query && query.trim() !== '') {
      await this.loadMovies(query);
    } else {
      await this.loadMovies();
    }
  }

  async loadMovies(query = null) {
    const loading = this.querySelector('#loading-spinner');
    const grid = this.querySelector('#movie-grid');

    if (loading) loading.style.display = 'block';
    if (grid) grid.style.display = 'none';

    try {
      if (query) {
        this.movies = await TMDB.searchMovies(query);
      } else {
        this.movies = await TMDB.getPopular();
      }
      this.updateGrid();
    } catch (error) {
      console.error('Помилка:', error);
    } finally {
      if (loading) loading.style.display = 'none';
      if (grid) grid.style.display = 'flex';
    }
  }

  updateGrid() {
    const row = this.querySelector('#movie-row');
    if (!row) return;
    row.innerHTML = '';

    if (this.movies.length === 0) {
      row.innerHTML =
        '<div style="width:100%; text-align:center; padding: 50px; color: #666;">Фільмів не знайдено 😢</div>';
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
               <img src="${poster}" alt="${movie.title}" style="width: 100%; aspect-ratio: 2/3; object-fit: cover;" loading="lazy" />
               <div style="position: absolute; top: 6px; right: 6px;">
                 <ion-badge color="${movie.vote_average >= 7 ? 'success' : 'warning'}" style="opacity: 0.9;">
                    ${movie.vote_average.toFixed(1)}
                 </ion-badge>
               </div>
            </div>
            <ion-card-header>
              <ion-card-subtitle style="color: var(--ion-color-primary);">${year}</ion-card-subtitle>
              <ion-card-title style="font-size: 0.95rem; font-weight: 600;">${movie.title}</ion-card-title>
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
        
        <ion-toolbar style="--min-height: 70px; display: flex; align-items: center;">
          <ion-title style="
                font-size: 2.2rem; 
                font-weight: 900; 
                letter-spacing: 3px; 
                padding-top: 10px;">
            MOVIE<span style="color: var(--ion-color-primary);">LIB</span>
          </ion-title>
          
          <ion-buttons slot="end" style="margin-right: 10px;">
            <ion-button href="/wishlist">
                <ion-icon slot="icon-only" name="heart" color="primary" style="font-size: 28px;"></ion-icon>
            </ion-button>
          </ion-buttons>
        </ion-toolbar>

        <ion-toolbar>
            <ion-searchbar 
                placeholder="Знайти фільм..." 
                debounce="500" 
                animated="true"
                search-icon="search-circle"
                class="custom-search">
            </ion-searchbar>
        </ion-toolbar>
      </ion-header>

      <ion-content fullscreen>
        <div id="loading-spinner" style="text-align: center; margin-top: 50px; display: none;">
           <ion-spinner name="crescent" color="primary"></ion-spinner>
        </div>

        <ion-grid class="ion-padding-bottom">
          <ion-row id="movie-row"></ion-row>
        </ion-grid>
      </ion-content>
    `;
  }
}

customElements.define('home-page', HomePage);
