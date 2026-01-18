const API_KEY = '177432ad95f05cba1f796590eae98083';
const API_URL = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=ko-KR&page=1`;
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const moviesContainer = document.getElementById('moviesContainer');

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Fetch movies from API
async function fetchMovies() {
    try {
        moviesContainer.innerHTML = '<div class="loading">영화를 불러오는 중...</div>';
        
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.results && data.results.length > 0) {
            displayMovies(data.results);
        } else {
            moviesContainer.innerHTML = '<div class="error">영화를 찾을 수 없습니다.</div>';
        }
    } catch (error) {
        console.error('Error fetching movies:', error);
        moviesContainer.innerHTML = `<div class="error">영화를 불러오는 중 오류가 발생했습니다: ${error.message}</div>`;
    }
}

// Display movies
function displayMovies(movies) {
    moviesContainer.innerHTML = '';
    
    movies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        moviesContainer.appendChild(movieCard);
    });
}

// Create movie card element
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    
    const posterPath = movie.poster_path 
        ? `${IMAGE_BASE_URL}${movie.poster_path}`
        : 'https://via.placeholder.com/200x300?text=No+Image';
    
    card.innerHTML = `
        <img src="${posterPath}" alt="${movie.title}" class="movie-poster" loading="lazy">
        <div class="movie-title">${movie.title}</div>
    `;
    
    return card;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    fetchMovies();
});
