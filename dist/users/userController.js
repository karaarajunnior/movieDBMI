import express from "express";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
//import session from "express-session";
import { PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import morgan from "morgan";
// import helmet from "helmet";
// import cors from "cors";
dotenv.config();
const prisma = new PrismaClient();
const app = express();
// app.use(helmet());
// app.use(cors());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
const __dirname = path.resolve();
const accessLogStream = fs.createWriteStream(path.join(__dirname, "access.log"), { flags: "a" });
app.use(morgan("combined", { stream: accessLogStream }));
console.log(app.use(morgan("dev")));
//app.use(session());
app.post("/signup", async (req, res) => {
    try {
        const { username, password, Email, role } = req.body;
        if (!username || !password || !Email) {
            console.log("passed level 1");
            return new Error("all fields mandatory");
        }
        if (password.length < 6) {
            console.log("passed level 2");
            return new Error("password length must be atleast 6 characters");
        }
        if (!Email.includes("@")) {
            console.log("passed level 3");
            return new Error("provide a valid email address");
        }
        const userExists = await prisma.user.findMany({ where: { username } });
        if (userExists.length > 0) {
            console.log("passed level 4");
            return new Error("user already exists");
        }
        await prisma.user.create({
            data: {
                username,
                password,
                Email,
                role,
            },
        });
        console.log("passed level 5");
        res.send("user created successfully");
    }
    catch (error) {
        res.status(400).json({ msg: "failed to create user" });
    }
});
app.delete("/:id", async (req, res) => {
    const { id } = req.params;
    const token = req.cookies?.token || req.headers["authorization"]?.split(" ")[1];
    const decoded = jwt.verify(token, process.env.SECRET || "junior");
    console.log(decoded);
    try {
        const userExists = await prisma.user.findFirst({
            where: { username: decoded.username },
        });
        if (userExists.role !== "basic") {
            console.log("not authorised");
            return res.send("nothing to view");
        }
        if (!userExists) {
            console.log("user not their");
            return res.send("user with that id doesnot exist");
        }
        await prisma.user.deleteMany({ where: { id: Number(id) } });
        return res.send("deleted successfully");
    }
    catch (error) {
        return res.status(400).json("failed to remove");
    }
});
app.get("/login", async (req, res) => {
    const { username, password } = req.body;
    try {
        if (!username || !password) {
            console.log("must provide both username and password");
        }
        else if (!username) {
            console.log("must provide username");
        }
        else if (!password) {
            console.log("must provide password");
        }
        const userExists = await prisma.user.findFirst({ where: { username } });
        if (!userExists) {
            console.log("no user found, signup");
            res.send("no user found, plz signup to create account");
        }
        const token = jwt.sign({ username }, process.env.SECRET || "junior", {
            expiresIn: "1h",
        });
        res.cookie("token", token, { maxAge: 3600000 });
        console.log("loged in");
        return res.send("loged in successfully");
    }
    catch (error) {
        console.log(error);
        return res.send("failed to login");
    }
});
app.post("/logout", async (req, res) => {
    res.cookie("token", " ", { maxAge: 1 });
    return res.send("logged out");
});
app.get("/:username", async (req, res) => {
    const { username } = req.params;
    const all = await prisma.user.findMany({ where: { username } });
    if (!(all[0].role === "admin")) {
        console.log("not authorised");
        return res.send("nothing to view");
    }
    return res.send({ all, username });
});
const port = process.env.PORT || 4500;
app.listen(port, () => console.log(`listening on port ${port}`));
