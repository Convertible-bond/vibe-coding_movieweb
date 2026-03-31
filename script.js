const API_URL = "https://api.themoviedb.org/3/movie/now_playing?api_key=5832ddceb83df70c28f1039ddf8fe619&language=ko-KR&page=1";
const POSTER_BASE_URL = "https://image.tmdb.org/t/p/w500";
const DETAIL_BASE_URL = "https://www.themoviedb.org/movie/";

const statusEl = document.getElementById("status");
const movieGridEl = document.getElementById("movie-grid");

function createMovieCard(movie) {
  const movieCard = document.createElement("a");
  movieCard.className = "movie-card";
  movieCard.href = `${DETAIL_BASE_URL}${movie.id}`;
  movieCard.target = "_blank";
  movieCard.rel = "noopener noreferrer";
  movieCard.setAttribute("aria-label", `${movie.title} 상세 정보 보기`);

  const posterMarkup = movie.poster_path
    ? `<img src="${POSTER_BASE_URL}${movie.poster_path}" alt="${movie.title} 포스터" loading="lazy">`
    : `<div class="poster-fallback">${movie.title}</div>`;

  movieCard.innerHTML = `
    <div class="poster-wrap">${posterMarkup}</div>
    <div class="movie-info">
      <h3 class="movie-title">${movie.title}</h3>
      <p class="movie-subtitle">개봉일 ${movie.release_date || "정보 없음"}</p>
    </div>
  `;

  return movieCard;
}

function showStatus(message, shouldHide = false) {
  statusEl.textContent = message;
  statusEl.classList.toggle("hidden", shouldHide);
}

async function loadNowPlayingMovies() {
  try {
    showStatus("영화 목록을 불러오는 중입니다...");

    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`API 요청 실패: ${response.status}`);
    }

    const data = await response.json();
    const movies = data.results || [];

    movieGridEl.innerHTML = "";

    if (movies.length === 0) {
      showStatus("현재 표시할 영화가 없습니다.");
      return;
    }

    movies.forEach((movie) => {
      movieGridEl.appendChild(createMovieCard(movie));
    });

    showStatus("", true);
  } catch (error) {
    console.error(error);
    showStatus("영화 정보를 불러오지 못했습니다. 잠시 후 다시 시도해주세요.");
  }
}

loadNowPlayingMovies();
