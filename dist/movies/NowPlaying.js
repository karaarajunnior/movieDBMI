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
Object.defineProperty(exports, "__esModule", { value: true });
exports.nowPlayingmovies = void 0;
const AllMovie_1 = require("./AllMovie");
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const nowPlayingmovies = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    //const { id = {}, ...data } = req.body;
    const findMovies = yield (0, AllMovie_1.nowPlayingMovies)();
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
});
exports.nowPlayingmovies = nowPlayingmovies;
