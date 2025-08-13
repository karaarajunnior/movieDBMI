import movieService from "./movieService.ts";
// Fetch and store popular movies from TMDB
export const fetchAndStoreMovies = async (req, res) => {
    try {
        const pages = parseInt(req.query.pages) || 1;
        console.log(`Starting to fetch ${pages} page(s) of popular movies...`);
        const result = await movieService.fetchAndStorePopularMovies(pages);
        res.status(200).json({
            success: true,
            message: `Successfully fetched and stored ${result.totalMovies} movies`,
            data: {
                totalMovies: result.totalMovies,
                pages: pages,
            },
        });
    }
    catch (error) {
        console.error("Error in fetchAndStoreMovies:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch and store movies",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};
// Get all movies from database
export const getAllMovies = async (req, res) => {
    try {
        const movies = await movieService.getAllMovies();
        res.status(200).json({
            success: true,
            message: "Movies retrieved successfully",
            data: {
                count: movies.length,
                movies: movies,
            },
        });
    }
    catch (error) {
        console.error("Error in getAllMovies:", error);
        res.status(500).json({
            success: false,
            message: "Failed to retrieve movies",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};
// Get movie by ID
export const getMovieById = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid movie ID",
            });
        }
        const movie = await movieService.getMovieById(id);
        if (!movie) {
            return res.status(404).json({
                success: false,
                message: "Movie not found",
            });
        }
        res.status(200).json({
            success: true,
            message: "Movie retrieved successfully",
            data: movie,
        });
    }
    catch (error) {
        console.error("Error in getMovieById:", error);
        res.status(500).json({
            success: false,
            message: "Failed to retrieve movie",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};
// Get movie by TMDB ID
export const getMovieByTmdbId = async (req, res) => {
    try {
        const tmdbId = parseInt(req.params.tmdbId);
        if (isNaN(tmdbId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid TMDB ID",
            });
        }
        const movie = await movieService.getMovieByTmdbId(tmdbId);
        if (!movie) {
            return res.status(404).json({
                success: false,
                message: "Movie not found",
            });
        }
        res.status(200).json({
            success: true,
            message: "Movie retrieved successfully",
            data: movie,
        });
    }
    catch (error) {
        console.error("Error in getMovieByTmdbId:", error);
        res.status(500).json({
            success: false,
            message: "Failed to retrieve movie",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};
// Get popular movies directly from TMDB (without storing)
export const getPopularMoviesFromTMDB = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const movies = await movieService.fetchPopularMovies(page);
        res.status(200).json({
            success: true,
            message: "Popular movies retrieved from TMDB",
            data: movies,
        });
    }
    catch (error) {
        console.error("Error in getPopularMoviesFromTMDB:", error);
        res.status(500).json({
            success: false,
            message: "Failed to retrieve movies from TMDB",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};
