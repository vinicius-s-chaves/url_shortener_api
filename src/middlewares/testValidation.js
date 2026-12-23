import { validationResult } from "express-validator"

export const testValidation = (req, res, next) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()) return res.status(400).json(errors)
    next()
}