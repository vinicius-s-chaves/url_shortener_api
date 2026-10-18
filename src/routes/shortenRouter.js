import { Router } from "express";
import { createShortenURL, deleteShortUrl, getShortUrl, getUrlStats, updateShortUrl } from "../controllers/shortenController.js";
import { validateUrl } from "../middlewares/urlValidator.js"
import { validateToken } from "../middlewares/validateToken.js";

const shortenRouter = Router()

shortenRouter.post("/", validateToken, validateUrl, createShortenURL)
shortenRouter.get("/:shortCode", getShortUrl)
shortenRouter.put("/:shortCode", validateUrl, updateShortUrl)
shortenRouter.delete("/:shortCode", deleteShortUrl)
shortenRouter.get("/:shortCode/stats", getUrlStats)

export default shortenRouter
