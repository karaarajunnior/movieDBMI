// services/movieService.ts
import { PrismaClient } from "@prisma/client";
import axios from "axios";
const prisma = new PrismaClient();
// Fetch popular movies from TMDB API
export const fetchPopularMovies = async (page = 1) => {
    try {
        if (!process.env.TMDB_API) {
            throw new Error("TMDB_API_KEY is not set in environment variables");
        }
        const response = await axios.get(`https://api.themoviedb.org/3/movie/popular`, {
            params: {
                api_key: process.env.TMDB_API,
                page: page,
                language: "en-US",
            },
        });
        console.log(response.data);
        return response.data;
    }
    catch (error) {
        console.error("Error fetching movies from TMDB:", error);
        throw error;
    }
};
// Save single movie to database
export const saveMovie = async (movieData) => {
    try {
        const movie = await prisma.popular_movies.upsert({
            where: {
                tmdbId: movieData.id,
            },
            update: {
                title: movieData.title,
                originalTitle: movieData.original_title,
                overview: movieData.overview,
                releaseDate: movieData.release_date,
                posterPath: movieData.poster_path,
                backdropPath: movieData.backdrop_path,
                popularity: movieData.popularity,
                voteAverage: movieData.vote_average,
                voteCount: movieData.vote_count,
                adult: movieData.adult,
                originalLanguage: movieData.original_language,
                video: movieData.video,
                genreIds: JSON.stringify(movieData.genre_ids),
                updatedAt: new Date(),
            },
            create: {
                tmdbId: movieData.id,
                title: movieData.title,
                originalTitle: movieData.original_title,
                overview: movieData.overview,
                releaseDate: movieData.release_date,
                posterPath: movieData.poster_path,
                backdropPath: movieData.backdrop_path,
                popularity: movieData.popularity,
                voteAverage: movieData.vote_average,
                voteCount: movieData.vote_count,
                adult: movieData.adult,
                originalLanguage: movieData.original_language,
                video: movieData.video,
                genreIds: JSON.stringify(movieData.genre_ids),
            },
        });
        return movie;
    }
    catch (error) {
        console.error("Error saving movie to database:", error);
        throw error;
    }
};
// Save multiple movies to database
export const saveMovies = async (movies) => {
    try {
        const savedMovies = [];
        for (const movieData of movies) {
            const movie = await saveMovie(movieData);
            savedMovies.push(movie);
        }
        return savedMovies;
    }
    catch (error) {
        console.error("Error saving movies to database:", error);
        throw error;
    }
};
// Get all movies from database
export const getAllMovies = async () => {
    try {
        const movies = await prisma.popular_movies.findMany({
            orderBy: {
                popularity: "desc",
            },
        });
        return movies;
    }
    catch (error) {
        console.error("Error fetching movies from database:", error);
        throw error;
    }
};
// Get movie by ID from database
export const getMovieById = async (id) => {
    try {
        const movie = await prisma.popular_movies.findUnique({
            where: {
                id: id,
            },
        });
        return movie;
    }
    catch (error) {
        console.error("Error fetching movie by ID:", error);
        throw error;
    }
};
// Get movie by TMDB ID from database
export const getMovieByTmdbId = async (tmdbId) => {
    try {
        const movie = await prisma.popular_movies.findUnique({
            where: {
                tmdbId: tmdbId,
            },
        });
        return movie;
    }
    catch (error) {
        console.error("Error fetching movie by TMDB ID:", error);
        throw error;
    }
};
// Fetch and store popular movies (main function)
export const fetchAndStorePopularMovies = async (pages = 1) => {
    try {
        const allMovies = [];
        for (let page = 1; page <= pages; page++) {
            console.log(`Fetching page ${page} of popular movies...`);
            const response = await fetchPopularMovies(page);
            console.log(`Saving ${response.results.length} movies from page ${page}...`);
            const savedMovies = await saveMovies(response.results);
            allMovies.push(...savedMovies);
        }
        return {
            totalMovies: allMovies.length,
            movies: allMovies,
        };
    }
    catch (error) {
        console.error("Error in fetchAndStorePopularMovies:", error);
        throw error;
    }
};
export default {
    fetchPopularMovies,
    saveMovie,
    saveMovies,
    getAllMovies,
    getMovieById,
    getMovieByTmdbId,
    fetchAndStorePopularMovies,
};
