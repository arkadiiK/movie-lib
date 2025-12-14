import { TMDB } from '../services/tmdb.js';
import { WishlistService } from '../services/storage.js';
import { Share } from '@capacitor/share';

export class MovieDetails extends HTMLElement {
  constructor() {
    super();
    this.movie = null;
    this._id = null;
  }

  set id(value) {
    this._id = value;
    if (this.isConnected) {
        this.loadMovie(value);
    }
  }

  get id() {
    return this._id;
  }

  async connectedCallback() {
    this.classList.add('ion-page');
    if (this._id) {
        await this.loadMovie(this._id);
    }
  }

  async loadMovie(id) {
    this.innerHTML = `
        <ion-header translucent="true">
            <ion-toolbar>
                <ion-buttons slot="start"><ion-back-button default-href="/" color="light"></ion-back-button></ion-buttons>
                <ion-title>Завантаження...</ion-title>
            </ion-toolbar>
        </ion-header>
        <ion-content class="ion-padding">
            <div style="text-align:center; margin-top:50px;"><ion-spinner color="primary"></ion-spinner></div>
        </ion-content>
    `;
    
    this.movie = await TMDB.getDetails(id);
    const isSaved = await WishlistService.isInWishlist(Number(id));
    
    this.render(isSaved);
  }

  async shareMovie() {
    if (!this.movie) return;

    try {
        await Share.share({
            title: this.movie.title,
            text: `Дивись, який фільм я знайшов: ${this.movie.title}! Рейтинг: ${this.movie.vote_average}`,
            url: `https://www.themoviedb.org/movie/${this.movie.id}`,
            dialogTitle: 'Поділитися фільмом',
        });
    } catch (error) {
        console.log('User cancelled share', error);
    }
  }

  async toggleWishlist() {
    if (!this.movie) return;
    const isAdded = await WishlistService.toggleMovie(this.movie);
    
    const toast = document.createElement('ion-toast');
    toast.message = isAdded ? 'Додано в обране ❤️' : 'Видалено з обраного 💔';
    toast.duration = 2000;
    toast.position = 'bottom';
    toast.color = isAdded ? 'success' : 'medium';
    
    document.body.appendChild(toast);
    await toast.present();
    this.updateFab(isAdded);
  }

  updateFab(isSaved) {
      const fabBtn = this.querySelector('#btn-wishlist');
      const icon = fabBtn.querySelector('ion-icon');
      if (fabBtn && icon) {
          fabBtn.color = isSaved ? 'danger' : 'light';
          icon.name = isSaved ? 'heart' : 'heart-outline';
      }
  }

  render(isSaved) {
    if (!this.movie) {
        this.innerHTML = `<ion-content class="ion-padding"><h2>Фільм не знайдено</h2></ion-content>`;
        return;
    }

    const backdrop = this.movie.backdrop_path 
        ? TMDB.getImageUrl(this.movie.backdrop_path, 'original') 
        : null;
    const poster = TMDB.getImageUrl(this.movie.poster_path);
    const genres = this.movie.genres ? this.movie.genres.map(g => g.name).join(', ') : 'Жанр не вказано';
    const year = this.movie.release_date ? this.movie.release_date.split('-')[0] : 'N/A';
    
    let actorsHtml = '';
    if (this.movie.credits && this.movie.credits.cast) {
        const topCast = this.movie.credits.cast.slice(0, 10);
        actorsHtml = topCast.map(actor => {
            const photo = actor.profile_path 
                ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                : 'https://placehold.co/100x100/333/fff?text=?';
            
            return `
                <div style="display: inline-block; width: 80px; margin-right: 15px; text-align: center; vertical-align: top;">
                    <img src="${photo}" style="width: 70px; height: 70px; border-radius: 50%; object-fit: cover; border: 2px solid #333;" />
                    <div style="font-size: 0.7rem; margin-top: 5px; color: #ddd; white-space: normal; line-height: 1.2;">
                        ${actor.name}
                    </div>
                </div>
            `;
        }).join('');
    }

    this.innerHTML = `
      <ion-header class="ion-no-border" translucent="true">
        <ion-toolbar style="--background: transparent; position: absolute; top: 0; z-index: 10;">
          <ion-buttons slot="start">
            <ion-back-button default-href="/" color="light" style="background: rgba(0,0,0,0.5); border-radius: 50%; width: 40px; height: 40px;"></ion-back-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>

      <ion-content fullscreen>
        ${backdrop ? `
        <div style="
            width: 100%; 
            height: 40vh; 
            background-image: url('${backdrop}'); 
            background-size: cover; 
            background-position: center;
            position: relative;">
            <div style="position: absolute; bottom: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(to bottom, transparent 0%, var(--ion-background-color) 100%);"></div>
        </div>
        ` : ''}

        <div class="ion-padding" style="margin-top: -60px; position: relative; z-index: 2;">
            <ion-grid>
                <ion-row>
                    <ion-col size="4">
                        <img src="${poster}" style="border-radius: 12px; box-shadow: 0 8px 20px rgba(0,0,0,0.7);" />
                    </ion-col>
                    <ion-col size="8" style="display: flex; flex-direction: column; justify-content: flex-end; padding-bottom: 10px;">
                        <h1 style="margin: 0; font-size: 1.8rem; font-weight: 800; text-shadow: 0 2px 4px rgba(0,0,0,0.5); line-height: 1.1;">${this.movie.title}</h1>
                        <p style="color: #aaa; margin-top: 8px; font-size: 0.9rem;">${year} • ${this.movie.runtime} хв</p>
                        
                        <div style="margin-top: 10px; display: flex; align-items: center; gap: 10px;">
                            <ion-chip color="primary">
                                <ion-icon name="star"></ion-icon>
                                <ion-label>${this.movie.vote_average.toFixed(1)}</ion-label>
                            </ion-chip>
                        </div>
                    </ion-col>
                </ion-row>
            </ion-grid>

            <h3 style="margin-top: 20px; font-weight: 700;">Сюжет</h3>
            <p style="line-height: 1.6; color: #ccc; font-size: 0.95rem;">
                ${this.movie.overview || 'Опис українською мовою відсутній.'}
            </p>

            <h3 style="margin-top: 25px; font-weight: 700;">У ролях</h3>
            <div style="
                width: 100%; 
                overflow-x: auto; 
                white-space: nowrap; 
                padding-bottom: 15px; 
                -webkit-overflow-scrolling: touch;">
                ${actorsHtml || '<p style="color: #666">Інформація про акторів відсутня</p>'}
            </div>
            
            <div style="margin-top: 20px; padding: 15px; background: #1f1f1f; border-radius: 12px;">
                <p style="font-size: 0.9rem; color: #aaa; margin: 0;">
                    <strong style="color: white;">Жанри:</strong> ${genres}
                </p>
            </div>

            <div style="height: 100px;"></div>
        </div>

        <ion-fab vertical="bottom" horizontal="end" slot="fixed" style="margin-bottom: 20px; margin-right: 10px;">
            <ion-fab-button color="dark">
                <ion-icon name="chevron-up-circle"></ion-icon>
            </ion-fab-button>
            <ion-fab-list side="top">
                <ion-fab-button id="btn-share" color="secondary">
                    <ion-icon name="share-social"></ion-icon>
                </ion-fab-button>
                <ion-fab-button id="btn-wishlist" color="${isSaved ? 'danger' : 'light'}">
                    <ion-icon name="${isSaved ? 'heart' : 'heart-outline'}"></ion-icon>
                </ion-fab-button>
            </ion-fab-list>
        </ion-fab>

      </ion-content>
    `;

    this.querySelector('#btn-wishlist').addEventListener('click', () => this.toggleWishlist());
    this.querySelector('#btn-share').addEventListener('click', () => this.shareMovie());
  }
}

customElements.define('movie-details', MovieDetails);