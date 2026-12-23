import { Router } from "express";
import { createShortenURL, deleteShortUrl, getShortUrl, getUrlStats, updateShortUrl } from "../controllers/shortenController.js";
import { validateUrl } from "../middlewares/urlValidator.js"
import { validateToken } from "../middlewares/validateToken.js";
import { testValidation } from "../middlewares/testValidation.js"

const shortenRouter = Router()

shortenRouter.post("/", validateToken, validateUrl, testValidation, createShortenURL)
shortenRouter.get("/:shortCode", getShortUrl)
shortenRouter.put("/:shortCode", validateUrl, testValidation, updateShortUrl)
shortenRouter.delete("/:shortCode", deleteShortUrl)
shortenRouter.get("/:shortCode/stats", getUrlStats)

export default shortenRouter
