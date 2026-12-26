import request from "supertest"
import app from "../../app.js"

export const createTestUser = async (prefix, password) => {
    try {
        const user = {
            name: `${prefix}-${Date.now()}`,
            email: `${prefix}-${Date.now()}@email.com`,
            password,
            confirmPassword: password
        }
        const response = await request(app)
            .post("/auth/signup")
            .send(user)
    
        return {
            ...user,
            token: response.body.token
        }
    } catch (error) {
        console.log(error)
    }
}
