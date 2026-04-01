import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { getFavourites, addFavourite, removeFavourite } from "../controllers/favourite.controller.js";

const router = express.Router();

router.use(authMiddleware);
router.get("/", getFavourites);
router.post("/:id", addFavourite);
router.delete("/:id", removeFavourite);

export default router;