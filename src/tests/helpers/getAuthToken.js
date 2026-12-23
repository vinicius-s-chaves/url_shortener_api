import request from "supertest"
import app from "../../app.js"

export const getAuthToken = async (email, password) => {
    const user = await request(app)
                .post("/auth/login")
                .send({ email, password })

    return user.body.token
}
