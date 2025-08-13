import request from "supertest";

import dotenv from "dotenv";
dotenv.config({ path: ".env.test" });

import { PrismaClient } from "@prisma/client";
import app from "..";

const prisma = new PrismaClient();

beforeAll(async () => {
	await prisma.$connect();
	await prisma.user.deleteMany();
});

afterAll(async () => {
	await prisma.$disconnect();
});

describe("User API", () => {
	it("should create a new user", async () => {
		const res = await request(app)
			.post("/api/users")
			.send({ name: "John", email: "john@example.com" });

		expect(res.statusCode).toBe(201);
		expect(res.body).toHaveProperty("id");
	});
});
