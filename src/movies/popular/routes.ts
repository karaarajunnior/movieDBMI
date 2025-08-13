// routes/movieRoutes.ts
import { Router } from "express";
import {
	fetchAndStoreMovies,
	getAllMovies,
	getMovieById,
	getMovieByTmdbId,
	getPopularMoviesFromTMDB,
} from "./movieController.ts";

const router = Router();

// Route to fetch movies from TMDB and store in database
// GET /api/movies/fetch?pages=2
router.get("/fetch", fetchAndStoreMovies);

// Route to get popular movies directly from TMDB (without storing)
// GET /api/movies/popular?page=1
router.get("/popular/tmdb", getPopularMoviesFromTMDB);

// Route to get all movies from database
// GET /api/movies
router.get("/", getAllMovies);

// Route to get movie by database ID
// GET /api/movies/1
// router.get("/:id", getMovieById);

// Route to get movie by TMDB ID
// GET /api/movies/tmdb/550
// router.get("/tmdb/:tmdbId", getMovieByTmdbId);

export default router;
