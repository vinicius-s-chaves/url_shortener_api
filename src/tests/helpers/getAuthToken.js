import request from "supertest"
import app from "../../app.js"

export const getAuthToken = async (email, password) => {
    try {
        const user = await request(app)
                    .post("/auth/login")
                    .send({ email, password })
    
        return user.body.token
    } catch (error) {
        console.log(error)
    }
}
