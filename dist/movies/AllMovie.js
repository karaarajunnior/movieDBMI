"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.upcomingMovies = exports.top_ratedMovies = exports.popularMovies = exports.nowPlayingMovies = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const axios_1 = __importDefault(require("axios"));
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
const nowPlayingMovies = () => __awaiter(void 0, void 0, void 0, function* () {
    const movies = yield axios_1.default.get(AllURLS.Now_playing, {
        params: params,
    });
    return movies;
});
exports.nowPlayingMovies = nowPlayingMovies;
//popular movies
const popularMovies = () => __awaiter(void 0, void 0, void 0, function* () {
    const movies = yield axios_1.default.get(AllURLS.Popular, { params: params });
    return movies;
});
exports.popularMovies = popularMovies;
//top rated movies
const top_ratedMovies = () => __awaiter(void 0, void 0, void 0, function* () {
    const movies = yield axios_1.default.get(AllURLS.Top_rated, {
        params: params,
    });
    return movies;
});
exports.top_ratedMovies = top_ratedMovies;
//upcoming movies
const upcomingMovies = () => __awaiter(void 0, void 0, void 0, function* () {
    const movies = yield axios_1.default.get(AllURLS.upcoming, {
        params: params,
    });
    return movies;
});
exports.upcomingMovies = upcomingMovies;
