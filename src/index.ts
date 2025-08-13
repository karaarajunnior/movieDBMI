import express from "express";
import dotenv from "dotenv";
import path, { join } from "path";
const port = process.env.port;
const __dirname = path.resolve();

dotenv.config();
import { nowPlayingmovies } from "./movies/use/NowPlaying.ts";
// import { popularmovies } from "./movies/Popular.ts";
// import { TopratedMovies } from "./movies/TopRated.ts";
// import { upcomingmovies } from "./movies/upcoming.ts";
import router from "./uploads/upload.ts";
import poproutes from "./movies/popular/routes.ts";
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/uploads", express.static(join(__dirname, "/uploads")));

app.use("/api", router);

app.get("/nowplaying", nowPlayingmovies);
// app.get("/upcoming", upcomingmovies);
// app.get("/top-rated", TopratedMovies);
// app.get("/popular", popularmovies);
app.get("/popmovies", poproutes);

export default app;

if (process.env.NODE_ENV !== "test") {
	app.listen(port, () => {
		console.log(`Server running on port: ${port}`);
	});
}
