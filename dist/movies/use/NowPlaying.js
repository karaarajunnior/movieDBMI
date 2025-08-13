import { nowPlayingMovies } from "./AllMovie.ts";
import { PrismaClient } from "@prisma/client";
import redis from "redis";
const redisClient = redis.createClient();
const prisma = new PrismaClient();
export const nowPlayingmovies = async (req, res) => {
    //const { id = {}, ...data } = req.body;
    if (!redisClient.isOpen)
        await redisClient.connect();
    const cacheData = await redisClient.get("movies");
    if (cacheData) {
        res.status(200).json({ data: cacheData, source: "cache" });
    }
    const findMovies = await nowPlayingMovies();
    await redisClient.setEx("movies", 3600, JSON.stringify(findMovies.data)),
        res.status(200).json({ data: findMovies.data, source: "api-axios" });
    if (findMovies) {
        // await prisma.movie.create({
        // 	data: {
        // 		id,
        // 		...data,
        // 	},
        // });
        //res.status(200).json({ data: findMovies.data });
    }
    else {
        // await prisma.movie.update({
        // 	where: {
        // 		id,
        // 	},
        // 	data: {
        // 		...data,
        // 	},
        // });
        throw new Error("internal server error");
    }
};
