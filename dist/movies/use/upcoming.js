import { upcomingMovies } from "./AllMovie.ts";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
export const upcomingmovies = async (req, res) => {
    const { id, ...data } = req.body;
    const Findmovies = await upcomingMovies();
    if (Findmovies) {
        // await prisma.movie.create({
        // 	data: {
        // 		id,
        // 		...data,
        // 	},
        // });
        res.status(200).json({ data: Findmovies.data });
    }
    else {
        // await prisma.movie.update({
        // 	where: {
        // 		id: req.params.id,
        // 	},
        // 	data: {
        // 		...data,
        // 	},
        // });
        throw new Error("internal server error");
    }
};
