import request from "supertest"
import app from "../../app.js"

export const createTestUser = async (prefix, password) => {
    try {
        const user = await request(app)
                        .post("/auth/signup")
                        .send({
                            name: `${prefix}-${Date.now()}`,
                            email: `${prefix}-${Date.now()}@email.com`,
                            password,
                            confirmPassword: password
                        })
    
        return user.body
    } catch (error) {
        console.log(error)
    }
}
