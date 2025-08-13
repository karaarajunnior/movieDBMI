import dotenv from "dotenv";
dotenv.config();
import axios from "axios";
const AllURLS = {
    Popular: "https://api.themoviedb.org/3/movie/popular",
    Top_rated: "https://api.themoviedb.org/3/movie/now_playing",
    Now_playing: "https://api.themoviedb.org/3/movie/top_rated",
    upcoming: "https://api.themoviedb.org/3/movie/upcoming",
};
const params = {
    api_key: process.env.TMDB_API,
};
//now playing movies
export const nowPlayingMovies = async () => {
    const movies = await axios.get(AllURLS.Now_playing, {
        params: params,
    });
    return movies;
};
//popular movies
export const popularMovies = async () => {
    const movies = await axios.get(AllURLS.Popular, { params: params });
    return movies;
};
//top rated movies
export const top_ratedMovies = async () => {
    const movies = await axios.get(AllURLS.Top_rated, {
        params: params,
    });
    return movies;
};
//upcoming movies
export const upcomingMovies = async () => {
    const movies = await axios.get(AllURLS.upcoming, {
        params: params,
    });
    return movies;
};
