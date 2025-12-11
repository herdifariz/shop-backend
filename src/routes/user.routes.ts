import { CCreateUser } from "../controllers/user.controller.js";
import { Router } from "express";

const router = Router();

router.post("/", CCreateUser);

export default router;
