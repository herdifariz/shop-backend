import { Router } from "express";
import productRoutes from "./product.routes.js";
import userRoutes from "./user.routes.js";

const router = Router();

const API_PREFIX = "/api/v1";

router.use(`${API_PREFIX}/products`, productRoutes);
router.use(`${API_PREFIX}/users`, userRoutes);

export default router;
