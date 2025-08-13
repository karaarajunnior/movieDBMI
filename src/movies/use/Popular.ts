import { Request, Response } from "express";
import { popularMovies } from "./AllMovie.ts";
import { PrismaClient } from "@prisma/client";
import { findSourceMap } from "module";

const prisma = new PrismaClient();
export const popularmovies = async (req: Request, res: Response) => {
	const Findmovies = await popularMovies();

	console.log(Findmovies.data);

	// if (Findmovies) {
	// 	await prisma.popular_movies.create({
	// 		data: {
	// 			...data,
	// 		},
	// 	});
	// 	res.status(200).json({ data: Findmovies.data });
	// } else {
	// 	await prisma.movie.update({
	// 		where: {
	// 			id,
	// 		},
	// 		data: {
	// 			...data,
	// 		},
	// 	});
	// 	throw new Error("internal server error");
	// }
};
