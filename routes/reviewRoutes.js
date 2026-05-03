import { Router } from "express";
import * as reviewController from "../controllers/reviewController.js";

const router = Router();

router.post("/create", reviewController.createReview);
router.delete("/delete", reviewController.deleteReview);
router.get("/listByMovie", reviewController.listReviewsByMovie);

export default router;
