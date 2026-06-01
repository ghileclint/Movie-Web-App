const API_KEY = "740f5e7a";

let movieName = document.querySelector("#movie-input");
let searchBtn = document.getElementById("searchBtn");
let result = document.getElementById("result");
let loading = document.getElementById("loading");
let suggestions = document.querySelector("#suggestions");

async function getMovie(movieName) {
  try {
    loading.innerHTML = "⏳ Loading..."

    const res = await fetch(`http://www.omdbapi.com/?s=${movieName}&apikey=740f5e7a`);

    if(!res.ok) throw new Error("Movie cannot be found")

    const data = await res.json()

    console.log(data.Search)

    displaySuggestions(data.Search)
    // displayMovie(data)
  } catch(err) {
    showError(err.message)
  } finally {
    loading.innerHTML = ""
  }
}

// // Display the suggestions

function displaySuggestions(movies) {
  suggestions.innerHTML = movies
  .map((movie) => `
    <li class="movie-item" data-id="${movie.imbdID}">
    ${movie.Title} (${movie.Year})</li>
    `
  )
  .join("")
}

// // Debug Here... 
// // when a movie is clicked
async function getMovieById(movie) {
  const res = await fetch(`http://www.omdbapi.com/?t=${movie}&apikey=740f5e7a`)
  const data = await res.json()
  
  console.log(data);
  displayMovie(data);
}


suggestions.addEventListener("click", (e) => {
  const movieId = e.target.closest(".movie-item").innerHTML

  console.log(movieId)

  if(movieId) {
    getMovieById(movieId)
    // displayMovie(movieId)
    suggestions.innerHTML = ""
  }
})


searchBtn.addEventListener("click", () => {
  const movie = movieName.value.trim();
  if(movie) {
    getMovie(movie)
  }
  movieName.value = ""
})

movieName.addEventListener("keyup", (e) => {
  if(e.key === "Enter") {
    const movie = movieName.value.trim();
  if(movie) {
    getMovie(movie)
  }
  }
})

function displayMovie(movie) {
  result.innerHTML = `
  <p><span style="font-weight:bold">Movie Title:</span> ${movie.Title}</p>
  <p><span style="font-weight:bold">Movie Year:</span> ${movie.Year}</p>
  `
}

function showError(message) {
  result.innerHTML = `<p style="color:red">X ${message}</p>`
}