import { Preferences } from '@capacitor/preferences';

const KEY = 'movie_wishlist';

export const WishlistService = {
  async getWishlist() {
    const { value } = await Preferences.get({ key: KEY });
    return value ? JSON.parse(value) : [];
  },

  async isInWishlist(id) {
    const list = await this.getWishlist();
    return list.some((m) => m.id === id);
  },

  async toggleMovie(movie) {
    let list = await this.getWishlist();
    const index = list.findIndex((m) => m.id === movie.id);

    if (index >= 0) {
      list.splice(index, 1);
    } else {
      list.push({
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        vote_average: movie.vote_average,
        release_date: movie.release_date,
      });
    }

    await Preferences.set({
      key: KEY,
      value: JSON.stringify(list),
    });

    return index === -1;
  },
};
