const API_KEY = '597ac833477d5a1ee1e36d5d5b81696d';
const API_URL = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=pt-BR&page=1`;
const IMG_PATH = 'https://image.tmdb.org/t/p/w500';
const SEARCH_API = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=pt-BR&query=`;

const movieContainer = document.getElementById('movieContainer');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const themeToggle = document.getElementById('themeToggle');

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark');
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

searchBtn.addEventListener('click', () => {
  const query = searchInput.value.trim();
  if (query) {
    getMovies(SEARCH_API + query);
  }
});

searchInput.addEventListener('keyup', (e) => {
  if (e.key === 'Enter') {
    searchBtn.click();
  } 
});

async function getMovies(url) {
  movieContainer.innerHTML = '<p>Carregando...</p>';
  const res = await fetch(url);
  const data = await res.json();

  if (data.results.length === 0) {
    movieContainer.innerHTML = '<p>Nenhum filme encontrado 😢</p>';
    return;
  }

  showMovies(data.results);
}

function showMovies(movies) {
  movieContainer.innerHTML = '';

  movies.forEach(movie => {
    const { title, poster_path, vote_average, overview } = movie;

    const movieEl = document.createElement('div');
    movieEl.classList.add('movie');

    movieEl.innerHTML = `
      <img src="${poster_path ? IMG_PATH + poster_path : 'https://via.placeholder.com/200x300?text=Sem+Imagem'}" alt="${title}">
      <div class="movie-info">
        <h3>${title}</h3>
        <p>⭐ ${vote_average.toFixed(1)}</p>
        <p>${overview.substring(0, 80)}...</p>
      </div>
    `;

    movieContainer.appendChild(movieEl);
  });
}

getMovies(API_URL);