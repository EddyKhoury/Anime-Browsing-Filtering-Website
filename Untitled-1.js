document.addEventListener("DOMContentLoaded", () => {
  const genreSelect = document.getElementById("genre-select");
  const movieListEL = document.querySelector(".movie-list");
  const spinner = document.getElementById("loading-spinner");
  const animeInput = document.querySelector(".search__input");
  const searchButton = document.querySelector(".search__button");

  let allAnimeData = [];

  // Fetch anime data from Jikan API
  async function fetchAnime() {
    const res = await fetch("https://api.jikan.moe/v4/anime?page=1");
    const data = await res.json();
    return data.data;
  }

  // Main logic for displaying anime based on selected genre
  async function main(selectedGenre = "All") {
    // ✅ Clear previous anime results immediately
    movieListEL.innerHTML = "";

    // ✅ Show loading spinner
    spinner.classList.add("show");

    // ✅ Wait 1 second (simulate loading)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // ✅ Fetch anime data and store globally
    allAnimeData = await fetchAnime();

    // ✅ Filter based on selected genre
    const filteredMovies =
      selectedGenre === "All"
        ? allAnimeData
        : allAnimeData.filter((anime) =>
            anime.genres.some((g) => g.name === selectedGenre)
          );

    // ✅ Display the filtered results
    movieListEL.innerHTML = filteredMovies.map(moviesHTML).join("");

    // ✅ Hide loading spinner
    spinner.classList.remove("show");
  }

  // Generate HTML for each anime card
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

  // Filter anime based on search input
  function update() {
    const searchTerm = animeInput.value.trim().toLowerCase();
    const filtered = allAnimeData.filter((anime) =>
      anime.title.toLowerCase().includes(searchTerm)
    );
    movieListEL.innerHTML = filtered.map(moviesHTML).join("");
  }

  // Handle genre selection change
  genreSelect.addEventListener("change", (e) => {
    const selectedGenre = e.target.value;
    main(selectedGenre);
  });

  // Handle search button click
  searchButton.addEventListener("click", () => {
    update();
  });

  // Handle Enter key press in the input field
  animeInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      update();
    }
  });

  // Initial page load
  main();
});
