import { Router } from "express";
import * as movieController from "../controllers/movieController.js";

const router = Router();

router.get("/list", movieController.listMovies);
router.post("/create", movieController.createMovie);
router.get("/get", movieController.getMovie);
router.post("/update", movieController.updateMovie);
router.delete("/delete", movieController.deleteMovie);

export default router;
