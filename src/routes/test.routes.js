import express from "express";
import { createTest, getTests } from "../controllers/test.controller";
;

const router = express.Router();

router.post("/test", createTest);
router.get("/get-test", getTests);

export default router;