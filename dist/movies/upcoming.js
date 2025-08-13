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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.upcomingmovies = void 0;
const AllMovie_1 = require("./AllMovie");
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const upcomingmovies = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const _a = req.body, { id } = _a, data = __rest(_a, ["id"]);
    const Findmovies = yield (0, AllMovie_1.upcomingMovies)();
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
});
exports.upcomingmovies = upcomingmovies;
