import { Router } from "express";
import { Role } from "@prisma/client";
import { handleCreateAgent } from "../controllers/user.controller";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";

const router = Router();

router.post("/agents", authenticate, authorize(Role.ADMIN), handleCreateAgent);

export default router;
