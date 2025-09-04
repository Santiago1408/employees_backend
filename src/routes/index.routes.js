import { Router } from "express";
import { addNumbers } from "../controllers/index.controller.js";

const router = Router();

router.get("/ping", addNumbers);

export default router;
