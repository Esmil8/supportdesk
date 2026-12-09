import { Router } from "express";
import { handleLogin, handleMe } from "../controllers/auth.controller";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.post("/login", handleLogin);
router.get("/me", authenticate, handleMe);

export default router;
