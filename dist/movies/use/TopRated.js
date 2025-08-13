import { top_ratedMovies } from "./AllMovie.ts";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
export const TopratedMovies = async (req, res) => {
    //const { id, ...data } = req.body;
    const findMovies = await top_ratedMovies();
    if (findMovies) {
        // await prisma.movie.create({
        // 	data: {
        // 		id,
        // 		...data,
        // 	},
        // });
        res.status(200).json({ data: findMovies.data });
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
