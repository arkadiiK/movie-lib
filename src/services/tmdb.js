const API_KEY = 'd11243a8db588c48ba236161fac11b2e';
const BASE_URL = 'https://api.themoviedb.org/3';

const GENRES = {
  action: 28,
  бойовик: 28,
  екшн: 28,
  adventure: 12,
  пригоди: 12,
  animation: 16,
  мультфільм: 16,
  анімація: 16,
  comedy: 35,
  комедія: 35,
  crime: 80,
  кримінал: 80,
  documentary: 99,
  документальний: 99,
  drama: 18,
  драма: 18,
  family: 10751,
  сімейний: 10751,
  fantasy: 14,
  фентезі: 14,
  фантастика: 14,
  history: 36,
  історія: 36,
  історичний: 36,
  horror: 27,
  жах: 27,
  жахи: 27,
  music: 10402,
  музика: 10402,
  mystery: 9648,
  містика: 9648,
  детектив: 9648,
  romance: 10749,
  романтика: 10749,
  мелодрама: 10749,
  'science fiction': 878,
  'sci-fi': 878,
  'наукова фантастика': 878,
  'tv movie': 10770,
  телефільм: 10770,
  thriller: 53,
  трилер: 53,
  war: 10752,
  війна: 10752,
  військовий: 10752,
  western: 37,
  вестерн: 37,
};

export const TMDB = {
  async searchMovies(query) {
    if (!query) return [];
    const cleanQuery = query.toLowerCase().trim();

    try {
      if (GENRES[cleanQuery]) {
        const genreId = GENRES[cleanQuery];
        const response = await fetch(
          `${BASE_URL}/discover/movie?api_key=${API_KEY}&language=uk-UA&sort_by=popularity.desc&with_genres=${genreId}`,
        );
        const data = await response.json();
        return data.results || [];
      }

      const response = await fetch(
        `${BASE_URL}/search/multi?api_key=${API_KEY}&language=uk-UA&query=${query}`,
      );
      const data = await response.json();

      if (!data.results) return [];

      let movies = [];

      data.results.forEach((item) => {
        if (item.media_type === 'movie') {
          movies.push(item);
        } else if (item.media_type === 'person' && item.known_for) {
          item.known_for.forEach((knownMovie) => {
            if (knownMovie.media_type === 'movie') {
              movies.push(knownMovie);
            }
          });
        }
      });

      const uniqueMovies = Array.from(new Set(movies.map((a) => a.id))).map((id) => {
        return movies.find((a) => a.id === id);
      });

      return uniqueMovies;
    } catch (error) {
      console.error('API Error (Search):', error);
      return [];
    }
  },

  async getPopular() {
    try {
      const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=uk-UA`);
      const data = await response.json();
      return data.results || [];
    } catch (error) {
      console.error('API Error (Popular):', error);
      return [];
    }
  },

  async getDetails(id) {
    try {
      const response = await fetch(
        `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=uk-UA&append_to_response=credits`,
      );
      return await response.json();
    } catch (error) {
      console.error('API Error (Details):', error);
      return null;
    }
  },

  getImageUrl(path, size = 'w500') {
    if (!path) return 'https://placehold.co/500x750/333333/ffffff?text=No+Image';
    return `https://image.tmdb.org/t/p/${size}${path}`;
  },
};
