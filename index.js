let allAnimeData = [];

const genreSelect = document.getElementById("genre-select");
const searchButton = document.querySelector(".search__button");
const animeInput = document.querySelector(".search__input");
async function fetchAnime() {
  const res = await fetch("https://api.jikan.moe/v4/anime?page=1");
  const data = await res.json();
  return data.data;
}
function update() {
  const searchTerm = animeInput.value.trim().toLowerCase();
  const animeDisplay = document.querySelector(".movie-list"); // FIXED
  const filtered = allAnimeData.filter((anime) =>
    anime.title.toLowerCase().includes(searchTerm)
  );
  animeDisplay.innerHTML = filtered.map(moviesHTML).join("");
}

function moviesHTML(anime) {
  const genres = anime.genres.map(g => g.name).join(", ");
  const episodes = anime.episodes || "Unknown";
  const aired = anime.aired?.from?.split("T")[0] || "Unknown";

  return `
    <div class="movie">
      <div class="movie-card">
        <div class="movie-card__container">
          <img class="anime-img" src="${anime.images.jpg.image_url}" alt="${anime.title}">
          <div class="overlay">
            <div class="overlay__text">
              <h3>${anime.title}</h3>
              <p><strong>Genres:</strong> ${genres}</p>
              <p><strong>Episodes:</strong> ${episodes}</p>
              <p><strong>Release:</strong> ${aired}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

async function main(selectedGenre = "All") {
  const animeDisplay = document.querySelector(".movie-list");
  const spinner = document.getElementById("loading-spinner");

  animeDisplay.innerHTML = "";
  spinner.classList.add("show");

  // Wait 1 second to simulate loading
  await new Promise((resolve) => setTimeout(resolve, 1000));

  allAnimeData = await fetchAnime();

  const filteredMovies =
    selectedGenre === "All"
      ? allAnimeData
      : allAnimeData.filter((anime) =>
          anime.genres.some((g) => g.name === selectedGenre)
        );

  animeDisplay.innerHTML = filteredMovies.map(moviesHTML).join("");
  spinner.classList.remove("show");
}

// Attach genre dropdown event
genreSelect.addEventListener("change", (e) => {
  const selectedGenre = e.target.value;
  main(selectedGenre);
});
searchButton.addEventListener("click", () => {
  update();
});
animeInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    update();
  }
});
// Initial load
main();
