import "dotenv/config"
import { describe, it, expect, beforeAll, beforeEach, afterAll } from "vitest";
import request from "supertest"
import { prisma } from "../lib/prisma.js";
import app from "../app.js"
import { createTestUser } from "./helpers/createTestUser.js";

const password = "authpassword"

beforeAll(() => {
    process.env.NODE_ENV = "test"
})

afterAll(async () => {
    await prisma.user.deleteMany({ where: { email: { startsWith: "auth-" } } })
})

describe("Auth Router", () => {
    describe("sign up", () => {
        it("creates a new user", async () => {
            const response = await request(app)
                .post("/auth/signup")
                .send({
                    name: `auth-${Date.now()}`,
                    email: `auth-${Date.now()}@email.com`,
                    password: "12345678",
                    confirmPassword: "12345678"
                })

            expect(response.status).toBe(201)
            expect(response.body).toHaveProperty("message")
            expect(response.body).not.toHaveProperty("name")
            expect(response.body).not.toHaveProperty("email")
            expect(response.body).not.toHaveProperty("password")
            expect(response.body).not.toHaveProperty("id")
        })
        
        it("rejects empty name input", async () => {
            const response = await request(app)
                .post("/auth/signup")
                .send({
                    email: `auth-${Date.now()}@email.com`,
                    password: "12345678",
                    confirmPassword: "12345678"
                })

            expect(response.status).toBe(400)
            expect(response.body).toHaveProperty("errors")
            expect(response.body.errors).toHaveLength(2)
        })

        it("rejects empty email input", async () => {
            const response = await request(app)
                .post("/auth/signup")
                .send({
                    name: `auth-${Date.now()}`,
                    password: "12345678",
                    confirmPassword: "12345678"
                })

            expect(response.status).toBe(400)
            expect(response.body).toHaveProperty("errors")
            expect(response.body.errors).toHaveLength(3)
        })

        it("rejects empty passwords input", async () => {
            const response = await request(app)
                .post("/auth/signup")
                .send({
                    name: `auth-${Date.now()}`,
                    email: `auth-${Date.now()}@email.com`
                })

            expect(response.status).toBe(400)
            expect(response.body).toHaveProperty("errors")
            expect(response.body.errors).toHaveLength(3)
        })

        it("rejects unmatched passwords", async () => {
            const response = await request(app)
                .post("/auth/signup")
                .send({
                    name: `auth-${Date.now()}`,
                    email: `auth-${Date.now()}@email.com`,
                    password: "123456789",
                    confirmPassword: "12345678"
                })

            expect(response.status).toBe(400)
            expect(response.body).toHaveProperty("errors")
            expect(response.body.errors).toHaveLength(1)
        })
    })

    describe("login", () => {
        it("returns a token", async () => {
            const user = await createTestUser("auth", password)

            const response = await request(app)
                .post("/auth/login")
                .send({ email: user.email, password })
                
            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty("token")
            expect(response.body).not.toHaveProperty("name")
            expect(response.body).not.toHaveProperty("email")
            expect(response.body).not.toHaveProperty("password")
            expect(response.body).not.toHaveProperty("id")
        })

        it("rejects nonexistent email", async () => {
            await createTestUser("auth", password)

            const response = await request(app)
                .post("/auth/login")
                .send({ email: "invalid@email.com", password })
            
            expect(response.status).toBe(400)
            expect(response.body).toHaveProperty("message")
            expect(response.body.message).toBe("Invalid Credentials")
        })

        it("rejects invalid password", async () => {
            const user = await createTestUser("auth", password)

            const response = await request(app)
                .post("/auth/login")
                .send({ email: user.email, password: "invalidPassword" })

            expect(response.status).toBe(400)
            expect(response.body).toHaveProperty("message")
            expect(response.body.message).toBe("Invalid Credentials")
        })
    })
})
