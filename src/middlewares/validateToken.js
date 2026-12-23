import "dotenv/config"
import jwt from "jsonwebtoken"

export const validateToken = async (req, res, next) => {
    const authHeader = req.headers["authorization"]
    const token = authHeader && authHeader.split(" ")[1]
    if(!token) return res.status(401).json({ message: "Unauthorized" })
    try {
        const user = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)
        req.user = user
        next()
    } catch (error) {
        console.log(error)
        res.sendStatus(403)
    }
}
