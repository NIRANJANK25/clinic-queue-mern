import { Router } from "express";
import * as authController from "../controllers/authController.js";
import * as queueController from "../controllers/queueController.js";
import { auth } from "../middleware/auth.js";

export const router = Router();

router.post("/register", authController.register);
router.post("/login", authController.login);
router.get("/queue", auth(), queueController.getQueue);
router.post("/book", auth("patient"), queueController.book);
router.post("/next", auth("doctor"), queueController.next);
router.post("/cancel", auth("patient"), queueController.cancel);
router.post("/skip", auth("doctor"), queueController.skip);
